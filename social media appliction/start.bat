@echo off
echo ========================================
echo    Starting SocialConnect
echo ========================================
echo.

echo Starting backend server...
start "Backend Server" cmd /k "npm run server"

echo Waiting 3 seconds for backend to start...
timeout /t 3 /nobreak >nul

echo Starting frontend server...
start "Frontend Server" cmd /k "cd client && npm start"

echo.
echo ========================================
echo    Application Started!
echo ========================================
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Both servers are starting in separate windows.
echo The frontend will automatically open in your browser.
echo.
pause
