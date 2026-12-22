@echo off
title Learn Electronics - course site
cd /d "%~dp0"
set "PORT=3100"

rem   start.bat            normal start: builds only when something changed
rem   start.bat rebuild    forces a fresh build
rem
rem The checks and the browser opening are done by scripts\launcher.mjs, in Node, not in PowerShell.

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Run install.bat first.
  pause
  exit /b 1
)

rem The site stores accounts with Node's built-in SQLite, which needs Node 24 or newer.
set "NODE_MAJOR=0"
for /f "tokens=1 delims=." %%V in ('node -p "process.versions.node"') do set "NODE_MAJOR=%%V"
if "%NODE_MAJOR%"=="" set "NODE_MAJOR=0"
if %NODE_MAJOR% LSS 24 (
  echo This site needs Node.js 24 or newer. This PC has version %NODE_MAJOR%. Run install.bat for the steps.
  pause
  exit /b 1
)

rem The port is busy: a copy of the site is still running (a closed window can leave it behind), or another program.
netstat -ano | findstr /C:":%PORT% " | findstr "LISTENING" >nul
if not errorlevel 1 (
  echo Port %PORT% is already in use, probably by a copy of the site that is still running.
  echo Close its window ^(or end "node.exe" in Task Manager^), then run start.bat again.
  echo The site that is running is at http://localhost:%PORT%
  pause
  exit /b 1
)

rem Install the packages on the first start, and again when package-lock.json changed since the last install.
node scripts\launcher.mjs needs-install
if errorlevel 1 (
  echo Installing packages, this takes a minute...
  call npm ci --no-audit --no-fund
  if errorlevel 1 (
    echo Installing packages failed. Check the internet connection and run install.bat.
    pause
    exit /b 1
  )
)

echo.
if /i "%~1"=="rebuild" if exist ".next" rmdir /s /q ".next"

rem Build only when the site changed since the last build (or was never built).
node scripts\launcher.mjs needs-build
if errorlevel 1 (
  echo Building the site, about a minute. This happens only after changes.
  echo.
  call npm run build
  if errorlevel 1 (
    echo.
    echo The build failed. Read the messages above, or use start-dev.bat to see the error in the browser.
    pause
    exit /b 1
  )
) else (
  echo No changes since the last build: starting right away.
)

echo.
echo Starting the site at http://localhost:%PORT%
echo Keep this window open while you use the site. Close it to stop the site.
echo.

rem Opens the browser once the server answers, in this same window, without a second program.
start "" /b node scripts\launcher.mjs open %PORT%

call npm start
pause
