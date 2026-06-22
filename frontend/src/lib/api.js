// src/lib/api.js
//
// This file defines the ONE contract between the frontend and your FastAPI backend.
// Every request/response shape below must be matched exactly by the backend routes.
// If you change a field name here, change it in the backend too (and vice versa).
//
// Base URL comes from .env -> VITE_API_URL (see .env.example)

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

class ApiError extends Error {
  constructor(message, status, detail) {
    super(message)
    this.status = status
    this.detail = detail
  }
}

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })

  if (!res.ok) {
    let detail = null
    try {
      detail = await res.json()
    } catch {
      /* no json body */
    }
    throw new ApiError(
      detail?.detail || `Request failed (${res.status})`,
      res.status,
      detail
    )
  }

  return res.json()
}

/**
 * POST /predict
 *
 * Runs all 4 models server-side in one call:
 *   1. SVR regression      -> rating
 *   2. Extra Trees clf     -> position group
 *   3. KMeans (per group)  -> playstyle archetype
 *   4. KNN similarity      -> closest real player matches
 *
 * Request body (PlayerStatsInput):
 * {
 *   "goal": 5,
 *   "assistTotal": 11,
 *   "shotsPerGame": 3.6,
 *   "keyPassPerGame": 2.0,
 *   "dribbleWonPerGame": 4.1,
 *   "tacklePerGame": 1.3,
 *   "interceptionPerGame": 0.5,
 *   "clearancePerGame": 0.1,
 *   "passSuccess": 78.0,
 *   "xG": 7.38,
 *   "xGPerNinety": 0.35,
 *   "totalPassesPerGame": 35.4,
 *   "accurateCrossesPerGame": 0.4,
 *   "offsideGivenPerGame": 0.15
 * }
 *
 * Response (PredictionResult):
 * {
 *   "rating": {
 *     "value": 7.42,
 *     "confidence_band": [7.30, 7.54]      // optional, null if not computed
 *   },
 *   "position": {
 *     "label": "Attacking Mid",
 *     "probabilities": {                   // optional, null if model has no predict_proba
 *       "Forward": 0.12, "Defender": 0.02, "Midfielder": 0.18,
 *       "Attacking Mid": 0.61, "GK": 0.0
 *     }
 *   },
 *   "playstyle": {
 *     "label": "Elite Creative Forward",
 *     "cluster_id": 1,
 *     "group": "attacking_mid"
 *   },
 *   "similar_players": [
 *     { "name": "Lamine Yamal", "team": "Barcelona", "similarity": 100.0, "photo_url": null },
 *     { "name": "Florian Wirtz", "team": "Leverkusen", "similarity": 23.6, "photo_url": null },
 *     { "name": "Vinícius Júnior", "team": "Real Madrid", "similarity": 21.6, "photo_url": null }
 *   ]
 * }
 */
export function predictPlayer(stats) {
  return request('/predict', {
    method: 'POST',
    body: JSON.stringify(stats),
  })
}

/**
 * GET /health
 * Response: { "status": "ok", "models_loaded": ["rating", "position", "clustering", "similarity"] }
 */
export function checkHealth() {
  return request('/health')
}

/**
 * GET /meta/feature-ranges
 * Returns min/max/median for each input feature (computed from training data)
 * so the frontend can show realistic placeholder values and slider bounds.
 *
 * Response:
 * {
 *   "goal": { "min": 0, "max": 25, "median": 2, "label": "Goals" },
 *   ...
 * }
 * This endpoint is optional — frontend falls back to hardcoded ranges in
 * src/data/fields.js if it's not implemented yet.
 */
export function getFeatureRanges() {
  return request('/meta/feature-ranges')
}

export { ApiError, BASE_URL }
