@echo off
setlocal EnableDelayedExpansion
title Learn Electronics - install
cd /d "%~dp0"
set "PORT=3100"
set "NODE_MIN=24"

rem Installs the packages the site needs on this PC, then builds and checks it. Start the site afterwards with start.bat.
rem It downloads only npm packages: Node.js itself is installed by hand (or by IT), and nothing here asks for
rem administrator rights.

echo.
echo  Learn Electronics - installing on %COMPUTERNAME%
echo  ================================================
echo.

rem 1. Node.js 24 or newer: the site stores accounts with Node's built-in SQLite.
set "NODE_VERSION="
set "NODE_MAJOR=0"
where node >nul 2>nul
if not errorlevel 1 (
  for /f "delims=" %%V in ('node -p "process.versions.node"') do set "NODE_VERSION=%%V"
  for /f "tokens=1 delims=." %%M in ("!NODE_VERSION!") do set "NODE_MAJOR=%%M"
)
if !NODE_MAJOR! LSS %NODE_MIN% (
  if defined NODE_VERSION (
    echo [1/4] This PC has Node.js !NODE_VERSION!, the site needs version %NODE_MIN% or newer.
  ) else (
    echo [1/4] Node.js is not installed.
  )
  echo.
  echo       Install Node.js %NODE_MIN% LTS or newer, from the company software portal or from https://nodejs.org
  echo       ^(the LTS button^), then close this window and run install.bat again.
  echo       The download page opens now.
  start "" https://nodejs.org/en/download
  echo.
  pause
  exit /b 1
)
echo [1/4] Node.js !NODE_VERSION! is installed.
echo.

rem 2. Settings: .env.local from the template.
if exist ".env.local" (
  echo [2/4] Settings: .env.local already exists, kept as it is.
) else (
  copy /y ".env.example" ".env.local" >nul
  echo [2/4] Settings: created .env.local. Put the instructor e-mail addresses in TEACHER_EMAILS.
)
echo.

rem A running site keeps its package files open: npm cannot replace them and stops halfway, with node_modules half deleted.
netstat -ano | findstr /C:":%PORT% " | findstr "LISTENING" >nul
if not errorlevel 1 (
  echo The site is running ^(port %PORT% is in use^). Close the start.bat window first, then run install.bat again.
  pause
  exit /b 1
)

rem 3. Packages, exactly the versions in package-lock.json.
echo [3/4] Installing the packages, this takes a few minutes the first time...
call npm ci --no-audit --no-fund
if errorlevel 1 (
  echo.
  echo Installing the packages failed. Check the internet connection. On a company network npm may need the proxy:
  echo     npm config set proxy http://PROXY:PORT
  echo     npm config set https-proxy http://PROXY:PORT
  echo then run install.bat again.
  pause
  exit /b 1
)
echo.

rem 4. Build the site and check the circuit code.
echo [4/4] Building the site, about a minute...
if exist ".next" rmdir /s /q ".next"
call npm run build
if errorlevel 1 (
  echo.
  echo The build failed. Read the messages above.
  pause
  exit /b 1
)
call npm test >nul 2>&1
if errorlevel 1 (
  echo       Warning: the circuit tests failed. The site works, but run "npm test" to see what is wrong.
) else (
  echo       Circuit tests passed.
)
if not exist "data" mkdir "data"

echo.
echo  Done. Start the site with start.bat, then open http://localhost:%PORT%
node scripts\launcher.mjs addresses %PORT%
echo.
echo  If other PCs cannot open those addresses, the Windows firewall blocks port %PORT%. An administrator can open it
echo  once with:
echo     netsh advfirewall firewall add rule name="Learn Electronics %PORT%" dir=in action=allow protocol=TCP localport=%PORT% profile=private,domain
echo.
pause
exit /b 0
