@echo off
rem Daily backup (started by Windows Task Scheduler, or double-click to run it now).
setlocal
cd /d "%~dp0"
chcp 65001 >nul
call "%~dp0find_node.cmd"
if not defined NODE exit /b 1
"%NODE%" "%~dp0ops\cli.mjs" backup
exit /b %errorlevel%
