@echo off
echo 🎓 Blockchain Student Identity System - Complete Setup
echo ==================================================
echo.

echo 📚 For complete beginners, read these first:
echo - COMPLETE_BEGINNERS_GUIDE.md (Everything from scratch)
echo - QUICK_START.md (5-minute setup)
echo - LEARNING_GUIDE.md (Step-by-step learning)
echo.

echo 🚀 Starting automatic setup...
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed!
    echo.
    echo Please install Node.js from: https://nodejs.org
    echo Then run this file again.
    echo.
    pause
    exit /b 1
)

echo ✅ Node.js found!
echo.

REM Check if we're in the right directory
if not exist "package.json" (
    echo ❌ Not in the project directory!
    echo Please run this from the project folder.
    echo.
    pause
    exit /b 1
)

echo ✅ Project files found!
echo.

REM Install dependencies
echo 📦 Installing dependencies...
npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies!
    echo Please check your internet connection.
    echo.
    pause
    exit /b 1
)

echo ✅ Dependencies installed successfully!
echo.

REM Start the development server
echo 🌐 Starting development server...
echo.
echo The application will open in your browser automatically.
echo Press Ctrl+C to stop the server when you're done.
echo.
echo URL: http://localhost:3000
echo.

npm run dev
