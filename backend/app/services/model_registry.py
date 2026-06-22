# app/services/model_registry.py
"""
Loads every trained model once at startup and exposes one function per
model (plus a combined pipeline). This is the ONLY file you need to edit
to plug in your actual trained models.

Drop your .pkl files into backend/saved_models/ using these exact names,
or update PATHS below to match whatever you actually named them:

    saved_models/
        rating_model.pkl          -> {'model': svr, 'scaler': StandardScaler}
        position_model.pkl        -> {'model': extra_trees, 'label_encoder': LabelEncoder}
        playstyle_clusters.pkl    -> dict keyed by group ('forward', 'defender',
                                      'midfielder', 'attacking_mid'), each with
                                      {'model': kmeans, 'scaler', 'features', 'cluster_names'}
        similarity_reference.pkl  -> full cleaned dataframe (or per-group dataframes)
                                      used for k-NN similarity search

If a file is missing, that model's functions raise a clear error instead
of crashing the whole app — so you can plug models in one at a time.
"""
import pickle
import logging
from pathlib import Path
from typing import Optional

import numpy as np
import pandas as pd
from sklearn.neighbors import NearestNeighbors
from sklearn.preprocessing import StandardScaler

logger = logging.getLogger("uvicorn")

BASE_DIR = Path(__file__).resolve().parent.parent.parent
MODELS_DIR = BASE_DIR / "saved_models"

PATHS = {
    "rating": MODELS_DIR / "rating_model.pkl",
    "position": MODELS_DIR / "position_model.pkl",
    "playstyle": MODELS_DIR / "playstyle_clusters.pkl",
    "similarity_data": MODELS_DIR / "similarity_reference.pkl",
}

# Feature order each model expects. MUST match training order exactly.
RATING_FEATURES = [
    "goal", "assistTotal", "shotsPerGame", "keyPassPerGame",
    "dribbleWonPerGame", "tacklePerGame", "interceptionPerGame",
    "clearancePerGame", "passSuccess", "xG", "xGPerNinety",
    "totalPassesPerGame",
]

POSITION_FEATURES = [
    "clearancePerGame", "shotsPerGame", "xGPerNinety",
    "totalPassesPerGame", "tacklePerGame", "accurateCrossesPerGame",
    "offsideGivenPerGame", "passSuccess",
]

POSITION_GROUPS = ["Forward", "Defender", "Midfielder", "Attacking Mid", "GK"]


