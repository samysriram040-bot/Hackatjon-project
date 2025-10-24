# Complete Deployment Guide

This guide will walk you through deploying the Student Identity Blockchain application from scratch.

## Table of Contents

1. [Local Development Setup](#local-development-setup)
2. [Deploying Smart Contracts](#deploying-smart-contracts)
3. [Deploying Frontend to Vercel](#deploying-frontend-to-vercel)
4. [GitHub Setup](#github-setup)
5. [Production Checklist](#production-checklist)

---

## Local Development Setup

### Step 1: Install Node.js and npm

1. Download Node.js from [nodejs.org](https://nodejs.org/) (v16 or later)
2. Verify installation:
```bash
node --version
npm --version
```

### Step 2: Clone and Install

```bash
# Navigate to your projects folder
cd "C:\Users\SATHISH E\OneDrive\Documents\New folder\CascadeProjects"

# Navigate to project
cd windsurf-project

# Install dependencies
npm install
```

### Step 3: Get WalletConnect Project ID

1. Go to [WalletConnect Cloud](https://cloud.walletconnect.com/)
2. Sign up or log in
3. Create a new project
4. Copy your Project ID
5. Add to `.env.local`:
```env
NEXT_PUBLIC_PROJECT_ID=your_project_id_here
```

### Step 4: Start Local Blockchain

```bash
# Terminal 1: Start Hardhat node
npm run node
```

Keep this terminal running. You'll see 20 test accounts with private keys.

### Step 5: Deploy Smart Contract Locally

```bash
# Terminal 2: Deploy contract
npm run compile
npm run deploy
```

Copy the contract address from the output and update `.env.local`:
```env
NEXT_PUBLIC_CONTRACT_ADDRESS=0x5FbDB2315678afecb367f032d93F642f64180aa3
```

### Step 6: Configure MetaMask

1. Open MetaMask extension
2. Click network dropdown → "Add Network" → "Add a network manually"
3. Enter details:
   - **Network Name**: Localhost 8545
   - **RPC URL**: http://127.0.0.1:8545
   - **Chain ID**: 31337
   - **Currency Symbol**: ETH

4. Import test account:
   - Click account icon → "Import Account"
   - Paste private key from Hardhat node output
   - You'll have 10,000 test ETH

### Step 7: Start Development Server

```bash
# Terminal 3: Start Next.js
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

### Step 8: Add Yourself as Verifier

```bash
npx hardhat run scripts/addVerifier.js --network localhost
```

---

## Deploying Smart Contracts

### Option 1: Deploy to Sepolia Testnet (Recommended for Testing)

#### Step 1: Get Sepolia ETH

Visit these faucets to get free test ETH:
- [Alchemy Sepolia Faucet](https://sepoliafaucet.com/)
- [Infura Sepolia Faucet](https://www.infura.io/faucet/sepolia)

#### Step 2: Get Alchemy API Key

1. Go to [Alchemy](https://www.alchemy.com/)
2. Sign up and create a new app
3. Select "Sepolia" network
4. Copy your API key
5. Your RPC URL will be: `https://eth-sepolia.g.alchemy.com/v2/YOUR_API_KEY`

#### Step 3: Export MetaMask Private Key

1. Open MetaMask
2. Click three dots → Account Details → Export Private Key
3. Enter password and copy private key

**WARNING**: Never share your private key or commit it to Git!

#### Step 4: Get Etherscan API Key

1. Go to [Etherscan](https://etherscan.io/)
2. Sign up and go to API Keys
3. Create new API key
4. Copy the key

#### Step 5: Update Environment Variables

Create `.env` file in project root:

```env
PRIVATE_KEY=your_private_key_without_0x
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_API_KEY
ETHERSCAN_API_KEY=your_etherscan_api_key
```

#### Step 6: Deploy to Sepolia

```bash
npm run deploy:sepolia
```

After deployment:
1. Copy the contract address
2. Update `.env.local`:
```env
NEXT_PUBLIC_CONTRACT_ADDRESS=0xYourContractAddress
```
3. Contract will be verified on Etherscan automatically

#### Step 7: Update MetaMask Network

Switch MetaMask to Sepolia Test Network to interact with your deployed contract.

---

## Deploying Frontend to Vercel

### Option 1: Deploy via GitHub (Recommended)

#### Step 1: Create GitHub Repository

1. Go to [GitHub](https://github.com)
2. Click "New Repository"
3. Name it `student-identity-blockchain`
4. Don't initialize with README (we have one)
5. Click "Create Repository"

#### Step 2: Push Code to GitHub

```bash
# Initialize git (if not already)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Student Identity Blockchain"

# Add remote (replace with your URL)
git remote add origin https://github.com/yourusername/student-identity-blockchain.git

# Push
git branch -M main
git push -u origin main
```

#### Step 3: Deploy on Vercel

1. Go to [Vercel](https://vercel.com)
2. Sign up with GitHub
3. Click "New Project"
4. Import your repository
5. Configure:
   - **Framework Preset**: Next.js
   - **Root Directory**: ./
   - **Build Command**: `npm run build`
   - **Output Directory**: .next

6. Add Environment Variables:
```
NEXT_PUBLIC_PROJECT_ID=your_walletconnect_project_id
NEXT_PUBLIC_CONTRACT_ADDRESS=0xYourContractAddress
NEXT_PUBLIC_IPFS_GATEWAY=https://ipfs.io/ipfs/
```

7. Click "Deploy"

8. Your app will be live at: `https://your-project.vercel.app`

### Option 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login to Vercel
vercel login

# Deploy (follow prompts)
vercel

# Deploy to production
vercel --prod
```

---

## GitHub Setup

### Complete GitHub Workflow

#### 1. Create .gitignore (Already created)

Ensure sensitive files are not committed:
```
node_modules/
.env
.env.local
```

#### 2. Create Repository

```bash
# If you haven't already
git init
git add .
git commit -m "Initial commit"
```

#### 3. Push to GitHub

```bash
# Create repo on GitHub first, then:
git remote add origin https://github.com/yourusername/student-identity-blockchain.git
git branch -M main
git push -u origin main
```

#### 4. Enable GitHub Actions (Optional)

Create `.github/workflows/test.yml`:

```yaml
name: Test Smart Contracts

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run compile
      - run: npm test
```

---

## Production Checklist

### Before Going Live

- [ ] Smart contract audited (recommended for production)
- [ ] All environment variables configured
- [ ] Contract deployed and verified on Etherscan
- [ ] Frontend tested on staging environment
- [ ] MetaMask tested on production network
- [ ] IPFS integration configured (Pinata/Infura)
- [ ] Error monitoring setup (Sentry, etc.)
- [ ] Analytics configured (Google Analytics, etc.)
- [ ] Domain name configured (optional)
- [ ] SSL certificate active (Vercel provides automatically)
- [ ] Terms of Service and Privacy Policy added
- [ ] Contact/Support information updated

### Security Checklist

- [ ] Private keys stored securely (never in code)
- [ ] Environment variables not committed to Git
- [ ] Smart contract access controls tested
- [ ] Rate limiting on API routes
- [ ] Input validation on all forms
- [ ] CORS configured properly
- [ ] Dependencies updated to latest secure versions

### Performance Checklist

- [ ] Images optimized
- [ ] Code splitting implemented
- [ ] Lazy loading for components
- [ ] Caching strategy defined
- [ ] CDN configured for static assets
- [ ] Database queries optimized (if applicable)

---

## Updating the Application

### Update Smart Contract

```bash
# 1. Modify contract in contracts/StudentIdentity.sol
# 2. Compile
npm run compile

# 3. Deploy new version
npm run deploy:sepolia

# 4. Update contract address in .env.local and Vercel

# 5. Update ABI in utils/contract.ts if interface changed
```

### Update Frontend

```bash
# 1. Make changes to code
# 2. Test locally
npm run dev

# 3. Commit changes
git add .
git commit -m "Description of changes"

# 4. Push to GitHub
git push

# 5. Vercel will auto-deploy from GitHub
```

---

## Troubleshooting Deployment

### Vercel Build Fails

Check build logs in Vercel dashboard. Common issues:
- Missing environment variables
- TypeScript errors
- Dependency issues

Solution:
```bash
# Test build locally
npm run build

# Fix any errors, then push again
```

### Smart Contract Not Working

1. Verify contract address is correct in `.env.local`
2. Check you're on the correct network in MetaMask
3. Verify contract is deployed on Etherscan
4. Check ABI matches deployed contract

### MetaMask Connection Issues

1. Clear browser cache
2. Reset MetaMask account (Settings → Advanced → Reset Account)
3. Ensure you're on correct network
4. Check console for errors

---

## Cost Estimates

### Testnet (FREE)
- Sepolia deployment: Free (test ETH from faucets)
- Vercel hosting: Free tier available
- IPFS (demo): Free

### Mainnet (Production)
- Contract deployment: ~$50-200 (varies with gas prices)
- Vercel Pro: $20/month (optional, free tier available)
- IPFS (Pinata): $20/month for 1GB
- Domain: ~$12/year (optional)

---

## Support Resources

- **Hardhat Docs**: https://hardhat.org/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Vercel Docs**: https://vercel.com/docs
- **Etherscan**: https://sepolia.etherscan.io/
- **OpenZeppelin**: https://docs.openzeppelin.com/

---

## Quick Commands Reference

```bash
# Development
npm run dev                    # Start dev server
npm run node                   # Start local blockchain
npm run compile                # Compile contracts
npm run deploy                 # Deploy locally
npm test                       # Run tests

# Deployment
npm run deploy:sepolia         # Deploy to Sepolia
npm run build                  # Build for production
vercel                         # Deploy to Vercel

# Git
git status                     # Check status
git add .                      # Stage all changes
git commit -m "message"        # Commit changes
git push                       # Push to GitHub
```

---

**Congratulations!** Your blockchain-based student identity system is now deployed and ready to use!
