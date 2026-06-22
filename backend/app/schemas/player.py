# app/schemas/player.py
"""
These schemas are the source of truth for the API contract.
They must match src/lib/api.js on the frontend exactly — field names,
nesting, and types. If you change something here, update the frontend
JSDoc comment in api.js too.
"""
from pydantic import BaseModel, Field
from typing import Optional


class PlayerStatsInput(BaseModel):
    """The 12 raw stats collected from the frontend form."""
    goal: float = Field(..., ge=0, description="Total goals scored")
    assistTotal: float = Field(..., ge=0, description="Total assists")
    shotsPerGame: float = Field(..., ge=0, description="Shots per game")
    keyPassPerGame: float = Field(..., ge=0, description="Key passes per game")
    dribbleWonPerGame: float = Field(..., ge=0, description="Successful dribbles per game")
    tacklePerGame: float = Field(..., ge=0, description="Tackles per game")
    interceptionPerGame: float = Field(..., ge=0, description="Interceptions per game")
    clearancePerGame: float = Field(..., ge=0, description="Clearances per game")
    offsideGivenPerGame: float = Field(0.0, ge=0, description="Times caught offside per game")
    passSuccess: float = Field(..., ge=0, le=100, description="Pass completion %")
    xG: float = Field(..., ge=0, description="Total expected goals")
    xGPerNinety: float = Field(..., ge=0, description="Expected goals per 90")
    totalPassesPerGame: float = Field(..., ge=0, description="Passes attempted per game")
    accurateCrossesPerGame: float = Field(0.0, ge=0, description="Completed crosses per game")

    class Config:
        json_schema_extra = {
            "example": {
                "goal": 5, "assistTotal": 11, "shotsPerGame": 3.6,
                "keyPassPerGame": 2.0, "dribbleWonPerGame": 4.1,
                "tacklePerGame": 1.3, "interceptionPerGame": 0.5,
                "clearancePerGame": 0.1, "passSuccess": 78.0,
                "xG": 7.38, "xGPerNinety": 0.35, "totalPassesPerGame": 35.4,
                "accurateCrossesPerGame": 0.4, "offsideGivenPerGame": 0.15,
            }
        }


class RatingResult(BaseModel):
    value: float
    confidence_band: Optional[list[float]] = None


class PositionResult(BaseModel):
    label: str
    probabilities: Optional[dict[str, float]] = None


class PlaystyleResult(BaseModel):
    label: str
    cluster_id: int
    group: str


class SimilarPlayer(BaseModel):
    name: str
    team: str
    similarity: float
    photo_url: Optional[str] = None


class PredictionResult(BaseModel):
    rating: RatingResult
    position: PositionResult
    playstyle: PlaystyleResult
    similar_players: list[SimilarPlayer]


class HealthResponse(BaseModel):
    status: str
    models_loaded: list[str]


class FeatureRange(BaseModel):
    min: float
    max: float
    median: float
    label: str
