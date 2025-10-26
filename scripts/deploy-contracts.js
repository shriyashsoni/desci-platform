const hre = require("hardhat")

async function main() {
  console.log("Starting deployment of DeSci Platform contracts...")

  // Get deployer account
  const [deployer] = await hre.ethers.getSigners()
  console.log("Deploying contracts with account:", deployer.address)
  console.log("Account balance:", (await hre.ethers.provider.getBalance(deployer.address)).toString())

  // Deploy ResearchToken
  console.log("\n1. Deploying ResearchToken...")
  const ResearchToken = await hre.ethers.getContractFactory("ResearchToken")
  const researchToken = await ResearchToken.deploy()
  await researchToken.waitForDeployment()
  const researchTokenAddress = await researchToken.getAddress()
  console.log("ResearchToken deployed to:", researchTokenAddress)

  // Deploy GovernanceToken
  console.log("\n2. Deploying GovernanceToken...")
  const GovernanceToken = await hre.ethers.getContractFactory("GovernanceToken")
  const governanceToken = await GovernanceToken.deploy()
  await governanceToken.waitForDeployment()
  const governanceTokenAddress = await governanceToken.getAddress()
  console.log("GovernanceToken deployed to:", governanceTokenAddress)

  // Deploy ReputationToken
  console.log("\n3. Deploying ReputationToken...")
  const ReputationToken = await hre.ethers.getContractFactory("ReputationToken")
  const reputationToken = await ReputationToken.deploy()
  await reputationToken.waitForDeployment()
  const reputationTokenAddress = await reputationToken.getAddress()
  console.log("ReputationToken deployed to:", reputationTokenAddress)

  // Deploy ResearchNFT
  console.log("\n4. Deploying ResearchNFT...")
  const ResearchNFT = await hre.ethers.getContractFactory("ResearchNFT")
  const researchNFT = await ResearchNFT.deploy(reputationTokenAddress)
  await researchNFT.waitForDeployment()
  const researchNFTAddress = await researchNFT.getAddress()
  console.log("ResearchNFT deployed to:", researchNFTAddress)

  // Deploy FundingContract
  console.log("\n5. Deploying FundingContract...")
  const FundingContract = await hre.ethers.getContractFactory("FundingContract")
  const fundingContract = await FundingContract.deploy(researchTokenAddress)
  await fundingContract.waitForDeployment()
  const fundingContractAddress = await fundingContract.getAddress()
  console.log("FundingContract deployed to:", fundingContractAddress)

  // Deploy DeSciDAO
  console.log("\n6. Deploying DeSciDAO...")
  const DeSciDAO = await hre.ethers.getContractFactory("DeSciDAO")
  const deSciDAO = await DeSciDAO.deploy(governanceTokenAddress)
  await deSciDAO.waitForDeployment()
  const deSciDAOAddress = await deSciDAO.getAddress()
  console.log("DeSciDAO deployed to:", deSciDAOAddress)

  // Save deployment addresses
  console.log("\n=== Deployment Summary ===")
  const deploymentInfo = {
    network: hre.network.name,
    deployer: deployer.address,
    timestamp: new Date().toISOString(),
    contracts: {
      ResearchToken: researchTokenAddress,
      GovernanceToken: governanceTokenAddress,
      ReputationToken: reputationTokenAddress,
      ResearchNFT: researchNFTAddress,
      FundingContract: fundingContractAddress,
      DeSciDAO: deSciDAOAddress,
    },
  }

  console.log(JSON.stringify(deploymentInfo, null, 2))

  // Save to file
  const fs = require("fs")
  fs.writeFileSync(`deployments/${hre.network.name}-deployment.json`, JSON.stringify(deploymentInfo, null, 2))

  console.log(`\nDeployment info saved to deployments/${hre.network.name}-deployment.json`)

  // Generate environment variables
  console.log("\n=== Environment Variables ===")
  console.log("Add these to your .env file (server-side only):\n")
  console.log(`RESEARCH_TOKEN_ADDRESS=${researchTokenAddress}`)
  console.log(`GOVERNANCE_TOKEN_ADDRESS=${governanceTokenAddress}`)
  console.log(`REPUTATION_TOKEN_ADDRESS=${reputationTokenAddress}`)
  console.log(`RESEARCH_NFT_ADDRESS=${researchNFTAddress}`)
  console.log(`FUNDING_CONTRACT_ADDRESS=${fundingContractAddress}`)
  console.log(`DESCI_DAO_ADDRESS=${deSciDAOAddress}`)

  console.log("\n✅ Deployment completed successfully!")
  console.log("\nNote: Contract addresses are served via /api/config/contracts endpoint")
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
