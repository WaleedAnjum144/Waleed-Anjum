@echo off
cd /d "%~dp0"
py -m pip install playwright
py -m playwright install chromium
py capture-screenshots.py
pause
