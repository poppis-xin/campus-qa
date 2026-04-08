@echo off
setlocal

cd /d E:\Campus QA\web
if errorlevel 1 (
  echo [ERROR] Cannot enter E:\Campus QA\web
  pause
  exit /b 1
)

where npm >nul 2>nul
if errorlevel 1 (
  echo [ERROR] npm not found in PATH.
  pause
  exit /b 1
)

echo Starting frontend on http://localhost:3000 ...
npm run dev
if errorlevel 1 (
  echo [ERROR] Frontend failed to start. Check logs above.
  pause
  exit /b 1
)
