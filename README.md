<div align="center">

# 🔬 DeSci Platform

### AI-Powered Decentralized Science Platform on BNB Chain

[![Built on BNB Chain](https://img.shields.io/badge/Built%20on-BNB%20Chain-F0B90B?style=for-the-badge&logo=binance&logoColor=white)](https://www.bnbchain.org/)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![Solidity](https://img.shields.io/badge/Solidity-0.8.20-363636?style=for-the-badge&logo=solidity&logoColor=white)](https://soliditylang.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

**Revolutionizing scientific research through blockchain technology, decentralized funding, and AI-powered collaboration**

[🚀 Live Demo](#) • [📖 Documentation](./docs) • [🐛 Report Bug](https://github.com/yourusername/desci-platform/issues) • [✨ Request Feature](https://github.com/yourusername/desci-platform/issues)

</div>

---

## 🌟 Features

<table>
<tr>
<td width="50%">

### 📄 Research NFTs
Publish research papers as NFTs with immutable proof of authorship and automatic royalty distribution

</td>
<td width="50%">

### 💰 Decentralized Funding
Transparent milestone-based crowdfunding for research projects with escrow protection

</td>
</tr>
<tr>
<td width="50%">

### 🏛️ DAO Governance
Community-driven decision making with proposal creation, voting, and on-chain execution

</td>
<td width="50%">

### 🪙 Token Economy
Multi-token system with utility tokens, governance tokens, and soulbound reputation

</td>
</tr>
<tr>
<td width="50%">

### 🗄️ IPFS Integration
Decentralized storage for research papers, metadata, and supplementary materials

</td>
<td width="50%">

### 🤖 AI Recommendations
Smart matching for research papers, collaborators, and DAOs using advanced algorithms

</td>
</tr>
</table>

---

## 🏗️ Tech Stack

<div align="center">

### Frontend
![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38B2AC?style=flat-square&logo=tailwind-css)
![ethers.js](https://img.shields.io/badge/ethers.js-v6-2535A0?style=flat-square)

### Blockchain
![BNB Chain](https://img.shields.io/badge/BNB%20Chain-BSC-F0B90B?style=flat-square&logo=binance)
![Solidity](https://img.shields.io/badge/Solidity-0.8.20-363636?style=flat-square&logo=solidity)
![Hardhat](https://img.shields.io/badge/Hardhat-2.19-FFF100?style=flat-square)
![OpenZeppelin](https://img.shields.io/badge/OpenZeppelin-5.0-4E5EE4?style=flat-square)

### Storage & AI
![IPFS](https://img.shields.io/badge/IPFS-Pinata-65C2CB?style=flat-square&logo=ipfs)
![AI](https://img.shields.io/badge/AI-Recommendations-FF6F00?style=flat-square)

</div>

---

## 🚀 Quick Start

### 📋 Prerequisites

- 🟢 Node.js 18+ installed
- 🦊 MetaMask wallet configured
- 💎 BNB testnet tokens ([Get from faucet](https://testnet.bnbchain.org/faucet-smart))
- 📌 Pinata account for IPFS ([Sign up](https://pinata.cloud))

### ⚡ Installation

\`\`\`bash
# 1️⃣ Clone the repository
git clone https://github.com/yourusername/desci-platform.git
cd desci-platform

# 2️⃣ Install dependencies
npm install

# 3️⃣ Configure environment variables
cp .env.example .env
# Edit .env with your credentials

# 4️⃣ Compile smart contracts
npm run compile

# 5️⃣ Deploy to BNB Testnet
npm run deploy:bsc-testnet

# 6️⃣ Update .env with deployed contract addresses

# 7️⃣ Start development server
npm run dev
\`\`\`

🎉 **Visit** `http://localhost:3000` **to see your DeSci platform!**

---

## 📁 Project Structure

\`\`\`
desci-platform/
├── 📱 app/                    # Next.js app directory
│   ├── 🔌 api/               # API routes (IPFS, research, DAO, AI)
│   ├── 📊 dashboard/         # User dashboard
│   ├── 📄 research/          # Research submission & browsing
│   ├── 🏛️ dao/               # DAO governance
│   ├── 💰 funding/           # Funding marketplace
│   ├── 📖 about/             # About page
│   └── 📜 whitepaper/        # Whitepaper
├── 🧩 components/            # React components
│   ├── 🎨 ui/               # shadcn/ui components
│   ├── 🧭 navbar.tsx        # Navigation with wallet
│   ├── 🦶 footer.tsx        # Footer component
│   └── 👛 wallet-button.tsx # Wallet connection
├── 📜 contracts/             # Solidity smart contracts
│   ├── 🪙 ResearchToken.sol      # ERC20 utility token
│   ├── 🗳️ GovernanceToken.sol    # ERC20 voting token
│   ├── ⭐ ReputationToken.sol    # Soulbound reputation
│   ├── 🖼️ ResearchNFT.sol        # ERC721 research papers
│   ├── 💵 FundingContract.sol    # Crowdfunding
│   └── 🏛️ DeSciDAO.sol           # DAO governance
├── 🛠️ lib/                   # Utility libraries
│   ├── 🌐 web3.ts           # Web3 & BNB Chain utilities
│   ├── 📦 ipfs.ts           # IPFS integration
│   └── 🤖 ai-recommendations.ts # AI matching engine
├── 🪝 hooks/                 # Custom React hooks
├── 🚀 scripts/               # Deployment & utility scripts
├── 🧪 test/                  # Contract test suite
└── ⚙️ hardhat.config.js      # Hardhat with BNB Chain config
\`\`\`

---

## 🔗 Smart Contracts

<details>
<summary><b>📜 ResearchToken (ERC20)</b></summary>

Platform utility token for transactions, rewards, and ecosystem incentives.

**Features:**
- ✅ Mintable by authorized addresses
- ✅ Burnable for deflationary mechanics
- ✅ Transfer restrictions for compliance
- ✅ Integration with funding and rewards

</details>

<details>
<summary><b>🗳️ GovernanceToken (ERC20Votes)</b></summary>

Voting token for DAO governance with delegation and checkpointing.

**Features:**
- ✅ Vote delegation
- ✅ Historical vote tracking
- ✅ Snapshot functionality
- ✅ Staking integration

</details>

<details>
<summary><b>⭐ ReputationToken (ERC20)</b></summary>

Non-transferable soulbound reputation points earned through contributions.

**Features:**
- ✅ Non-transferable (soulbound)
- ✅ Earned through peer review
- ✅ Decays over time
- ✅ Influences voting power

</details>

<details>
<summary><b>🖼️ ResearchNFT (ERC721)</b></summary>

NFTs representing published research with royalties and multi-author support.

**Features:**
- ✅ ERC2981 royalty standard
- ✅ Multi-author attribution
- ✅ IPFS metadata storage
- ✅ On-chain verification

</details>

<details>
<summary><b>💵 FundingContract</b></summary>

Milestone-based crowdfunding with escrow and automatic refunds.

**Features:**
- ✅ Milestone-based releases
- ✅ Curator approval system
- ✅ Automatic refunds
- ✅ Multi-token support

</details>

<details>
<summary><b>🏛️ DeSciDAO (Governor)</b></summary>

Full DAO governance with proposals, voting, and on-chain execution.

**Features:**
- ✅ Proposal creation
- ✅ Voting mechanisms
- ✅ Timelock execution
- ✅ Quorum requirements

</details>

---

## 🌐 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| 📤 `/api/ipfs/upload` | POST | Upload files to IPFS |
| 📋 `/api/ipfs/metadata` | POST | Upload metadata to IPFS |
| 📄 `/api/research` | GET | List all research papers |
| ➕ `/api/research` | POST | Submit new research paper |
| 🔍 `/api/research/[id]` | GET | Get paper details |
| 📜 `/api/dao/proposals` | GET | List DAO proposals |
| ✨ `/api/dao/proposals` | POST | Create new proposal |
| 🗳️ `/api/dao/proposals/[id]/vote` | POST | Vote on proposal |
| 🤖 `/api/ai/recommend/research` | POST | Get research recommendations |
| 👥 `/api/ai/recommend/collaborators` | POST | Find collaborators |
| 🔎 `/api/ai/search` | POST | Semantic search |

---

## 🧪 Testing

\`\`\`bash
# Run all tests
npm run test

# Run specific test file
npx hardhat test test/ResearchNFT.test.js

# Run with gas reporting
REPORT_GAS=true npm run test

# Run with coverage
npm run coverage
\`\`\`

---

## 🚢 Deployment

### 🌐 Deploy Frontend to Vercel

<div align="center">

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/desci-platform)

</div>

### ⛓️ Deploy Smart Contracts

**🧪 Testnet Deployment:**
\`\`\`bash
npm run deploy:bsc-testnet
npm run verify:bsc-testnet
\`\`\`

**🚀 Mainnet Deployment:**
\`\`\`bash
npm run deploy:bsc-mainnet
npm run verify:bsc-mainnet
\`\`\`

---

## 🎯 BNB Hackathon Features

<div align="center">

| Feature | Status | Description |
|---------|--------|-------------|
| ⚡ EVM Compatibility | ✅ | Full compatibility with BNB Chain |
| 💨 Gas Efficiency | ✅ | Optimized contracts for low fees |
| 💼 DeFi Use Case | ✅ | Real-world research funding |
| 🏛️ DAO Governance | ✅ | Complete governance system |
| 🖼️ NFT Integration | ✅ | IP protection via NFTs |
| 🤖 AI Integration | ✅ | Smart recommendations |
| 🗄️ IPFS Storage | ✅ | Decentralized file storage |
| 🎨 Modern UX | ✅ | Beautiful Web3 interface |

</div>

---

## 📚 Documentation

- 📖 [Smart Contracts Documentation](./docs/SMART_CONTRACTS.md)
- 🔌 [API Documentation](./docs/API.md)
- 🔧 [BNB Chain Setup Guide](./BNB_CHAIN_SETUP.md)
- 🤝 [Contributing Guidelines](./CONTRIBUTING.md)
- 🔒 [Security Policy](./SECURITY.md)

---

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](./CONTRIBUTING.md) for details.

\`\`\`bash
# Fork the repository
# Create your feature branch
git checkout -b feature/AmazingFeature

# Commit your changes
git commit -m 'Add some AmazingFeature'

# Push to the branch
git push origin feature/AmazingFeature

# Open a Pull Request
\`\`\`

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 📧 Support & Community

<div align="center">

[![GitHub Issues](https://img.shields.io/badge/GitHub-Issues-red?style=for-the-badge&logo=github)](https://github.com/yourusername/desci-platform/issues)
[![Discord](https://img.shields.io/badge/Discord-BNB%20Chain-7289DA?style=for-the-badge&logo=discord&logoColor=white)](https://discord.gg/bnbchain)
[![Twitter](https://img.shields.io/badge/Twitter-Follow-1DA1F2?style=for-the-badge&logo=twitter&logoColor=white)](https://twitter.com/bnbchain)

</div>

---

## 🙏 Acknowledgments

- 🟡 **BNB Chain** for the hackathon opportunity and robust infrastructure
- 🛡️ **OpenZeppelin** for secure and audited smart contract libraries
- 🎨 **shadcn/ui** for beautiful and accessible UI components
- 📌 **Pinata** for reliable IPFS infrastructure
- ▲ **Vercel** for seamless deployment and hosting
- 💛 **The DeSci Community** for inspiration and support

---

<div align="center">

### 🌟 Star this repository if you find it helpful!

**Built with ❤️ for the BNB Hackathon**

[![BNB Chain](https://img.shields.io/badge/Powered%20by-BNB%20Chain-F0B90B?style=for-the-badge&logo=binance&logoColor=white)](https://www.bnbchain.org/)

</div>
