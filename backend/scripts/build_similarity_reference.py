# scripts/build_similarity_reference.py
"""
Run this once to generate saved_models/similarity_reference.pkl from your
original CSV. This file is what Model 4 (k-NN similarity search) searches
over to find real player matches.

Usage:
    cd backend
    python3 scripts/build_similarity_reference.py /path/to/Football_Player_Data-Analysis.csv

This mirrors the exact cleaning steps used during training (same as your
notebook), so the data backend uses for similarity search matches what
the models were trained on.
"""
import sys
import pickle
from pathlib import Path

import pandas as pd

OUTPUT_PATH = Path(__file__).resolve().parent.parent / "saved_models" / "similarity_reference.pkl"


def group_position(pos: str) -> str:
    pos = str(pos)
    if "GK" in pos:
        return "GK"
    if pos in ["LB", "RB"] or "D(" in pos:
        return "Defender"
    if "DMC" in pos or (("M(" in pos) and "AM" not in pos):
        return "Midfielder"
    if "AM(" in pos:
        return "Attacking Mid"
    if "FW" in pos:
        return "Forward"
    return "Midfielder"


def main(csv_path: str):
    df = pd.read_csv(csv_path)

    df["xGPerNinety"] = pd.to_numeric(df["xGPerNinety"], errors="coerce")
    df["xGPerNinety"] = df["xGPerNinety"].fillna(df["xGPerNinety"].median())

    fill_cols = [
        "totalPassesPerGame", "passSuccess", "accurateCrossesPerGame",
        "accurateLongPassPerGame", "accurateThroughBallPerGame",
    ]
    for col in fill_cols:
        if col in df.columns:
            df[col] = df[col].fillna(df[col].median())

    df["pos_group"] = df["Position 1"].apply(group_position)

    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    with open(OUTPUT_PATH, "wb") as f:
        pickle.dump(df, f)

    print(f"Saved {len(df)} players to {OUTPUT_PATH}")
    print(df["pos_group"].value_counts())


if __name__ == "__main__":
    if len(sys.argv) != 2:
        print("Usage: python3 scripts/build_similarity_reference.py <path_to_csv>")
        sys.exit(1)
    main(sys.argv[1])
