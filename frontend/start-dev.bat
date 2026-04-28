@echo off
setlocal

for %%I in ("%~dp0.") do set "FRONTEND_DIR=%%~fI"
for %%I in ("%FRONTEND_DIR%\..\backend") do set "BACKEND_DIR=%%~fI"

if not exist "%BACKEND_DIR%\artisan" (
  echo Backend path not found: %BACKEND_DIR%
  exit /b 1
)

for %%P in (5173 8000) do (
  for /f "tokens=5" %%A in ('netstat -ano ^| findstr :%%P ^| findstr LISTENING') do (
    taskkill /F /PID %%A >nul 2>nul
  )
)

start "" /B powershell -NoProfile -Command "Set-Location '%BACKEND_DIR%'; php artisan serve --host=127.0.0.1 --port=8000 > storage/logs/dev-server.log 2>&1"

powershell -NoProfile -Command "$ready = $false; while (-not $ready) { try { $client = New-Object System.Net.Sockets.TcpClient('127.0.0.1', 8000); $client.Close(); $ready = $true } catch { Start-Sleep -Milliseconds 250 } }" >nul 2>nul

echo http://localhost:5173/
vite --port 5173 --strictPort --logLevel silent