class ModelRegistry:
    def __init__(self):
        self.rating_model = None
        self.rating_scaler = None
        self.position_model = None
        self.position_label_encoder = None
        self.playstyle_pipeline: Optional[dict] = None
        self.similarity_df: Optional[pd.DataFrame] = None
        self.loaded = {
            "rating": False,
            "position": False,
            "playstyle": False,
            "similarity": False,
        }

    def load_all(self):
        self._load_rating()
        self._load_position()
        self._load_playstyle()
        self._load_similarity()
        logger.info(f"Model registry loaded: {self.loaded}")

    def _load_pickle(self, path: Path):
        with open(path, "rb") as f:
            return pickle.load(f)

    def _load_rating(self):
        try:
            data = self._load_pickle(PATHS["rating"])
            self.rating_model = data["model"]
            self.rating_scaler = data.get("scaler")
            self.loaded["rating"] = True
        except FileNotFoundError:
            logger.warning(f"[rating] {PATHS['rating'].name} not found — /predict will 503 on rating until you add it")
        except Exception as e:
            logger.error(f"[rating] failed to load: {e}")

    def _load_position(self):
        try:
            data = self._load_pickle(PATHS["position"])
            self.position_model = data["model"]
            self.position_label_encoder = data.get("label_encoder")
            self.loaded["position"] = True
        except FileNotFoundError:
            logger.warning(f"[position] {PATHS['position'].name} not found — /predict will 503 on position until you add it")
        except Exception as e:
            logger.error(f"[position] failed to load: {e}")

    def _load_playstyle(self):
        try:
            self.playstyle_pipeline = self._load_pickle(PATHS["playstyle"])
            self.loaded["playstyle"] = True
        except FileNotFoundError:
            logger.warning(f"[playstyle] {PATHS['playstyle'].name} not found — /predict will skip playstyle until you add it")
        except Exception as e:
            logger.error(f"[playstyle] failed to load: {e}")

    def _load_similarity(self):
        try:
            self.similarity_df = self._load_pickle(PATHS["similarity_data"])
            self.loaded["similarity"] = True
        except FileNotFoundError:
            logger.warning(f"[similarity] {PATHS['similarity_data'].name} not found — /predict will skip similar_players until you add it")
        except Exception as e:
            logger.error(f"[similarity] failed to load: {e}")

    # ---------- Model 1: Rating (SVR regression) ----------
    def predict_rating(self, stats: dict) -> float:
        if not self.loaded["rating"]:
            raise RuntimeError("Rating model not loaded. Add saved_models/rating_model.pkl")
        row = pd.DataFrame([{k: stats[k] for k in RATING_FEATURES}])
        X = self.rating_scaler.transform(row) if self.rating_scaler else row.values
        pred = self.rating_model.predict(X)[0]
        return float(np.clip(pred, 4.0, 9.5))

    # ---------- Model 2: Position (Extra Trees classification) ----------
    def predict_position(self, stats: dict) -> tuple[str, Optional[dict]]:
        if not self.loaded["position"]:
            raise RuntimeError("Position model not loaded. Add saved_models/position_model.pkl")
        row_dict = {k: stats.get(k, 0.0) for k in POSITION_FEATURES}
        row = pd.DataFrame([row_dict])
        pred_encoded = self.position_model.predict(row.values)[0]

        label = (
            self.position_label_encoder.inverse_transform([pred_encoded])[0]
            if self.position_label_encoder is not None
            else str(pred_encoded)
        )

        probs = None
        if hasattr(self.position_model, "predict_proba"):
            proba = self.position_model.predict_proba(row.values)[0]
            classes = (
                self.position_label_encoder.classes_
                if self.position_label_encoder is not None
                else self.position_model.classes_
            )
            probs = {str(c): float(p) for c, p in zip(classes, proba)}

        return str(label), probs

    # ---------- Model 3: Playstyle (KMeans per position group) ----------
    def predict_playstyle(self, position_label: str, stats: dict) -> tuple[str, int, str]:
        if position_label == "GK":
            return "Goalkeeper", 0, "gk"

        if not self.loaded["playstyle"]:
            raise RuntimeError("Playstyle clusters not loaded. Add saved_models/playstyle_clusters.pkl")

        group_key = position_label.lower().replace(" ", "_")
        group_data = self.playstyle_pipeline.get(group_key)
        if group_data is None:
            raise RuntimeError(f"No cluster model found for group '{group_key}'")

        features = group_data["features"]
        row = pd.DataFrame([{k: stats.get(k, 0.0) for k in features}])
        X_scaled = group_data["scaler"].transform(row)
        cluster_id = int(group_data["model"].predict(X_scaled)[0])
        label = group_data["cluster_names"].get(cluster_id, f"Cluster {cluster_id}")

        return label, cluster_id, group_key

    # ---------- Model 4: Similarity (k-NN nearest players) ----------
    def find_similar_players(self, position_label: str, stats: dict, top_n: int = 3) -> list[dict]:
        if not self.loaded["similarity"] or self.similarity_df is None:
            raise RuntimeError("Similarity reference data not loaded. Add saved_models/similarity_reference.pkl")

        df = self.similarity_df
        if position_label == "GK":
            group_players = df[df["pos_group"] == "GK"].copy()
            features = ["clearancePerGame", "tacklePerGame", "passSuccess"]
        else:
            group_key = position_label.lower().replace(" ", "_")
            group_data = self.playstyle_pipeline.get(group_key) if self.playstyle_pipeline else None
            features = group_data["features"] if group_data else RATING_FEATURES
            group_players = df[df["pos_group"] == position_label].copy()

        if group_players.empty:
            return []

        scaler = StandardScaler()
        X_group_scaled = scaler.fit_transform(group_players[features])
        new_row = pd.DataFrame([{k: stats.get(k, 0.0) for k in features}])
        new_scaled = scaler.transform(new_row)

        n_neighbors = min(top_n, len(group_players))
        nn = NearestNeighbors(n_neighbors=n_neighbors)
        nn.fit(X_group_scaled)
        distances, indices = nn.kneighbors(new_scaled)

        similarity_pct = (1 / (1 + distances[0])) * 100
        matches = group_players.iloc[indices[0]]

        results = []
        for (_, row), sim in zip(matches.iterrows(), similarity_pct):
            results.append({
                "name": row.get("Player Name", "Unknown"),
                "team": row.get("Player Team", "Unknown"),
                "similarity": round(float(sim), 1),
                "photo_url": None,
            })
        return results

    def feature_ranges(self) -> dict:
        """Used by GET /meta/feature-ranges. Falls back to empty if no reference data."""
        if self.similarity_df is None:
            return {}
        ranges = {}
        all_features = set(RATING_FEATURES + POSITION_FEATURES)
        for feat in all_features:
            if feat in self.similarity_df.columns:
                col = self.similarity_df[feat]
                ranges[feat] = {
                    "min": float(col.min()),
                    "max": float(col.max()),
                    "median": float(col.median()),
                    "label": feat,
                }
        return ranges


registry = ModelRegistry()
