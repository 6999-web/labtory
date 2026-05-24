#!/usr/bin/env bash
set -e

cd "$(dirname "$0")/frontend"

echo "[LabHub] Starting frontend static server..."
echo "[LabHub] Frontend URL: http://127.0.0.1:5500"
python -m http.server 5500
