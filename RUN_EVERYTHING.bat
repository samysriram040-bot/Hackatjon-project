@echo off
cls
echo ==========================================
echo COMPLETE AUTOMATED SETUP
echo ==========================================
echo.
echo This will:
echo 1. Install all dependencies
echo 2. Create .env.local file
echo 3. Compile smart contracts
echo 4. Instructions for next steps
echo.
pause

REM Step 1: Install dependencies
echo.
echo [1/3] Installing dependencies...
echo.
call npm install --legacy-peer-deps
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)

REM Step 2: Create .env.local if it doesn't exist
echo.
echo [2/3] Creating .env.local file...
echo.
if not exist .env.local (
    (
        echo NEXT_PUBLIC_PROJECT_ID=demo-project-id
        echo NEXT_PUBLIC_CONTRACT_ADDRESS=0x5FbDB2315678afecb367f032d93F642f64180aa3
        echo NEXT_PUBLIC_IPFS_GATEWAY=https://ipfs.io/ipfs/
    ) > .env.local
    echo .env.local file created successfully!
) else (
    echo .env.local file already exists, skipping...
)

REM Step 3: Compile contracts
echo.
echo [3/3] Compiling smart contracts...
echo.
call npm run compile
if %ERRORLEVEL% NEQ 0 (
    echo WARNING: Failed to compile contracts
    echo You may need to run 'npm run compile' manually
)

echo.
echo ==========================================
echo SETUP COMPLETE!
echo ==========================================
echo.
echo Your project is ready! All TypeScript errors should be gone.
echo.
echo TO START THE APPLICATION:
echo.
echo 1. Open a NEW terminal and run:
echo    npm run node
echo    (Keep this window open - it's your blockchain)
echo.
echo 2. Open ANOTHER NEW terminal and run:
echo    npm run deploy
echo    (Copy the contract address and update .env.local)
echo.
echo 3. Open ANOTHER NEW terminal and run:
echo    npm run dev
echo.
echo 4. Open browser: http://localhost:3000
echo.
echo OR simply use the individual .bat files:
echo    - START_BLOCKCHAIN.bat
echo    - DEPLOY_CONTRACT.bat
echo    - START_APP.bat
echo.
pause
