import { NextResponse } from "next/server"

// This avoids exposing contract addresses as client-side environment variables
// while still making them publicly accessible (as they should be on blockchain)
export async function GET() {
  const contracts = {
    ResearchToken: process.env.RESEARCH_TOKEN_ADDRESS || "0x0000000000000000000000000000000000000000",
    GovernanceToken: process.env.GOVERNANCE_TOKEN_ADDRESS || "0x0000000000000000000000000000000000000000",
    ReputationToken: process.env.REPUTATION_TOKEN_ADDRESS || "0x0000000000000000000000000000000000000000",
    ResearchNFT: process.env.RESEARCH_NFT_ADDRESS || "0x0000000000000000000000000000000000000000",
    FundingContract: process.env.FUNDING_CONTRACT_ADDRESS || "0x0000000000000000000000000000000000000000",
    DeSciDAO: process.env.DESCI_DAO_ADDRESS || "0x0000000000000000000000000000000000000000",
  }

  const chainConfig = {
    chainId: process.env.CHAIN_ID || "97",
    chainName: process.env.CHAIN_NAME || "BNB Smart Chain Testnet",
    rpcUrl: process.env.BSC_TESTNET_RPC_URL || "https://data-seed-prebsc-1-s1.binance.org:8545/",
  }

  return NextResponse.json({
    contracts,
    chainConfig,
  })
}
