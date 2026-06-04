@echo off
title ComfyUI Prompt Generator

echo.
echo ================================
echo   ComfyUI Prompt Generator
echo         Start Script v2.0
echo ================================
echo.

cd /d "%~dp0"

echo [CHECK] Checking Node.js environment...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js not found!
    echo.
    echo Please install Node.js first:
    echo https://nodejs.org/
    echo.
    pause
    exit /b 1
)
echo [OK] Node.js is ready

echo.
echo [CHECK] Checking proxy-server.js...
if not exist "proxy-server.js" (
    echo [ERROR] proxy-server.js not found!
    echo.
    pause
    exit /b 1
)
echo [OK] proxy-server.js exists

echo.
echo [CHECK] Checking index.html...
if not exist "index.html" (
    echo [ERROR] index.html not found!
    echo.
    pause
    exit /b 1
)
echo [OK] index.html exists

echo.
echo [START] Starting proxy server...
start /min "ComfyUI Proxy" node proxy-server.js

echo [WAIT] Waiting for server to start (3 seconds)...
timeout /t 3 /nobreak >nul

echo.
echo [TEST] Testing server...
powershell -Command "try { Invoke-WebRequest -Uri 'http://localhost:3000' -UseBasicParsing -TimeoutSec 5 | Out-Null; Write-Host '[OK] Server started successfully' } catch { Write-Host '[WARNING] Server may not be ready, please check manually' }"

echo.
echo [OPEN] Opening browser...
start "" "http://localhost:3000"

echo.
echo ================================
echo         START COMPLETE!
echo ================================
echo.
echo Access URL: http://localhost:3000
echo API Proxy:  http://localhost:3000/api/
echo.
echo Features:
echo   - Prompt Template Management (Save/Load/Delete)
echo   - Tag Translation via Baidu API
echo   - Category Drag and Drop Sorting
echo   - Negative Prompt Category Support
echo   - Grid Layout for Categories
echo.
echo Press any key to close this window...
pause >nul