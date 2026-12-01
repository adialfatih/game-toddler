@echo off
rem Buka Taman Bermain layar penuh di TV (Windows), suara langsung boleh bunyi.
rem Pakai: klik dua kali file ini, atau jalankan  main-di-tv.bat  dari terminal.
rem Keluar dari layar penuh: tekan F11 atau Alt+F4.
rem Chrome dibuka dengan profil sendiri (terpisah dari Chrome biasa), jadi tidak perlu
rem menutup Chrome yang lain. Izin kamera akan ditanya sekali di profil ini.
setlocal
cd /d "%~dp0"
set PORT=8985

rem Cari Python
set "PY="
where py >nul 2>&1 && set "PY=py -3"
if not defined PY where python >nul 2>&1 && set "PY=python"
if not defined PY (
  echo Python tidak ditemukan. Install dari https://www.python.org lalu coba lagi.
  pause
  exit /b 1
)

rem Cari Chrome
set "CHROME="
for %%P in (
  "%ProgramFiles%\Google\Chrome\Application\chrome.exe"
  "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
  "%LocalAppData%\Google\Chrome\Application\chrome.exe"
) do if not defined CHROME if exist %%P set "CHROME=%%~P"
if not defined CHROME (
  echo Google Chrome tidak ditemukan. Install Chrome lalu coba lagi.
  pause
  exit /b 1
)

rem Nyalakan server kalau belum jalan (jendela kecil terpisah, tutup jendela itu untuk berhenti)
curl -s -o nul "http://localhost:%PORT%/" >nul 2>&1
if errorlevel 1 (
  start "Server Taman Bermain" /min %PY% serve.py %PORT%
  timeout /t 2 /nobreak >nul
)

start "" "%CHROME%" --user-data-dir="%LocalAppData%\taman-bermain-chrome" ^
  --autoplay-policy=no-user-gesture-required --start-fullscreen --no-first-run ^
  --app="http://localhost:%PORT%/"
endlocal
