#!/usr/bin/env bash
set -e

cd "$(dirname "$0")/backend"

echo "[LabHub] Starting backend service..."
echo "[LabHub] Installing backend dependencies..."
python -m pip install -r requirements.txt

echo "[LabHub] Backend URL: http://127.0.0.1:8000"
echo "[LabHub] API docs: http://127.0.0.1:8000/docs"
uvicorn main:app --reload --port 8000
