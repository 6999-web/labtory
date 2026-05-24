@echo off
chcp 65001 >nul
setlocal

echo [LabHub] Starting frontend static server...
cd /d "%~dp0frontend"
if errorlevel 1 (
  echo [LabHub] Failed to enter frontend directory.
  exit /b 1
)

echo [LabHub] Frontend URL: http://127.0.0.1:5500
python -m http.server 5500
