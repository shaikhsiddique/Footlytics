# Scout — Football Player Intelligence System

A full-stack app that takes a raw player stat line and runs it through
4 trained ML models to produce a scout-style report: predicted rating,
position, playstyle archetype, and the closest real professional matches.

```
football-scout/
├── frontend/   React + Vite + Tailwind CSS
└── backend/    FastAPI + scikit-learn
```

## The pipeline

| # | Model | Type | What it predicts |
|---|---|---|---|
| 1 | SVR | Regression | Player rating (e.g. 7.42) |
| 2 | Extra Trees | Classification | Position group (Forward / Defender / Midfielder / Attacking Mid / GK) |
| 3 | K-Means &times; 4 | Clustering | Playstyle archetype within the predicted position |
| 4 | k-NN | Similarity search | Closest real professional player matches |

## Running it locally

**1. Backend** (start this first)

```bash
cd backend
pip install -r requirements.txt --break-system-packages
uvicorn app.main:app --reload --port 8000
```

The similarity model is already built from your CSV. Drop in
`rating_model.pkl`, `position_model.pkl`, and `playstyle_clusters.pkl`
from your notebook into `backend/saved_models/` &mdash; see `backend/README.md`
for the exact format each one needs.

**2. Frontend**

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. The header shows **MODELS ONLINE** once the
backend is reachable and `/health` reports loaded models; otherwise it
shows **DEMO MODE** and the UI keeps working using simulated predictions
(see `frontend/src/lib/mockPredict.js`) so you can build/demo the frontend
independently of backend progress.

## Notes for next steps

- `similarity_reference.pkl` is regenerable any time via
  `backend/scripts/build_similarity_reference.py` if your CSV changes.
- CORS in `backend/app/main.py` is currently locked to `localhost:5173`.
  Add your deployed frontend's origin there before deploying.
