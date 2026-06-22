# app/routers/predict.py
from fastapi import APIRouter, HTTPException
import logging

from app.schemas.player import (
    PlayerStatsInput, PredictionResult, RatingResult,
    PositionResult, PlaystyleResult, SimilarPlayer,
)
from app.services.model_registry import registry

logger = logging.getLogger("uvicorn")
router = APIRouter()


@router.post("/predict", response_model=PredictionResult)
def predict(stats_input: PlayerStatsInput):
    stats = stats_input.model_dump()

    # Model 1 — Rating
    try:
        rating_value = registry.predict_rating(stats)
    except RuntimeError as e:
        raise HTTPException(status_code=503, detail=str(e))

    # Model 2 — Position
    try:
        position_label, position_probs = registry.predict_position(stats)
    except RuntimeError as e:
        raise HTTPException(status_code=503, detail=str(e))

    # Model 3 — Playstyle (degrades gracefully: omit instead of failing the whole request)
    try:
        playstyle_label, cluster_id, group_key = registry.predict_playstyle(position_label, stats)
        playstyle_result = PlaystyleResult(label=playstyle_label, cluster_id=cluster_id, group=group_key)
    except RuntimeError as e:
        logger.warning(f"Playstyle skipped: {e}")
        playstyle_result = PlaystyleResult(label="Unavailable", cluster_id=-1, group="unknown")

    # Model 4 — Similar players (degrades gracefully)
    try:
        similar_raw = registry.find_similar_players(position_label, stats, top_n=3)
        similar_players = [SimilarPlayer(**p) for p in similar_raw]
    except RuntimeError as e:
        logger.warning(f"Similarity skipped: {e}")
        similar_players = []

    return PredictionResult(
        rating=RatingResult(value=round(rating_value, 2), confidence_band=[
            round(rating_value - 0.12, 2), round(rating_value + 0.12, 2)
        ]),
        position=PositionResult(label=position_label, probabilities=position_probs),
        playstyle=playstyle_result,
        similar_players=similar_players,
    )
