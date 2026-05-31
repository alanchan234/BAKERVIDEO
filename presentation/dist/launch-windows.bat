@echo off
setlocal
set "DIR=%~dp0"
set "CHROME=C:\Program Files\Google\Chrome\Application\chrome.exe"
if not exist "%CHROME%" set "CHROME=C:\Program Files (x86)\Google\Chrome\Application\chrome.exe"
if not exist "%CHROME%" (
  echo Google Chrome not found. Open index.html manually and press F11.
  pause & exit /b 1
)
start "" "%CHROME%" --kiosk --app="file:///%DIR%index.html"
endlocal
