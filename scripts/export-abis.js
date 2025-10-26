const fs = require("fs")
const path = require("path")

async function main() {
  console.log("Exporting contract ABIs...")

  const contracts = [
    "ResearchToken",
    "ReputationToken",
    "ResearchNFT",
    "FundingContract",
    "GovernanceToken",
    "DeSciDAO",
  ]

  const abiDir = path.join(__dirname, "..", "abis")

  // Create ABIs directory if it doesn't exist
  if (!fs.existsSync(abiDir)) {
    fs.mkdirSync(abiDir, { recursive: true })
  }

  for (const contractName of contracts) {
    const artifactPath = path.join(
      __dirname,
      "..",
      "artifacts",
      "contracts",
      `${contractName}.sol`,
      `${contractName}.json`,
    )

    if (fs.existsSync(artifactPath)) {
      const artifact = JSON.parse(fs.readFileSync(artifactPath, "utf8"))
      const abi = artifact.abi

      const abiPath = path.join(abiDir, `${contractName}.json`)
      fs.writeFileSync(abiPath, JSON.stringify(abi, null, 2))

      console.log(`✅ Exported ${contractName} ABI`)
    } else {
      console.log(`⚠️  ${contractName} artifact not found`)
    }
  }

  console.log("\n✅ All ABIs exported to /abis directory")
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
