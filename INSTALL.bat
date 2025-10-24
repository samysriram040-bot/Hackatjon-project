@echo off
cls
echo ==========================================
echo STUDENT IDENTITY BLOCKCHAIN - INSTALLER
echo ==========================================
echo.
echo This will install all required dependencies...
echo Please wait, this may take 3-5 minutes.
echo.
echo Installing packages...
echo.

npm install --legacy-peer-deps

echo.
if %ERRORLEVEL% EQU 0 (
    echo ==========================================
    echo INSTALLATION SUCCESSFUL!
    echo ==========================================
    echo.
    echo All dependencies have been installed!
    echo All TypeScript errors should now be gone.
    echo.
    echo Next steps:
    echo 1. Create .env.local file with:
    echo    NEXT_PUBLIC_PROJECT_ID=demo-project-id
    echo    NEXT_PUBLIC_CONTRACT_ADDRESS=0x5FbDB2315678afecb367f032d93F642f64180aa3
    echo    NEXT_PUBLIC_IPFS_GATEWAY=https://ipfs.io/ipfs/
    echo.
    echo 2. Double-click START_BLOCKCHAIN.bat
    echo 3. Double-click DEPLOY_CONTRACT.bat
    echo 4. Double-click START_APP.bat
    echo.
) else (
    echo ==========================================
    echo INSTALLATION FAILED
    echo ==========================================
    echo.
    echo Please try running this command manually:
    echo npm install --legacy-peer-deps
    echo.
)
pause
