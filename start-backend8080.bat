@echo off
setlocal

cd /d E:\Campus QA\server
if errorlevel 1 (
  echo [ERROR] Cannot enter E:\Campus QA\server
  pause
  exit /b 1
)

where mvn >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Maven not found in PATH.
  pause
  exit /b 1
)

echo Starting backend on http://localhost:8080 ...
mvn spring-boot:run
if errorlevel 1 (
  echo [ERROR] Backend failed to start. Check logs above.
  pause
  exit /b 1
)
