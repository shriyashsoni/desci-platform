const { expect } = require("chai")
const { ethers } = require("hardhat")

describe("DeSciDAO", () => {
  let dao, governanceToken
  let owner, proposer, voter1, voter2

  beforeEach(async () => {
    ;[owner, proposer, voter1, voter2] = await ethers.getSigners()

    const GovernanceToken = await ethers.getContractFactory("GovernanceToken")
    governanceToken = await GovernanceToken.deploy()
    await governanceToken.waitForDeployment()

    const DeSciDAO = await ethers.getContractFactory("DeSciDAO")
    dao = await DeSciDAO.deploy(await governanceToken.getAddress())
    await dao.waitForDeployment()

    // Distribute tokens and delegate
    await governanceToken.transfer(proposer.address, ethers.parseEther("150"))
    await governanceToken.transfer(voter1.address, ethers.parseEther("1000"))
    await governanceToken.transfer(voter2.address, ethers.parseEther("1000"))

    await governanceToken.connect(proposer).delegate(proposer.address)
    await governanceToken.connect(voter1).delegate(voter1.address)
    await governanceToken.connect(voter2).delegate(voter2.address)
  })

  describe("Deployment", () => {
    it("Should set correct governance token", async () => {
      expect(await dao.token()).to.equal(await governanceToken.getAddress())
    })

    it("Should have correct voting parameters", async () => {
      expect(await dao.votingDelay()).to.equal(1) // 1 block
      expect(await dao.votingPeriod()).to.equal(50400) // 1 week
      expect(await dao.proposalThreshold()).to.equal(ethers.parseEther("100"))
    })
  })

  describe("Proposals", () => {
    it("Should allow creating proposals with enough tokens", async () => {
      const targets = [await governanceToken.getAddress()]
      const values = [0]
      const calldatas = [
        governanceToken.interface.encodeFunctionData("transfer", [voter1.address, ethers.parseEther("10")]),
      ]
      const description = "Transfer tokens to voter1"

      await expect(dao.connect(proposer).propose(targets, values, calldatas, description)).to.not.be.reverted
    })

    it("Should not allow proposals without enough tokens", async () => {
      const targets = [await governanceToken.getAddress()]
      const values = [0]
      const calldatas = [
        governanceToken.interface.encodeFunctionData("transfer", [voter1.address, ethers.parseEther("10")]),
      ]
      const description = "Transfer tokens"

      await expect(dao.connect(voter2).propose(targets, values, calldatas, description)).to.be.reverted
    })
  })
})
