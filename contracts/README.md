# DeSci Platform Smart Contracts

## Overview

This directory contains all Solidity smart contracts for the AI-Powered Decentralized Science (DeSci) platform on BNB Chain.

## Contracts

### 1. ResearchToken.sol
- **Type**: ERC-20 Utility Token
- **Symbol**: RSC
- **Purpose**: Platform currency for incentives, funding, and rewards
- **Supply**: 1 billion tokens
- **Features**: Mintable, burnable

### 2. ReputationToken.sol
- **Type**: ERC-20 Soulbound Token (Non-transferable)
- **Symbol**: REP
- **Purpose**: Track researcher reputation and contributions
- **Features**: Non-transferable, role-based minting

### 3. ResearchNFT.sol
- **Type**: ERC-721 NFT with Royalties
- **Symbol**: RPAPER
- **Purpose**: Tokenize research papers and datasets
- **Features**: 
  - IPFS metadata storage
  - Multi-author support
  - ERC-2981 royalty standard
  - On-chain metadata (title, authors, category)

### 4. FundingContract.sol
- **Purpose**: Decentralized crowdfunding for research projects
- **Features**:
  - Milestone-based fund release
  - Curator and funder approval system
  - Automatic refunds for failed projects
  - BNB and token support

### 5. GovernanceToken.sol
- **Type**: ERC-20 with Voting (ERC-20Votes)
- **Symbol**: DSCI
- **Purpose**: DAO governance voting power
- **Supply**: 100 million tokens

### 6. DeSciDAO.sol
- **Type**: OpenZeppelin Governor
- **Purpose**: Decentralized governance for platform decisions
- **Features**:
  - Proposal creation and voting
  - 4% quorum requirement
  - 1 week voting period
  - 100 token proposal threshold

## Deployment

### Prerequisites
\`\`\`bash
npm install
\`\`\`

### Compile Contracts
\`\`\`bash
npx hardhat compile
\`\`\`

### Run Tests
\`\`\`bash
npx hardhat test
\`\`\`

### Deploy to BNB Testnet
\`\`\`bash
# Set up .env file with PRIVATE_KEY
npx hardhat run scripts/deploy.js --network bnbTestnet
\`\`\`

### Deploy to BNB Mainnet
\`\`\`bash
npx hardhat run scripts/deploy.js --network bnbMainnet
\`\`\`

## Security Considerations

- All contracts use OpenZeppelin audited libraries
- ReentrancyGuard on funding operations
- AccessControl for role-based permissions
- Non-transferable reputation tokens prevent gaming
- Milestone approval system prevents fund misuse

## Testing

Run the test suite:
\`\`\`bash
npx hardhat test
\`\`\`

## Verification

After deployment, verify contracts on BscScan:
\`\`\`bash
npx hardhat verify --network bnbTestnet <CONTRACT_ADDRESS>
\`\`\`

## Gas Optimization

- Contracts use Solidity 0.8.20+ (built-in overflow checks)
- Optimizer enabled (200 runs)
- Efficient storage patterns
- Minimal on-chain data storage

## License

MIT
