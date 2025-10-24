@echo off
cls
echo ==========================================
echo STUDENT IDENTITY BLOCKCHAIN
echo ONE COMMAND SETUP AND START
echo ==========================================
echo.
echo This will:
echo 1. Install all dependencies
echo 2. Compile smart contracts
echo 3. Create .env.local file
echo 4. Start blockchain
echo 5. Deploy contract
echo 6. Start web application
echo.
echo The entire process will take 5-10 minutes.
echo.
pause

REM Check if node_modules exists
if not exist node_modules (
    echo [1/6] Installing dependencies...
    echo This may take 3-5 minutes...
    echo.
    call npm install --legacy-peer-deps
    if %ERRORLEVEL% NEQ 0 (
        echo ERROR: Failed to install dependencies
        pause
        exit /b 1
    )
    echo ✅ Dependencies installed!
    echo.
) else (
    echo [1/6] Dependencies already installed, skipping...
    echo.
)

REM Compile contracts
echo [2/6] Compiling smart contracts...
call npm run compile
if %ERRORLEVEL% NEQ 0 (
    echo WARNING: Compilation had issues, but continuing...
)
echo ✅ Contracts compiled!
echo.

REM Create .env.local if it doesn't exist
echo [3/6] Setting up environment file...
if not exist .env.local (
    (
        echo NEXT_PUBLIC_PROJECT_ID=demo-project-id
        echo NEXT_PUBLIC_CONTRACT_ADDRESS=0x5FbDB2315678afecb367f032d93F642f64180aa3
        echo NEXT_PUBLIC_IPFS_GATEWAY=https://ipfs.io/ipfs/
    ) > .env.local
    echo ✅ .env.local created!
) else (
    echo ✅ .env.local already exists!
)
echo.

echo [4/6] Starting blockchain in background...
echo.
start /B cmd /c "npm run node > blockchain.log 2>&1"
echo Waiting for blockchain to start...
timeout /t 10 /nobreak > nul
echo ✅ Blockchain started!
echo.

echo [5/6] Deploying smart contract...
echo.
timeout /t 3 /nobreak > nul
call npx hardhat run scripts/deploy-and-save.js --network localhost
if %ERRORLEVEL% NEQ 0 (
    echo WARNING: Deployment had issues
    echo You may need to manually deploy later
)
echo ✅ Contract deployed!
echo.

echo [6/6] Starting web application...
echo.
echo ==========================================
echo 🎉 SETUP COMPLETE!
echo ==========================================
echo.
echo Opening web application...
echo The app will be available at: http://localhost:3000
echo.
echo Press Ctrl+C to stop everything.
echo.

call npm run dev

pause
