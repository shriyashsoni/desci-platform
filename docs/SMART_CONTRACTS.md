# Smart Contracts Documentation

## Overview

The DeSci Platform uses 6 main smart contracts deployed on BNB Smart Chain.

## Contract Addresses

### BNB Testnet
\`\`\`
ResearchToken: 0x...
ReputationToken: 0x...
ResearchNFT: 0x...
FundingContract: 0x...
GovernanceToken: 0x...
DeSciDAO: 0x...
\`\`\`

### BNB Mainnet
\`\`\`
Coming soon...
\`\`\`

---

## ResearchToken (ERC20)

Platform utility token for transactions, rewards, and incentives.

### Key Functions

#### `mint(address to, uint256 amount)`
Mint new tokens (owner only).

**Parameters:**
- `to`: Recipient address
- `amount`: Amount to mint (in wei)

#### `burn(uint256 amount)`
Burn tokens from caller's balance.

**Parameters:**
- `amount`: Amount to burn (in wei)

#### `transfer(address to, uint256 amount)`
Standard ERC20 transfer.

### Token Details
- **Name:** Research Token
- **Symbol:** RSC
- **Decimals:** 18
- **Initial Supply:** 1,000,000,000 RSC

---

## ReputationToken (ERC20 Soulbound)

Non-transferable reputation points for researchers.

### Key Functions

#### `mint(address to, uint256 amount)`
Award reputation points (authorized roles only).

**Parameters:**
- `to`: Researcher address
- `amount`: Reputation points to award

### Special Features
- **Non-transferable:** Cannot be transferred between addresses
- **Soulbound:** Tied to researcher identity
- **Earned:** Through peer reviews, citations, contributions

---

## ResearchNFT (ERC721)

NFTs representing published research papers with royalties.

### Key Functions

#### `mintResearch(string ipfsHash, string title, address[] authors, string category)`
Mint a research paper NFT.

**Parameters:**
- `ipfsHash`: IPFS hash of the paper
- `title`: Paper title
- `authors`: Array of author addresses
- `category`: Research category

**Returns:** Token ID

#### `getResearchMetadata(uint256 tokenId)`
Get research paper metadata.

**Returns:**
```solidity
struct ResearchMetadata {
    string ipfsHash;
    string title;
    address[] authors;
    string category;
    uint256 timestamp;
    uint256 citations;
}
