@echo off
rem Finds Node.js 20+ or downloads a private copy into runtime\ (one time). Sets NODE.
set "NODE="
where node >nul 2>nul
if errorlevel 1 goto portable
node -e "process.exit(+process.versions.node.split('.')[0]>=20?0:1)" >nul 2>nul
if errorlevel 1 goto portable
set "NODE=node"
goto :eof
:portable
if exist "%~dp0runtime\node.exe" goto useportable
echo.
echo  Downloading Node.js (one time, about 80 MB)...
if not exist "%~dp0runtime" mkdir "%~dp0runtime"
set "NARCH=win-x64"
if /i "%PROCESSOR_ARCHITECTURE%"=="ARM64" set "NARCH=win-arm64"
powershell -NoProfile -ExecutionPolicy Bypass -Command "$ProgressPreference='SilentlyContinue'; [Net.ServicePointManager]::SecurityProtocol=[Net.SecurityProtocolType]::Tls12; Invoke-WebRequest -UseBasicParsing -Uri ('https://nodejs.org/dist/v22.21.1/' + $env:NARCH + '/node.exe') -OutFile ($env:TEMP + '\dabei-node.exe')"
if errorlevel 1 goto failed
move /y "%TEMP%\dabei-node.exe" "%~dp0runtime\node.exe" >nul
if errorlevel 1 goto failed
:useportable
set "NODE=%~dp0runtime\node.exe"
goto :eof
:failed
echo.
echo  Could not download Node.js. Check the internet connection, or install it from https://nodejs.org (LTS) and run this again.
set "NODE="
goto :eof
