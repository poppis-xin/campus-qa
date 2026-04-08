@echo off
setlocal

set "MYSQL_BIN=C:\Program Files\MySQL\MySQL Server 8.0\bin"
if not exist "%MYSQL_BIN%\mysql.exe" (
  echo [ERROR] MySQL client not found: %MYSQL_BIN%\mysql.exe
  pause
  exit /b 1
)

set "PATH=%MYSQL_BIN%;%PATH%"
where mvn >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Maven not found in PATH.
  pause
  exit /b 1
)

if "%DB_HOST%"=="" set "DB_HOST=127.0.0.1"
if "%DB_PORT%"=="" set "DB_PORT=3306"
if "%DB_USER%"=="" set "DB_USER=root"
if "%DB_PASSWORD%"=="" set "DB_PASSWORD=123456"
if "%DB_NAME%"=="" set "DB_NAME=campus_qa_portal"

echo Using MySQL from: %MYSQL_BIN%
echo Ensuring database exists: %DB_NAME%
"%MYSQL_BIN%\mysql.exe" -h%DB_HOST% -P%DB_PORT% -u%DB_USER% -p%DB_PASSWORD% -e "CREATE DATABASE IF NOT EXISTS \`%DB_NAME%\` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
if errorlevel 1 (
  echo [ERROR] Failed to create/check database.
  echo Please verify DB_HOST/DB_PORT/DB_USER/DB_PASSWORD.
  pause
  exit /b 1
)

set "SPRING_PROFILES_ACTIVE=mysql"
set "DB_DRIVER=com.mysql.cj.jdbc.Driver"
set "DB_URL=jdbc:mysql://%DB_HOST%:%DB_PORT%/%DB_NAME%?useUnicode=true&characterEncoding=utf8&useSSL=false&serverTimezone=Asia/Shanghai"

cd /d E:\Campus QA\server
if errorlevel 1 (
  echo [ERROR] Cannot enter E:\Campus QA\server
  pause
  exit /b 1
)

echo Starting backend with MySQL profile on http://localhost:8080 ...
mvn spring-boot:run
if errorlevel 1 (
  echo [ERROR] Backend failed to start with MySQL profile.
  pause
  exit /b 1
)
