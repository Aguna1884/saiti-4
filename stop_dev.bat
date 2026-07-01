@echo off
title Economic Dashboard - Stop Dev Server
echo Stopping Economic Data Dashboard...
echo.

:: Find and kill the process using port 3000
for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":3000 "') do (
    echo Killing process PID: %%a
    taskkill /PID %%a /F >nul 2>&1
)

echo.
echo Dev server stopped. Port 3000 is now free.
