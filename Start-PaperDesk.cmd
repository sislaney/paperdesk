@echo off
setlocal
cd /d "%~dp0"
if exist "runtime\python.exe" (
  "runtime\python.exe" -X utf8 -B desk.py serve
) else (
  py -3 -X utf8 -B desk.py serve
)
if errorlevel 1 pause
