@echo off
cd /d "%~dp0"
start "Lesson plans (cierra esta ventana para apagar la web)" /min node servidor.mjs
timeout /t 1 /nobreak >nul
start "" http://127.0.0.1:4475
