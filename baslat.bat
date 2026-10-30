@echo off
chcp 65001 >nul
title Master Atlasi
cd /d "%~dp0"

if not exist node_modules (
  echo Ilk kurulum yapiliyor...
  call npm install
  if errorlevel 1 (
    echo Kurulum basarisiz oldu.
    pause
    exit /b 1
  )
)

netstat -ano | findstr /R /C:":5173 .*LISTENING" >nul
if not errorlevel 1 (
  echo Sunucu zaten calisiyor, tarayici aciliyor.
  start "" http://localhost:5173
  exit /b 0
)

echo Master Atlasi baslatiliyor: http://localhost:5173
echo Durdurmak icin bu pencereyi kapat.
start "" /b cmd /c "timeout /t 3 /nobreak >nul & start http://localhost:5173"
call npm run dev -- --port 5173 --strictPort
pause
