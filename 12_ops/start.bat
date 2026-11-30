@echo off
rem dabei Deutsch ops tool: double-click to open the control panel in your browser.
setlocal
cd /d "%~dp0"
title dabei ops - keep this window open
chcp 65001 >nul
call "%~dp0find_node.cmd"
if not defined NODE goto end
"%NODE%" "%~dp0ops\app.mjs"
:end
echo.
pause
