# Scout API (backend)

FastAPI service that runs 4 trained models against a player's raw stat line:

1. **Rating** &mdash; SVR regression
2. **Position** &mdash; Extra Trees classification
3. **Playstyle** &mdash; K-Means clustering (one model per position group)
4. **Similarity** &mdash; k-NN nearest-player search

## Setup

```bash
cd backend
pip install -r requirements.txt --break-system-packages   # drop the flag if not needed on your machine
uvicorn app.main:app --reload --port 8000
```

Visit `http://localhost:8000/docs` for the interactive API explorer.

## Plugging in your models

Drop your pickled models into `saved_models/` using these exact filenames
(or edit `PATHS` in `app/services/model_registry.py` if you named them
differently):

| File | Expected contents |
|---|---|
| `rating_model.pkl` | `{'model': <fitted SVR>, 'scaler': <fitted StandardScaler>}` |
| `position_model.pkl` | `{'model': <fitted ExtraTreesClassifier>, 'label_encoder': <fitted LabelEncoder>}` |
| `playstyle_clusters.pkl` | dict keyed by `forward` / `defender` / `midfielder` / `attacking_mid`, each `{'model': KMeans, 'scaler', 'features', 'cluster_names'}` &mdash; exactly what you built in the notebook |
| `similarity_reference.pkl` | cleaned DataFrame with a `pos_group` column &mdash; **already generated for you**, see below |

The `similarity_reference.pkl` has already been built from your CSV and is
sitting in `saved_models/` &mdash; you don't need to do anything for Model 4.
To rebuild it (e.g. with an updated CSV), run:

```bash
python3 scripts/build_similarity_reference.py /path/to/Football_Player_Data-Analysis.csv
```

The app loads whatever models exist at startup and **degrades gracefully** &mdash;
missing files log a warning instead of crashing, and `/predict` returns a
clear 503 only for the specific model that's missing (rating/position are
required; playstyle/similarity are optional and just get omitted from the
response if absent).

Check what's currently loaded any time with:

```bash
curl http://localhost:8000/health
```

## Quick test

Once your models are in place:

```bash
./test_predict.sh
```

## API contract

See `app/schemas/player.py` for the exact request/response shape, and
`frontend/src/lib/api.js` for the matching frontend-side documentation.
Both must stay in sync.
