#!/usr/bin/env bash
# Quick smoke test for the running API. Usage: ./test_predict.sh (after starting uvicorn)
set -e

URL="${1:-http://localhost:8000}"

echo "--- /health ---"
curl -s "$URL/health" | python3 -m json.tool

echo ""
echo "--- /predict (Lamine Yamal-style stats) ---"
curl -s -X POST "$URL/predict" \
  -H "Content-Type: application/json" \
  -d '{
    "goal": 5, "assistTotal": 11, "shotsPerGame": 3.6,
    "keyPassPerGame": 2.0, "dribbleWonPerGame": 4.1,
    "tacklePerGame": 1.3, "interceptionPerGame": 0.5,
    "clearancePerGame": 0.1, "passSuccess": 78.0,
    "xG": 7.38, "xGPerNinety": 0.35, "totalPassesPerGame": 35.4,
    "accurateCrossesPerGame": 0.4
  }' | python3 -m json.tool
