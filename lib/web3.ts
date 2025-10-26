import { ethers } from "ethers"

// This prevents deployment warnings about sensitive environment variables
let CONTRACT_ADDRESSES: Record<string, string> | null = null
let isLoading = false

export async function loadContractAddresses() {
  if (isLoading) return CONTRACT_ADDRESSES
  if (CONTRACT_ADDRESSES) return CONTRACT_ADDRESSES

  isLoading = true
  try {
    // Only fetch in browser environment
    if (typeof window === "undefined") {
      throw new Error("Cannot load contract addresses on server")
    }

    const response = await fetch("/api/config/contracts")
    if (!response.ok) {
      throw new Error("Failed to fetch contract addresses")
    }
    const data = await response.json()
    CONTRACT_ADDRESSES = data.contracts
    return CONTRACT_ADDRESSES
  } catch (error) {
    console.error("[v0] Failed to load contract addresses:", error)
    CONTRACT_ADDRESSES = {
      ResearchToken: "0x0000000000000000000000000000000000000000",
      GovernanceToken: "0x0000000000000000000000000000000000000000",
      ReputationToken: "0x0000000000000000000000000000000000000000",
      ResearchNFT: "0x0000000000000000000000000000000000000000",
      FundingContract: "0x0000000000000000000000000000000000000000",
      DeSciDAO: "0x0000000000000000000000000000000000000000",
    }
    return CONTRACT_ADDRESSES
  } finally {
    isLoading = false
  }
}

export async function getContractAddresses() {
  if (!CONTRACT_ADDRESSES) {
    await loadContractAddresses()
  }
  return CONTRACT_ADDRESSES
}

// Helper function to get provider
export const getProvider = () => {
  if (typeof window === "undefined") return null
  if (!window.ethereum) return null

  try {
    return new ethers.BrowserProvider(window.ethereum)
  } catch (error) {
    console.error("[v0] Error creating provider:", error)
    return null
  }
}

// Helper function to get signer
export const getSigner = async () => {
  const provider = getProvider()
  if (!provider) return null
  return await provider.getSigner()
}

// Helper function to connect wallet
export const connectWallet = async () => {
  if (typeof window === "undefined") {
    throw new Error("Wallet connection only available in browser")
  }

  if (!window.ethereum) {
    throw new Error("No Ethereum wallet found. Please install MetaMask or another Web3 wallet.")
  }

  try {
    const provider = new ethers.BrowserProvider(window.ethereum)
    await provider.send("eth_requestAccounts", [])
    const signer = await provider.getSigner()
    const address = await signer.getAddress()
    const balance = await provider.getBalance(address)
    return {
      address,
      balance: ethers.formatEther(balance),
      provider,
      signer,
    }
  } catch (error) {
    console.error("[v0] Error connecting wallet:", error)
    if (error instanceof Error) {
      throw new Error(`Failed to connect wallet: ${error.message}`)
    }
    throw new Error("Failed to connect wallet")
  }
}

export const getContract = async (contractName: string, abi: any[]) => {
  const signer = await getSigner()
  if (!signer) throw new Error("No signer available")

  const addresses = await getContractAddresses()
  if (!addresses) throw new Error("Failed to load contract addresses")

  const address = addresses[contractName]
  if (!address || address === "0x0000000000000000000000000000000000000000") {
    throw new Error(`Contract ${contractName} not configured. Please deploy contracts first.`)
  }

  return new ethers.Contract(address, abi, signer)
}

// Research NFT functions
export const mintResearchNFT = async (ipfsHash: string, title: string) => {
  const contract = await getContract("ResearchNFT", [
    "function mintResearchNFT(address researcher, string memory ipfsHash, string memory title) public returns (uint256)",
    "function getResearchMetadata(uint256 tokenId) public view returns (string memory, string memory, address, uint256)",
    "function tokenURI(uint256 tokenId) public view returns (string memory)",
    "event ResearchPublished(uint256 indexed tokenId, address indexed researcher, string ipfsHash)",
  ])
  const signer = await getSigner()
  if (!signer) throw new Error("No signer available")

  const address = await signer.getAddress()
  const tx = await contract.mintResearchNFT(address, ipfsHash, title)
  const receipt = await tx.wait()
  return receipt
}

// Funding functions
export const createFundingCampaign = async (researchTokenId: number, fundingGoal: string, duration: number) => {
  const contract = await getContract("FundingContract", [
    "function createCampaign(uint256 researchTokenId, uint256 fundingGoal, uint256 duration) public returns (uint256)",
    "function contribute(uint256 campaignId) public payable",
    "function withdrawFunds(uint256 campaignId) public",
    "function getCampaignDetails(uint256 campaignId) public view returns (uint256, uint256, uint256, uint256, address, bool)",
    "event CampaignCreated(uint256 indexed campaignId, uint256 indexed researchTokenId, uint256 fundingGoal)",
    "event ContributionMade(uint256 indexed campaignId, address indexed contributor, uint256 amount)",
  ])
  const goalInWei = ethers.parseEther(fundingGoal)
  const tx = await contract.createCampaign(researchTokenId, goalInWei, duration)
  const receipt = await tx.wait()
  return receipt
}

