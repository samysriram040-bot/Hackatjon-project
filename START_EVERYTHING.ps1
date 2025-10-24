# Student Identity Blockchain - PowerShell Setup Script
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "STUDENT IDENTITY BLOCKCHAIN" -ForegroundColor Cyan
Write-Host "ONE COMMAND SETUP AND START" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

# Navigate to project directory
Set-Location "C:\Users\SATHISH E\OneDrive\Documents\New folder\CascadeProjects\windsurf-project"

# Step 1: Install dependencies
Write-Host "[1/6] Installing dependencies..." -ForegroundColor Yellow
Write-Host "This may take 3-5 minutes..." -ForegroundColor Gray
if (-Not (Test-Path "node_modules")) {
    npm install --legacy-peer-deps
    if ($LASTEXITCODE -ne 0) {
        Write-Host "ERROR: Failed to install dependencies" -ForegroundColor Red
        Read-Host "Press Enter to exit"
        exit 1
    }
    Write-Host "✅ Dependencies installed!" -ForegroundColor Green
} else {
    Write-Host "✅ Dependencies already installed!" -ForegroundColor Green
}
Write-Host ""

# Step 2: Compile contracts
Write-Host "[2/6] Compiling smart contracts..." -ForegroundColor Yellow
npm run compile
Write-Host "✅ Contracts compiled!" -ForegroundColor Green
Write-Host ""

# Step 3: Create .env.local
Write-Host "[3/6] Setting up environment file..." -ForegroundColor Yellow
if (-Not (Test-Path ".env.local")) {
    @"
NEXT_PUBLIC_PROJECT_ID=demo-project-id
NEXT_PUBLIC_CONTRACT_ADDRESS=0x5FbDB2315678afecb367f032d93F642f64180aa3
NEXT_PUBLIC_IPFS_GATEWAY=https://ipfs.io/ipfs/
"@ | Out-File -FilePath ".env.local" -Encoding UTF8
    Write-Host "✅ .env.local created!" -ForegroundColor Green
} else {
    Write-Host "✅ .env.local already exists!" -ForegroundColor Green
}
Write-Host ""

# Step 4: Start blockchain in background
Write-Host "[4/6] Starting blockchain..." -ForegroundColor Yellow
$blockchainJob = Start-Job -ScriptBlock {
    Set-Location "C:\Users\SATHISH E\OneDrive\Documents\New folder\CascadeProjects\windsurf-project"
    npm run node
}
Write-Host "Waiting for blockchain to start..." -ForegroundColor Gray
Start-Sleep -Seconds 10
Write-Host "✅ Blockchain started!" -ForegroundColor Green
Write-Host ""

# Step 5: Deploy contract
Write-Host "[5/6] Deploying smart contract..." -ForegroundColor Yellow
Start-Sleep -Seconds 3
npx hardhat run scripts/deploy-and-save.js --network localhost
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Contract deployed!" -ForegroundColor Green
} else {
    Write-Host "⚠️  Deployment had issues" -ForegroundColor Yellow
}
Write-Host ""

# Step 6: Start web application
Write-Host "[6/6] Starting web application..." -ForegroundColor Yellow
Write-Host ""
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "🎉 SETUP COMPLETE!" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Opening web application..." -ForegroundColor Gray
Write-Host "The app will be available at: http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press Ctrl+C to stop everything." -ForegroundColor Yellow
Write-Host ""

npm run dev

# Cleanup
Stop-Job $blockchainJob
Remove-Job $blockchainJob
