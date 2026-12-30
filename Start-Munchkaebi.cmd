@echo off
setlocal
cd /d "%~dp0" || exit /b 1
where python.exe >nul 2>&1
if errorlevel 1 (
  py -3 serve_game.py
) else (
  python serve_game.py
)
if errorlevel 1 pause
