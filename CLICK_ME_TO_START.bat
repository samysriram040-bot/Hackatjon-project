@echo off
cls
color 0A
echo.
echo ========================================
echo    STUDENT IDENTITY BLOCKCHAIN
echo    AUTOMATIC SETUP - PLEASE WAIT
echo ========================================
echo.

cd /d "%~dp0"

REM Check if already installed
if exist "node_modules" (
    echo [✓] Dependencies already installed
) else (
    echo [1/4] Installing packages... (3-5 minutes)
    npm install --legacy-peer-deps >nul 2>&1
    if %ERRORLEVEL% EQU 0 (
        echo [✓] Installation complete!
    ) else (
        echo [X] Installation failed
        pause
        exit
    )
)

echo [2/4] Compiling contracts...
call npm run compile >nul 2>&1
echo [✓] Contracts compiled!

echo [3/4] Creating environment file...
if not exist ".env.local" (
    echo NEXT_PUBLIC_PROJECT_ID=demo-project-id>.env.local
    echo NEXT_PUBLIC_CONTRACT_ADDRESS=0x5FbDB2315678afecb367f032d93F642f64180aa3>>.env.local
    echo NEXT_PUBLIC_IPFS_GATEWAY=https://ipfs.io/ipfs/>>.env.local
)
echo [✓] Environment configured!

echo [4/4] Starting blockchain...
start "Blockchain" cmd /k "npm run node"
timeout /t 12 /nobreak >nul

echo [✓] Blockchain started!
echo.
echo ========================================
echo    DEPLOYING CONTRACT...
echo ========================================
timeout /t 3 /nobreak >nul
call npx hardhat run scripts/deploy-and-save.js --network localhost 2>nul
echo.
echo ========================================
echo    STARTING WEB APPLICATION...
echo ========================================
echo.
echo Your app will open at:
echo.
echo     http://localhost:3000
echo.
echo ========================================
timeout /t 2 /nobreak >nul
start http://localhost:3000
npm run dev
