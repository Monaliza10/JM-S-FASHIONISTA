@echo off
echo Starting JM'S Fashionista...

echo [1/1] Starting Unified Development Server...
start cmd /k "cd frontend && npm run dev"

echo.
echo System is starting in a new window.
echo Please keep the new window open.
echo.
pause
