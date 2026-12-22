@echo off
title Learn Electronics - editing mode
cd /d "%~dp0"
set "PORT=3100"

rem Editing mode: changes to lessons and components appear in the browser right away,
rem but pages load more slowly than with start.bat. Use this while writing lessons.

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Run install.bat first.
  pause
  exit /b 1
)

netstat -ano | findstr /C:":%PORT% " | findstr "LISTENING" >nul
if not errorlevel 1 (
  echo Port %PORT% is already in use, probably by a copy of the site that is still running.
  echo Close its window ^(or end "node.exe" in Task Manager^), then run start-dev.bat again.
  pause
  exit /b 1
)

node scripts\launcher.mjs needs-install
if errorlevel 1 (
  echo Installing packages, this takes a minute...
  call npm ci --no-audit --no-fund
  if errorlevel 1 (
    echo Installing packages failed. Run install.bat.
    pause
    exit /b 1
  )
)

echo.
echo Starting the site in editing mode at http://localhost:%PORT%
echo Keep this window open while you use the site. Close it to stop the site.
echo.

start "" /b node scripts\launcher.mjs open %PORT%

call npm run dev
pause
