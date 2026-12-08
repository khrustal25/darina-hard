@echo off
cd /d "%~dp0"
echo.
echo  DARINA HARD
echo  -----------
echo  Otkryvaetsya http://localhost:3000
echo  Esli ne otkrylos - skopiruyte ssylku v brauzer.
echo.
if not exist "node_modules\" (
  echo Ustanovka zavisimostey...
  call npm install
)
start "" "http://localhost:3000"
call npm run start -- -H 0.0.0.0 -p 3000
pause