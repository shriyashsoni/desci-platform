const { expect } = require("chai")
const { ethers } = require("hardhat")

describe("FundingContract", () => {
  let fundingContract, researchToken
  let owner, researcher, funder, curator

  beforeEach(async () => {
    ;[owner, researcher, funder, curator] = await ethers.getSigners()

    const ResearchToken = await ethers.getContractFactory("ResearchToken")
    researchToken = await ResearchToken.deploy()
    await researchToken.waitForDeployment()

    const FundingContract = await ethers.getContractFactory("FundingContract")
    fundingContract = await FundingContract.deploy(await researchToken.getAddress())
    await fundingContract.waitForDeployment()
  })

  describe("Project Creation", () => {
    it("Should create a funding project", async () => {
      const goal = ethers.parseEther("10")
      const deadline = Math.floor(Date.now() / 1000) + 86400 * 30 // 30 days

      await fundingContract
        .connect(researcher)
        .createProject("Test Project", "Description", goal, deadline, "ipfs://metadata")

      const project = await fundingContract.projects(1)
      expect(project.creator).to.equal(researcher.address)
      expect(project.title).to.equal("Test Project")
      expect(project.fundingGoal).to.equal(goal)
    })
  })

  describe("Funding", () => {
    beforeEach(async () => {
      const goal = ethers.parseEther("10")
      const deadline = Math.floor(Date.now() / 1000) + 86400 * 30

      await fundingContract
        .connect(researcher)
        .createProject("Test Project", "Description", goal, deadline, "ipfs://metadata")
    })

    it("Should allow funding with BNB", async () => {
      const amount = ethers.parseEther("5")

      await fundingContract.connect(funder).fundProject(1, { value: amount })

      const project = await fundingContract.projects(1)
      expect(project.currentFunding).to.equal(amount)
    })

    it("Should track funders", async () => {
      const amount = ethers.parseEther("5")

      await fundingContract.connect(funder).fundProject(1, { value: amount })

      const contribution = await fundingContract.contributions(1, funder.address)
      expect(contribution).to.equal(amount)
    })
  })
})
