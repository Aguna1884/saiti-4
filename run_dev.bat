@echo off
title Economic Dashboard - Dev Server
cd /d "%~dp0"

:: Add node_bin to PATH so that Next.js and spawned workers can find the node executable
set "PATH=%~dp0node_bin;%PATH%"

echo Starting Economic Data Dashboard (Georgian)...
echo Open http://localhost:3000 in your browser.
echo.

call npm run dev
pause
