const { expect } = require("chai")
const { ethers } = require("hardhat")

describe("ReputationToken", () => {
  let reputationToken
  let owner, addr1, addr2

  beforeEach(async () => {
    ;[owner, addr1, addr2] = await ethers.getSigners()
    const ReputationToken = await ethers.getContractFactory("ReputationToken")
    reputationToken = await ReputationToken.deploy()
    await reputationToken.waitForDeployment()
  })

  describe("Deployment", () => {
    it("Should set the right owner", async () => {
      expect(await reputationToken.owner()).to.equal(owner.address)
    })

    it("Should have correct name and symbol", async () => {
      expect(await reputationToken.name()).to.equal("Reputation Token")
      expect(await reputationToken.symbol()).to.equal("REP")
    })
  })

  describe("Minting", () => {
    it("Should allow owner to mint reputation tokens", async () => {
      await reputationToken.mint(addr1.address, ethers.parseEther("10"))
      expect(await reputationToken.balanceOf(addr1.address)).to.equal(ethers.parseEther("10"))
    })

    it("Should not allow non-owner to mint", async () => {
      await expect(reputationToken.connect(addr1).mint(addr2.address, ethers.parseEther("10"))).to.be.reverted
    })
  })

  describe("Non-transferability", () => {
    it("Should not allow transfers", async () => {
      await reputationToken.mint(addr1.address, ethers.parseEther("10"))
      await expect(reputationToken.connect(addr1).transfer(addr2.address, ethers.parseEther("5"))).to.be.revertedWith(
        "Reputation tokens are non-transferable",
      )
    })

    it("Should not allow transferFrom", async () => {
      await reputationToken.mint(addr1.address, ethers.parseEther("10"))
      await reputationToken.connect(addr1).approve(addr2.address, ethers.parseEther("5"))
      await expect(
        reputationToken.connect(addr2).transferFrom(addr1.address, addr2.address, ethers.parseEther("5")),
      ).to.be.revertedWith("Reputation tokens are non-transferable")
    })
  })
})
