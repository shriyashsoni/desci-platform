# DeSci Platform Deployment Guide

## Prerequisites

1. Node.js v18+ installed
2. MetaMask or another Web3 wallet
3. ETH for gas fees (testnet or mainnet)
4. Pinata account for IPFS (get API keys from https://pinata.cloud)
5. Alchemy or Infura account for RPC endpoints
6. Binance Smart Chain (BSC) account for BSC RPC endpoints

## Environment Setup

1. Copy `.env.example` to `.env`:
\`\`\`bash
cp .env.example .env
\`\`\`

2. Fill in the required environment variables:
\`\`\`env
# Blockchain
PRIVATE_KEY=your_wallet_private_key
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/your-api-key
MAINNET_RPC_URL=https://eth-mainnet.g.alchemy.com/v2/your-api-key
ETHERSCAN_API_KEY=your_etherscan_api_key
BSC_TESTNET_RPC_URL=https://data-seed-prebsc-1-s1.binance.org:8545
BSC_MAINNET_RPC_URL=https://bsc-dataseed.binance.org/
BSCSCAN_API_KEY=your_bscscan_api_key

# IPFS (Pinata)
PINATA_API_KEY=your_pinata_api_key
PINATA_SECRET_KEY=your_pinata_secret_key
PINATA_JWT=your_pinata_jwt_token

# Frontend
NEXT_PUBLIC_CHAIN_ID=11155111
NEXT_PUBLIC_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/your-api-key
NEXT_PUBLIC_CHAIN_NAME="Sepolia Testnet"
\`\`\`

## Smart Contract Deployment

### 1. Compile Contracts
\`\`\`bash
npx hardhat compile
\`\`\`

### 2. Deploy to Testnet (Sepolia)
\`\`\`bash
npx hardhat run scripts/deploy-contracts.js --network sepolia
\`\`\`

### 3. Deploy to Mainnet
\`\`\`bash
npx hardhat run scripts/deploy-contracts.js --network mainnet
\`\`\`

### 4. Deploy to Binance Smart Chain Testnet
\`\`\`bash
npx hardhat run scripts/deploy-contracts.js --network bsc-testnet
\`\`\`

### 5. Deploy to Binance Smart Chain Mainnet
\`\`\`bash
npx hardhat run scripts/deploy-contracts.js --network bsc-mainnet
\`\`\`

### 6. Verify Contracts on Etherscan
\`\`\`bash
npx hardhat run scripts/verify-contracts.js --network sepolia
\`\`\`

### 7. Verify Contracts on BscScan
\`\`\`bash
npx hardhat run scripts/verify-contracts.js --network bsc-testnet
\`\`\`

## Frontend Deployment

### 1. Update Contract Addresses

After deploying contracts, update the contract addresses in `lib/web3.ts`:

\`\`\`typescript
export const CONTRACT_ADDRESSES = {
  ResearchToken: "0x...",
  GovernanceToken: "0x...",
  ReputationToken: "0x...",
  ResearchNFT: "0x...",
  FundingContract: "0x...",
  DeSciDAO: "0x...",
}
\`\`\`

### 2. Build the Application
\`\`\`bash
npm run build
\`\`\`

### 3. Deploy to Vercel

#### Option A: Using Vercel CLI
\`\`\`bash
npm i -g vercel
vercel --prod
\`\`\`

#### Option B: Using GitHub Integration
1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically on push

### 4. Configure Environment Variables in Vercel

Add the following environment variables in your Vercel project settings:

**Server-side only (secure):**
- `PINATA_API_KEY`
- `PINATA_SECRET_KEY`
- `PINATA_JWT`
- `PRIVATE_KEY` (only needed for deployment scripts)
- `BSCSCAN_API_KEY`

**Contract addresses (server-side, fetched via API):**
- `RESEARCH_TOKEN_ADDRESS`
- `GOVERNANCE_TOKEN_ADDRESS`
- `REPUTATION_TOKEN_ADDRESS`
- `RESEARCH_NFT_ADDRESS`
- `FUNDING_CONTRACT_ADDRESS`
- `DESCI_DAO_ADDRESS`

**Chain configuration:**
- `CHAIN_ID` (e.g., 97 for testnet, 56 for mainnet)
- `CHAIN_NAME` (e.g., "BNB Smart Chain Testnet")
- `BSC_TESTNET_RPC_URL` or `BSC_MAINNET_RPC_URL`

**Note:** Contract addresses are served to the client via the `/api/config/contracts` endpoint, preventing deployment warnings about sensitive environment variables.

## Testing

### Run Local Tests
\`\`\`bash
npx hardhat test
\`\`\`

### Run Frontend Locally
\`\`\`bash
npm run dev
\`\`\`

### Test with Local Blockchain
\`\`\`bash
# Terminal 1: Start local node
npx hardhat node

# Terminal 2: Deploy to local network
npx hardhat run scripts/deploy-contracts.js --network localhost

# Terminal 3: Start frontend
npm run dev
\`\`\`

### Test with Binance Smart Chain Local Node
\`\`\`bash
# Terminal 1: Start local node
npx hardhat node --network bsc-testnet

# Terminal 2: Deploy to local network
npx hardhat run scripts/deploy-contracts.js --network localhost

# Terminal 3: Start frontend
npm run dev
\`\`\`

## Post-Deployment Checklist

- [ ] Smart contracts deployed and verified
- [ ] Contract addresses updated in frontend
- [ ] Environment variables configured
- [ ] IPFS integration tested
- [ ] Wallet connection working
- [ ] Research submission tested
- [ ] DAO voting tested
- [ ] Funding campaigns tested
- [ ] AI recommendations working
- [ ] BSC contracts deployed and verified

## Troubleshooting

### Contract Deployment Fails
- Check you have enough ETH for gas
- Verify RPC URL is correct
- Ensure private key is valid

### IPFS Upload Fails
- Verify Pinata API keys are correct
- Check file size limits
- Ensure JWT token is valid

### Wallet Connection Issues
- Make sure MetaMask is installed
- Check network is correct (Sepolia/Mainnet/BSC Testnet/BSC Mainnet)
- Clear browser cache and try again

## Monitoring

- Monitor contract events on Etherscan and BscScan
- Check IPFS pins on Pinata dashboard
- Monitor application logs in Vercel dashboard

## Security Notes

- Never commit `.env` file
- Keep private keys secure
- Use hardware wallet for mainnet deployments
- Audit smart contracts before mainnet deployment
- Implement rate limiting on API routes
- Add proper access controls
