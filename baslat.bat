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

rem Master Atlasi zaten acik mi? Acik olani bul ve onu ac (yeni sunucu baslatma).
for %%P in (5173 5174 5175 5176 5177 5178 5179 5180) do (
  curl.exe -s -m 2 http://localhost:%%P/ 2>nul | findstr /C:"<title>Master Atlas" >nul
  if not errorlevel 1 (
    echo Master Atlasi zaten calisiyor: http://localhost:%%P
    start "" http://localhost:%%P/
    exit /b 0
  )
)

rem 5173 baska bir programdaysa Vite kendiliginden bos bir porta gecer.
netstat -ano | findstr /R /C:":5173 .*LISTENING" >nul
if not errorlevel 1 (
  echo.
  echo 5173 baska bir program tarafindan kullaniliyor; Master Atlasi bos bir portta acilacak.
  echo Not: profil, kisa liste ve takip her port icin ayri saklanir. Bu portta bos gorunebilir.
  echo Notlar etkilenmez. Hepsini geri gormek icin 5173'u kullanan programi kapatip yeniden baslat.
  echo.
)

echo Master Atlasi baslatiliyor. Tarayici dogru adresle kendiliginden acilacak.
echo Durdurmak icin bu pencereyi kapat.
call npm run dev -- --open
pause
