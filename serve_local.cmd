@echo off
REM 프로젝트 루트에서만 로컬 서버를 켭니다. 잘못된 폴더/중복 8765 서버로 404가 나는 것을 막습니다.
setlocal
cd /d "%~dp0"

powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0serve_local.ps1"
exit /b %ERRORLEVEL%
