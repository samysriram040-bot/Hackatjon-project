@echo off
cls
title Student Identity Blockchain - Starting...
color 0B

echo.
echo ============================================================
echo    STUDENT IDENTITY BLOCKCHAIN - AUTOMATIC STARTUP
echo ============================================================
echo.
echo This will:
echo   1. Install dependencies (if needed)
echo   2. Compile smart contracts
echo   3. Start blockchain server
echo   4. Deploy contracts
echo   5. Launch web application
echo.
echo Please wait... This takes 5-10 minutes the first time.
echo After first time, it only takes 30 seconds.
echo.
echo ============================================================
echo.

cd /d "%~dp0"

REM ============================================================
REM STEP 1: Check and Install Dependencies
REM ============================================================
if exist "node_modules" (
    echo [STEP 1/5] Dependencies already installed - SKIPPING
) else (
    echo [STEP 1/5] Installing dependencies...
    echo             This will take 3-5 minutes. Please wait...
    echo.
    call npm install --legacy-peer-deps
    if %ERRORLEVEL% NEQ 0 (
        echo.
        echo [ERROR] Failed to install dependencies
        echo Please check your internet connection and try again.
        echo.
        pause
        exit /b 1
    )
    echo.
    echo [SUCCESS] Dependencies installed!
)
echo.

REM ============================================================
REM STEP 2: Compile Smart Contracts
REM ============================================================
echo [STEP 2/5] Compiling smart contracts...
call npm run compile
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [ERROR] Compilation failed
    echo.
    pause
    exit /b 1
)
echo [SUCCESS] Contracts compiled!
echo.

REM ============================================================
REM STEP 3: Create Environment File
REM ============================================================
echo [STEP 3/5] Setting up environment...
if not exist ".env.local" (
    (
        echo NEXT_PUBLIC_PROJECT_ID=demo-project-id
        echo NEXT_PUBLIC_CONTRACT_ADDRESS=0x5FbDB2315678afecb367f032d93F642f64180aa3
        echo NEXT_PUBLIC_IPFS_GATEWAY=https://ipfs.io/ipfs/
    ) > .env.local
    echo [SUCCESS] Environment file created!
) else (
    echo [SUCCESS] Environment file exists!
)
echo.

REM ============================================================
REM STEP 4: Start Blockchain Server
REM ============================================================
echo [STEP 4/5] Starting blockchain server...
echo             Opening new window for blockchain...
start "Blockchain Server - DO NOT CLOSE" cmd /c "title Blockchain Server - DO NOT CLOSE THIS WINDOW && color 0A && echo Starting Hardhat Network... && npm run node"

echo             Waiting for blockchain to initialize...
timeout /t 15 /nobreak >nul
echo [SUCCESS] Blockchain server started!
echo.

REM ============================================================
REM STEP 5: Deploy Smart Contract
REM ============================================================
echo [STEP 5/5] Deploying smart contract...
echo             This may take 10-20 seconds...
timeout /t 5 /nobreak >nul
call npx hardhat run scripts/deploy-and-save.js --network localhost
if %ERRORLEVEL% NEQ 0 (
    echo [WARNING] Deployment might have issues, but continuing...
) else (
    echo [SUCCESS] Contract deployed!
)
echo.

REM ============================================================
REM LAUNCH WEB APPLICATION
REM ============================================================
echo ============================================================
echo    SETUP COMPLETE!
echo ============================================================
echo.
echo Your blockchain application is starting...
echo.
echo The web app will be available at:
echo.
echo     ►  http://localhost:3000  ◄
echo.
echo Opening browser in 3 seconds...
echo.
echo ============================================================
echo.
timeout /t 3 /nobreak >nul

start http://localhost:3000

echo Starting development server...
echo Press CTRL+C to stop the application.
echo.

npm run dev
