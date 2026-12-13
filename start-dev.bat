@echo off
rem Opens this project in VS Code and starts the Next.js dev server.
cd /d "%~dp0"

where code >nul 2>nul
if %errorlevel%==0 (
  start "" code .
) else if exist "%LOCALAPPDATA%\Programs\Microsoft VS Code\Code.exe" (
  start "" "%LOCALAPPDATA%\Programs\Microsoft VS Code\Code.exe" "%~dp0."
)

rem Open the app in the browser once the server has had time to start.
start "" cmd /c "timeout /t 10 >nul & start http://localhost:3000"

echo Starting dev server on http://localhost:3000 (close this window to stop it)
npm run dev
pause
