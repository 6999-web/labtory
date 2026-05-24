@echo off
chcp 65001 >nul
setlocal

echo [LabHub] Starting backend service...
cd /d "%~dp0backend"
if errorlevel 1 (
  echo [LabHub] Failed to enter backend directory.
  exit /b 1
)

echo [LabHub] Installing backend dependencies...
python -m pip install -r requirements.txt
if errorlevel 1 (
  echo [LabHub] Dependency installation failed.
  exit /b 1
)

echo [LabHub] Backend URL: http://127.0.0.1:8000
echo [LabHub] API docs: http://127.0.0.1:8000/docs
uvicorn main:app --reload --port 8000
