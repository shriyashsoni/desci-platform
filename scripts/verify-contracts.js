const hre = require("hardhat")
const fs = require("fs")

async function main() {
  const network = hre.network.name
  const deploymentFile = `deployments/${network}-deployment.json`

  if (!fs.existsSync(deploymentFile)) {
    console.error(`Deployment file not found: ${deploymentFile}`)
    process.exit(1)
  }

  const deployment = JSON.parse(fs.readFileSync(deploymentFile, "utf8"))
  console.log(`Verifying contracts on ${network}...`)

  // Verify ResearchToken
  console.log("\n1. Verifying ResearchToken...")
  try {
    await hre.run("verify:verify", {
      address: deployment.contracts.ResearchToken,
      constructorArguments: [],
    })
    console.log("✅ ResearchToken verified")
  } catch (error) {
    console.log("❌ ResearchToken verification failed:", error.message)
  }

  // Verify GovernanceToken
  console.log("\n2. Verifying GovernanceToken...")
  try {
    await hre.run("verify:verify", {
      address: deployment.contracts.GovernanceToken,
      constructorArguments: [],
    })
    console.log("✅ GovernanceToken verified")
  } catch (error) {
    console.log("❌ GovernanceToken verification failed:", error.message)
  }

  // Verify ReputationToken
  console.log("\n3. Verifying ReputationToken...")
  try {
    await hre.run("verify:verify", {
      address: deployment.contracts.ReputationToken,
      constructorArguments: [],
    })
    console.log("✅ ReputationToken verified")
  } catch (error) {
    console.log("❌ ReputationToken verification failed:", error.message)
  }

  // Verify ResearchNFT
  console.log("\n4. Verifying ResearchNFT...")
  try {
    await hre.run("verify:verify", {
      address: deployment.contracts.ResearchNFT,
      constructorArguments: [deployment.contracts.ReputationToken],
    })
    console.log("✅ ResearchNFT verified")
  } catch (error) {
    console.log("❌ ResearchNFT verification failed:", error.message)
  }

  // Verify FundingContract
  console.log("\n5. Verifying FundingContract...")
  try {
    await hre.run("verify:verify", {
      address: deployment.contracts.FundingContract,
      constructorArguments: [deployment.contracts.ResearchToken],
    })
    console.log("✅ FundingContract verified")
  } catch (error) {
    console.log("❌ FundingContract verification failed:", error.message)
  }

  // Verify DeSciDAO
  console.log("\n6. Verifying DeSciDAO...")
  try {
    await hre.run("verify:verify", {
      address: deployment.contracts.DeSciDAO,
      constructorArguments: [deployment.contracts.GovernanceToken],
    })
    console.log("✅ DeSciDAO verified")
  } catch (error) {
    console.log("❌ DeSciDAO verification failed:", error.message)
  }

  console.log("\n✅ Verification process completed!")
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