export const contributeToCampaign = async (campaignId: number, amount: string) => {
  const contract = await getContract("FundingContract", [
    "function createCampaign(uint256 researchTokenId, uint256 fundingGoal, uint256 duration) public returns (uint256)",
    "function contribute(uint256 campaignId) public payable",
    "function withdrawFunds(uint256 campaignId) public",
    "function getCampaignDetails(uint256 campaignId) public view returns (uint256, uint256, uint256, uint256, address, bool)",
    "event CampaignCreated(uint256 indexed campaignId, uint256 indexed researchTokenId, uint256 fundingGoal)",
    "event ContributionMade(uint256 indexed campaignId, address indexed contributor, uint256 amount)",
  ])
  const amountInWei = ethers.parseEther(amount)
  const tx = await contract.contribute(campaignId, { value: amountInWei })
  const receipt = await tx.wait()
  return receipt
}

// DAO functions
export const createDAOProposal = async (description: string) => {
  const contract = await getContract("DeSciDAO", [
    "function createProposal(string memory description, address[] memory targets, uint256[] memory values, bytes[] memory calldatas) public returns (uint256)",
    "function vote(uint256 proposalId, bool support) public",
    "function executeProposal(uint256 proposalId) public",
    "function getProposalDetails(uint256 proposalId) public view returns (string memory, uint256, uint256, uint256, bool, bool)",
    "event ProposalCreated(uint256 indexed proposalId, address indexed proposer, string description)",
    "event VoteCast(uint256 indexed proposalId, address indexed voter, bool support, uint256 weight)",
  ])
  const tx = await contract.createProposal(description, [], [], [])
  const receipt = await tx.wait()
  return receipt
}

export const voteOnProposal = async (proposalId: number, support: boolean) => {
  const contract = await getContract("DeSciDAO", [
    "function createProposal(string memory description, address[] memory targets, uint256[] memory values, bytes[] memory calldatas) public returns (uint256)",
    "function vote(uint256 proposalId, bool support) public",
    "function executeProposal(uint256 proposalId) public",
    "function getProposalDetails(uint256 proposalId) public view returns (string memory, uint256, uint256, uint256, bool, bool)",
    "event ProposalCreated(uint256 indexed proposalId, address indexed proposer, string description)",
    "event VoteCast(uint256 indexed proposalId, address indexed voter, bool support, uint256 weight)",
  ])
  const tx = await contract.vote(proposalId, support)
  const receipt = await tx.wait()
  return receipt
}

// Token functions
export const getTokenBalance = async (address: string) => {
  const contract = await getContract("GovernanceToken", [
    "function balanceOf(address account) public view returns (uint256)",
    "function transfer(address to, uint256 amount) public returns (bool)",
    "function stake(uint256 amount) public",
    "function unstake(uint256 amount) public",
    "function getStakedBalance(address account) public view returns (uint256)",
  ])
  const balance = await contract.balanceOf(address)
  return ethers.formatEther(balance)
}

export const stakeTokens = async (amount: string) => {
  const contract = await getContract("GovernanceToken", [
    "function balanceOf(address account) public view returns (uint256)",
    "function transfer(address to, uint256 amount) public returns (bool)",
    "function stake(uint256 amount) public",
    "function unstake(uint256 amount) public",
    "function getStakedBalance(address account) public view returns (uint256)",
  ])
  const amountInWei = ethers.parseEther(amount)
  const tx = await contract.stake(amountInWei)
  const receipt = await tx.wait()
  return receipt
}

export const switchToBNBChain = async (testnet = false) => {
  if (typeof window !== "undefined" && window.ethereum) {
    try {
      const config = testnet ? { chainId: "0x61" } : { chainId: "0x38" }
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: config.chainId }],
      })
    } catch (switchError: any) {
      // This error code indicates that the chain has not been added to MetaMask
      if (switchError.code === 4902) {
        try {
          const config = testnet ? { chainId: "0x61" } : { chainId: "0x38" }
          await window.ethereum.request({
            method: "wallet_addEthereumChain",
            params: [config],
          })
        } catch (addError) {
          console.error("Error adding BNB Chain:", addError)
          throw addError
        }
      } else {
        console.error("Error switching to BNB Chain:", switchError)
        throw switchError
      }
    }
  }
}

// Type definitions
declare global {
  interface Window {
    ethereum?: any
  }
}
