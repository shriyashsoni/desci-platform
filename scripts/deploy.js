const hre = require("hardhat")

async function main() {
  console.log("Deploying DeSci Platform contracts to BNB Chain...")

  const [deployer] = await hre.ethers.getSigners()
  console.log("Deploying with account:", deployer.address)

  // Deploy ResearchToken
  console.log("\n1. Deploying ResearchToken...")
  const ResearchToken = await hre.ethers.getContractFactory("ResearchToken")
  const researchToken = await ResearchToken.deploy()
  await researchToken.waitForDeployment()
  const researchTokenAddress = await researchToken.getAddress()
  console.log("ResearchToken deployed to:", researchTokenAddress)

  // Deploy ReputationToken
  console.log("\n2. Deploying ReputationToken...")
  const ReputationToken = await hre.ethers.getContractFactory("ReputationToken")
  const reputationToken = await ReputationToken.deploy()
  await reputationToken.waitForDeployment()
  const reputationTokenAddress = await reputationToken.getAddress()
  console.log("ReputationToken deployed to:", reputationTokenAddress)

  // Deploy ResearchNFT
  console.log("\n3. Deploying ResearchNFT...")
  const ResearchNFT = await hre.ethers.getContractFactory("ResearchNFT")
  const researchNFT = await ResearchNFT.deploy()
  await researchNFT.waitForDeployment()
  const researchNFTAddress = await researchNFT.getAddress()
  console.log("ResearchNFT deployed to:", researchNFTAddress)

  // Deploy FundingContract
  console.log("\n4. Deploying FundingContract...")
  const FundingContract = await hre.ethers.getContractFactory("FundingContract")
  const fundingContract = await FundingContract.deploy(researchTokenAddress)
  await fundingContract.waitForDeployment()
  const fundingContractAddress = await fundingContract.getAddress()
  console.log("FundingContract deployed to:", fundingContractAddress)

  // Deploy GovernanceToken
  console.log("\n5. Deploying GovernanceToken...")
  const GovernanceToken = await hre.ethers.getContractFactory("GovernanceToken")
  const governanceToken = await GovernanceToken.deploy()
  await governanceToken.waitForDeployment()
  const governanceTokenAddress = await governanceToken.getAddress()
  console.log("GovernanceToken deployed to:", governanceTokenAddress)

  // Deploy DeSciDAO
  console.log("\n6. Deploying DeSciDAO...")
  const DeSciDAO = await hre.ethers.getContractFactory("DeSciDAO")
  const dao = await DeSciDAO.deploy(governanceTokenAddress)
  await dao.waitForDeployment()
  const daoAddress = await dao.getAddress()
  console.log("DeSciDAO deployed to:", daoAddress)

  // Save deployment addresses
  const deploymentInfo = {
    network: hre.network.name,
    deployer: deployer.address,
    contracts: {
      ResearchToken: researchTokenAddress,
      ReputationToken: reputationTokenAddress,
      ResearchNFT: researchNFTAddress,
      FundingContract: fundingContractAddress,
      GovernanceToken: governanceTokenAddress,
      DeSciDAO: daoAddress,
    },
    timestamp: new Date().toISOString(),
  }

  console.log("\n=== Deployment Summary ===")
  console.log(JSON.stringify(deploymentInfo, null, 2))

  // Save to file
  const fs = require("fs")
  fs.writeFileSync(`deployments-${hre.network.name}.json`, JSON.stringify(deploymentInfo, null, 2))

  console.log("\n✅ All contracts deployed successfully!")
  console.log(`Deployment info saved to deployments-${hre.network.name}.json`)
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
