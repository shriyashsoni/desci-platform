const { expect } = require("chai")
const { ethers } = require("hardhat")

describe("GovernanceToken", () => {
  let governanceToken
  let owner, addr1, addr2

  beforeEach(async () => {
    ;[owner, addr1, addr2] = await ethers.getSigners()
    const GovernanceToken = await ethers.getContractFactory("GovernanceToken")
    governanceToken = await GovernanceToken.deploy()
    await governanceToken.waitForDeployment()
  })

  describe("Deployment", () => {
    it("Should have correct name and symbol", async () => {
      expect(await governanceToken.name()).to.equal("DeSci Governance Token")
      expect(await governanceToken.symbol()).to.equal("DSCI")
    })

    it("Should assign total supply to owner", async () => {
      const ownerBalance = await governanceToken.balanceOf(owner.address)
      expect(await governanceToken.totalSupply()).to.equal(ownerBalance)
    })
  })

  describe("Voting Power", () => {
    it("Should delegate voting power", async () => {
      await governanceToken.transfer(addr1.address, ethers.parseEther("100"))
      await governanceToken.connect(addr1).delegate(addr1.address)

      expect(await governanceToken.getVotes(addr1.address)).to.equal(ethers.parseEther("100"))
    })

    it("Should track voting power changes", async () => {
      await governanceToken.transfer(addr1.address, ethers.parseEther("100"))
      await governanceToken.connect(addr1).delegate(addr1.address)

      await governanceToken.connect(addr1).transfer(addr2.address, ethers.parseEther("50"))

      expect(await governanceToken.getVotes(addr1.address)).to.equal(ethers.parseEther("50"))
    })
  })
})
