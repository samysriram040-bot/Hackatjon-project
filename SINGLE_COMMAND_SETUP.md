# 🚀 Single Command Setup

## The Absolute Easiest Way to Run Everything

### Option 1: Double-Click (EASIEST!)

1. **Navigate to project folder in File Explorer**
2. **Double-click:** `ONE_COMMAND_START.bat`
3. **Wait 5-10 minutes** - It does everything automatically!
4. **Open browser:** http://localhost:3000

That's it! Everything is done for you.

---

### Option 2: Command Line (One Command)

Open Command Prompt and run:

```cmd
cd "C:\Users\SATHISH E\OneDrive\Documents\New folder\CascadeProjects\windsurf-project" && npm run setup && npm run start:all
```

This will:
- ✅ Install all dependencies
- ✅ Compile contracts
- ✅ Start blockchain
- ✅ Start web app
- ✅ Fix all errors

---

## What ONE_COMMAND_START.bat Does

The batch file automatically:

1. **Installs dependencies** (npm install --legacy-peer-deps)
   - Downloads all required packages
   - Fixes all TypeScript errors

2. **Compiles smart contracts** (npm run compile)
   - Compiles Solidity code
   - Generates TypeScript types

3. **Creates .env.local**
   - Sets up environment variables
   - Configures project ID and gateway

4. **Starts blockchain** (npm run node)
   - Launches local Hardhat network
   - Creates test accounts

5. **Deploys contract** (runs deploy-and-save.js)
   - Deploys StudentIdentity contract
   - Updates .env.local with address
   - Saves deployment info

6. **Starts web app** (npm run dev)
   - Launches Next.js dev server
   - Opens at http://localhost:3000

---

## After It Runs

You'll have:
- ✅ All packages installed
- ✅ All TypeScript errors gone
- ✅ Blockchain running
- ✅ Contract deployed
- ✅ Web app running at http://localhost:3000
- ✅ Ready to use!

---

## Setup MetaMask

While the app is starting, set up MetaMask:

1. **Install MetaMask** browser extension
2. **Add Network:**
   - Network Name: `Localhost 8545`
   - RPC URL: `http://127.0.0.1:8545`
   - Chain ID: `31337`
   - Currency: `ETH`

3. **Import Test Account:**
   - Open `blockchain.log` file in project folder
   - Copy a private key (starts with 0xac09...)
   - In MetaMask: Import Account → Paste private key

---

## Troubleshooting

### If batch file fails:

**Run these commands manually:**

```cmd
cd "C:\Users\SATHISH E\OneDrive\Documents\New folder\CascadeProjects\windsurf-project"
npm install --legacy-peer-deps
npm run compile
```

Then create `.env.local` manually:
```
NEXT_PUBLIC_PROJECT_ID=demo-project-id
NEXT_PUBLIC_CONTRACT_ADDRESS=0x5FbDB2315678afecb367f032d93F642f64180aa3
NEXT_PUBLIC_IPFS_GATEWAY=https://ipfs.io/ipfs/
```

Then:
```cmd
npm run node
```

In a new Command Prompt:
```cmd
cd "C:\Users\SATHISH E\OneDrive\Documents\New folder\CascadeProjects\windsurf-project"
npx hardhat run scripts/deploy-and-save.js --network localhost
npm run dev
```

---

## Alternative: Use Separate Commands

If you prefer control:

**Terminal 1:**
```cmd
npm run node
```

**Terminal 2:**
```cmd
npm run compile
npx hardhat run scripts/deploy-and-save.js --network localhost
```

**Terminal 3:**
```cmd
npm run dev
```

---

## Files Created

After running, you'll have:
- `node_modules/` - All dependencies
- `.env.local` - Environment configuration
- `deployments/localhost.json` - Deployment info
- `blockchain.log` - Blockchain output
- `artifacts/` - Compiled contracts
- `cache/` - Hardhat cache

---

## Next Steps

Once everything is running:

1. **Open http://localhost:3000**
2. **Connect MetaMask**
3. **Register as a student**
4. **Test the application**

---

## Quick Commands Reference

```cmd
# Setup everything (first time)
npm run setup

# Start blockchain and app together
npm run start:all

# Or use the ONE COMMAND batch file
ONE_COMMAND_START.bat
```

---

## Time Required

- **First time (with installation):** 5-10 minutes
- **Subsequent times:** 30 seconds

---

**Just double-click `ONE_COMMAND_START.bat` and wait!** 🚀
