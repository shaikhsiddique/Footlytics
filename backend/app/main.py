# app/main.py

import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import predict, meta
from app.services.model_registry import registry

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("uvicorn")


@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("Loading models...")
    registry.load_all()
    logger.info("Models loaded successfully.")
    yield
    logger.info("Shutting down.")


app = FastAPI(
    title="Scout API",
    description=(
        "4-model football player intelligence pipeline: "
        "rating regression, position classification, "
        "playstyle clustering, similarity search."
    ),
    version="1.0.0",
    lifespan=lifespan,
)

# Open CORS for demo/project usage
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,  # must be False when using "*"
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(predict.router, prefix="/api", tags=["predict"])
app.include_router(meta.router, prefix="/api", tags=["meta"])


@app.get("/", tags=["health"])
def root():
    return {
        "status": "ok",
        "message": "Scout API is running",
        "docs": "/docs",
    }


@app.get("/health", tags=["health"])
def health():
    return {
        "status": "healthy"
    }