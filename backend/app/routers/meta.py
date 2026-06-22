# app/routers/meta.py
from fastapi import APIRouter
from app.schemas.player import HealthResponse
from app.services.model_registry import registry

router = APIRouter()


@router.get("/health", response_model=HealthResponse)
def health():
    loaded = [name for name, ok in registry.loaded.items() if ok]
    return HealthResponse(status="ok", models_loaded=loaded)


@router.get("/meta/feature-ranges")
def feature_ranges():
    return registry.feature_ranges()
