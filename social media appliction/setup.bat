@echo off
echo ========================================
echo    SocialConnect Setup Script
echo ========================================
echo.

echo Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org
    echo Download the LTS version and run this script again.
    pause
    exit /b 1
)

echo Node.js is installed!
echo.

echo Installing backend dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install backend dependencies
    pause
    exit /b 1
)

echo Backend dependencies installed successfully!
echo.

echo Installing frontend dependencies...
cd client
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install frontend dependencies
    pause
    exit /b 1
)

cd ..
echo Frontend dependencies installed successfully!
echo.

echo ========================================
echo    Setup Complete!
echo ========================================
echo.
echo To start the application:
echo 1. Make sure MongoDB is running
echo 2. Run: npm run dev
echo 3. Open http://localhost:3000 in your browser
echo.
echo For more information, check the README.md file
echo.
pause
