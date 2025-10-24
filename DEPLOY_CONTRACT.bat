@echo off
echo ==========================================
echo DEPLOYING SMART CONTRACT
echo ==========================================
echo.
echo Compiling contracts...
npm run compile

echo.
echo Deploying to local network...
npm run deploy

echo.
echo ==========================================
echo DEPLOYMENT COMPLETE!
echo ==========================================
echo.
echo IMPORTANT: Copy the contract address above
echo and update it in your .env.local file
echo.
pause
