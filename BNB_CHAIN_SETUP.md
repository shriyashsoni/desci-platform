# BNB Chain Setup Guide

This guide will help you deploy the DeSci Platform on BNB Smart Chain for the BNB Hackathon.

## Prerequisites

1. **MetaMask Wallet**
   - Install MetaMask browser extension
   - Create or import a wallet
   - Save your private key securely

2. **BNB Testnet Tokens**
   - Visit [BNB Testnet Faucet](https://testnet.bnbchain.org/faucet-smart)
   - Enter your wallet address
   - Receive test BNB tokens

3. **BscScan API Key**
   - Visit [BscScan](https://bscscan.com/apis)
   - Create a free account
   - Generate an API key for contract verification

4. **Pinata Account**
   - Visit [Pinata](https://pinata.cloud)
   - Sign up for a free account
   - Get your API keys from the dashboard

## Step 1: Configure Environment Variables

1. Copy the example environment file:
\`\`\`bash
cp .env.example .env
\`\`\`

2. Edit `.env` and add your credentials:
\`\`\`env
# Pinata IPFS
PINATA_API_KEY=your_actual_pinata_api_key
PINATA_SECRET_KEY=your_actual_pinata_secret_key
PINATA_JWT=your_actual_pinata_jwt_token

# BNB Chain Testnet
BSC_TESTNET_RPC_URL=https://data-seed-prebsc-1-s1.binance.org:8545/
NEXT_PUBLIC_CHAIN_ID=97
NEXT_PUBLIC_CHAIN_NAME=BNB Smart Chain Testnet

# Your Wallet Private Key (NEVER SHARE THIS!)
PRIVATE_KEY=your_wallet_private_key_without_0x_prefix

# BscScan API Key
BSCSCAN_API_KEY=your_bscscan_api_key
\`\`\`

**⚠️ SECURITY WARNING**: Never commit your `.env` file or share your private key!

## Step 2: Add BNB Chain to MetaMask

### Automatic Method (Recommended)
1. Visit the app at `http://localhost:3000`
2. Click "Connect Wallet"
3. The app will prompt you to add BNB Chain automatically

### Manual Method
1. Open MetaMask
2. Click the network dropdown
3. Click "Add Network"
4. Enter the following details:

**BNB Smart Chain Testnet:**
- Network Name: `BNB Smart Chain Testnet`
- RPC URL: `https://data-seed-prebsc-1-s1.binance.org:8545/`
- Chain ID: `97`
- Currency Symbol: `tBNB`
- Block Explorer: `https://testnet.bscscan.com`

**BNB Smart Chain Mainnet:**
- Network Name: `BNB Smart Chain`
- RPC URL: `https://bsc-dataseed.binance.org/`
- Chain ID: `56`
- Currency Symbol: `BNB`
- Block Explorer: `https://bscscan.com`

## Step 3: Install Dependencies

\`\`\`bash
npm install
\`\`\`

## Step 4: Compile Smart Contracts

\`\`\`bash
npm run compile
\`\`\`

This will compile all Solidity contracts and generate artifacts.

## Step 5: Deploy to BNB Testnet

\`\`\`bash
npm run deploy:bsc-testnet
\`\`\`

The deployment script will:
1. Deploy all 6 smart contracts
2. Save deployment addresses to `deployments/bscTestnet-deployment.json`
3. Display contract addresses to add to your environment variables

**Example output:**
\`\`\`
✅ Deployment completed successfully!

=== Contract Addresses ===
Research Token: 0x1234...
Governance Token: 0x5678...
Reputation Token: 0x9abc...
Research NFT: 0xdef0...
Funding Contract: 0x1111...
DeSci DAO: 0x2222...
\`\`\`

## Step 6: Update Environment Variables

Copy the contract addresses from the deployment output and add them to your `.env` file:

\`\`\`env
# Contract addresses (server-side only)
RESEARCH_TOKEN_ADDRESS=<your_research_token_address>
GOVERNANCE_TOKEN_ADDRESS=<your_governance_token_address>
REPUTATION_TOKEN_ADDRESS=<your_reputation_token_address>
RESEARCH_NFT_ADDRESS=<your_research_nft_address>
FUNDING_CONTRACT_ADDRESS=<your_funding_contract_address>
DESCI_DAO_ADDRESS=<your_desci_dao_address>
\`\`\`

**Important:** These addresses are kept server-side and served to the client via the `/api/config/contracts` API endpoint. This prevents deployment warnings while keeping the addresses publicly accessible (as they should be on the blockchain).

## Step 7: Verify Contracts on BscScan

\`\`\`bash
npm run verify:bsc-testnet
\`\`\`

This will verify all contracts on BscScan, making them publicly viewable and auditable.

## Step 8: Start the Application

\`\`\`bash
npm run dev
\`\`\`

Visit `http://localhost:3000` to see your DeSci platform running on BNB Chain!

## Step 9: Test the Platform

1. **Connect Wallet**
   - Click "Connect Wallet" in the navbar
   - Approve the connection in MetaMask
   - Ensure you're on BNB Testnet

2. **Submit Research**
   - Navigate to "Submit Research"
   - Fill in the research details
   - Upload a PDF file
   - Click "Submit Research"
   - Approve the transaction in MetaMask

3. **Create a DAO**
   - Navigate to "DAOs"
   - Click "Create DAO"
   - Fill in DAO details
   - Submit and approve transaction

4. **Vote on Proposals**
   - Navigate to a DAO
   - Create a proposal
   - Vote on existing proposals

5. **Fund Research**
   - Browse research papers
   - Click "Fund" on a paper
   - Enter contribution amount
   - Approve transaction

## Deploying to BNB Mainnet

**⚠️ WARNING**: Only deploy to mainnet when you're ready for production!

1. Get real BNB tokens
2. Update `.env` to use mainnet:
\`\`\`env
BSC_MAINNET_RPC_URL=https://bsc-dataseed.binance.org/
NEXT_PUBLIC_CHAIN_ID=56
NEXT_PUBLIC_CHAIN_NAME=BNB Smart Chain
\`\`\`

3. Deploy to mainnet:
\`\`\`bash
npm run deploy:bsc-mainnet
\`\`\`

4. Verify contracts:
\`\`\`bash
npm run verify:bsc-mainnet
\`\`\`

## Troubleshooting

### "Insufficient funds" error
- Ensure you have enough tBNB in your wallet
- Visit the faucet to get more test tokens

### "Wrong network" error
- Switch to BNB Testnet in MetaMask
- The app will prompt you to switch automatically

### Contract deployment fails
- Check your private key is correct
- Ensure you have enough BNB for gas
- Verify RPC URL is accessible

### IPFS upload fails
- Check Pinata API keys are correct
- Ensure file size is under 100MB
- Verify Pinata account is active

## Gas Optimization Tips

1. **Batch Operations**: Submit multiple transactions together
2. **Off-Peak Times**: Deploy during low network activity
3. **Gas Price**: Adjust gas price in hardhat.config.js
4. **Contract Size**: Optimize contract code to reduce deployment costs

## Security Best Practices

1. **Never share your private key**
2. **Use a separate wallet for testing**
3. **Audit contracts before mainnet deployment**
4. **Enable 2FA on all accounts**
5. **Keep dependencies updated**
6. **Test thoroughly on testnet first**

## Resources

- [BNB Chain Documentation](https://docs.bnbchain.org/)
- [BscScan Testnet](https://testnet.bscscan.com)
- [BscScan Mainnet](https://bscscan.com)
- [BNB Faucet](https://testnet.bnbchain.org/faucet-smart)
- [Hardhat Documentation](https://hardhat.org/docs)
- [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts)

## Support

For issues specific to BNB Chain deployment, please refer to:
- [BNB Chain Discord](https://discord.gg/bnbchain)
- [BNB Chain Forum](https://forum.bnbchain.org/)

## Hackathon Submission Checklist

- [ ] All contracts deployed to BNB Testnet
- [ ] Contracts verified on BscScan
- [ ] Frontend deployed to Vercel
- [ ] Demo video recorded
- [ ] README updated with deployment addresses
- [ ] GitHub repository is public
- [ ] All features working on testnet
- [ ] Documentation complete

Good luck with your BNB Hackathon submission! 🚀
