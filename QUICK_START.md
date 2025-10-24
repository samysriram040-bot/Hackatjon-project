# Quick Start Guide - 5 Minutes to Running App

Follow these simple steps to get the application running locally in 5 minutes.

## Prerequisites Check

Ensure you have:
- ✅ Node.js installed (check: `node --version`)
- ✅ MetaMask browser extension installed

If not, install them first:
- Node.js: https://nodejs.org/ (Download LTS version)
- MetaMask: https://metamask.io/download/

## Step-by-Step Setup

### 1. Install Dependencies (2 minutes)

Open terminal in project folder and run:

```bash
npm install
```

Wait for installation to complete.

### 2. Setup Environment

Copy the example environment file:

```bash
# Windows PowerShell
copy .env.example .env.local

# Or manually create .env.local with:
```

Edit `.env.local`:
```env
NEXT_PUBLIC_PROJECT_ID=demo_project_id
NEXT_PUBLIC_CONTRACT_ADDRESS=0x5FbDB2315678afecb367f032d93F642f64180aa3
NEXT_PUBLIC_IPFS_GATEWAY=https://ipfs.io/ipfs/
```

### 3. Start Blockchain (30 seconds)

Open **Terminal 1**:
```bash
npm run node
```

✅ You'll see test accounts with ETH
✅ Keep this terminal open!

### 4. Deploy Smart Contract (30 seconds)

Open **Terminal 2**:
```bash
npm run compile
npm run deploy
```

✅ Copy the contract address shown
✅ Paste it in `.env.local` as `NEXT_PUBLIC_CONTRACT_ADDRESS`

### 5. Start Application (30 seconds)

In **Terminal 3**:
```bash
npm run dev
```

✅ Open browser: http://localhost:3000

### 6. Configure MetaMask (1 minute)

1. Open MetaMask extension
2. Click network dropdown → "Add Network"
3. Select "Add a network manually"
4. Enter:
   - **Network Name**: Localhost 8545
   - **RPC URL**: http://127.0.0.1:8545
   - **Chain ID**: 31337
   - **Currency**: ETH
5. Save

6. Import test account:
   - Click account icon → Import Account
   - Copy a private key from Terminal 1 (Hardhat node)
   - Paste and import
   - You now have 10,000 test ETH!

### 7. Test the Application

1. **Connect Wallet**: Click "Connect Wallet" button
2. **Register as Student**:
   - Name: John Doe
   - Email: john@university.edu
   - Institution: MIT
   - Student ID: STU001
   - Upload any file as document
   - Click "Register Student"
   - Approve MetaMask transaction

3. **View Your Profile**: Check the Student Info panel

4. **Add Yourself as Verifier** (Optional):
   - Open Terminal 4:
   ```bash
   npx hardhat run scripts/addVerifier.js --network localhost
   ```
   - Go to "Verifier Panel" tab
   - You can now verify students!

## That's It!

You're now running a complete blockchain application locally!

## Quick Reference

**Three Terminals You Need Open:**
1. `npm run node` - Blockchain
2. `npm run dev` - Web application  
3. (Optional) For commands

**Local URLs:**
- Frontend: http://localhost:3000
- Blockchain: http://127.0.0.1:8545

**Test Account:**
- Check Terminal 1 for private keys
- Each account has 10,000 ETH

## Next Steps

- Read [README.md](README.md) for detailed documentation
- Read [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for production deployment
- Explore the code in `components/` and `contracts/`

## Troubleshooting

**Problem: MetaMask won't connect**
- Solution: Make sure you're on "Localhost 8545" network

**Problem: Transaction fails**
- Solution: Reset MetaMask account (Settings → Advanced → Reset Account)

**Problem: Contract not found**
- Solution: Make sure contract address in `.env.local` matches deployed address

**Problem: Page shows errors**
- Solution: Restart dev server (`npm run dev`)

## Common Commands

```bash
# Start blockchain
npm run node

# Deploy contract
npm run deploy

# Start app
npm run dev

# Run tests
npm test

# Add verifier
npx hardhat run scripts/addVerifier.js --network localhost
```

---

**Need Help?** Check the full [README.md](README.md) or open an issue on GitHub.
