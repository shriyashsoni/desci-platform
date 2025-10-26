const { expect } = require("chai")
const { ethers } = require("hardhat")

describe("ResearchToken", () => {
  let researchToken
  let owner, addr1, addr2

  beforeEach(async () => {
    ;[owner, addr1, addr2] = await ethers.getSigners()
    const ResearchToken = await ethers.getContractFactory("ResearchToken")
    researchToken = await ResearchToken.deploy()
    await researchToken.waitForDeployment()
  })

  describe("Deployment", () => {
    it("Should set the right owner", async () => {
      expect(await researchToken.owner()).to.equal(owner.address)
    })

    it("Should assign the total supply to the owner", async () => {
      const ownerBalance = await researchToken.balanceOf(owner.address)
      expect(await researchToken.totalSupply()).to.equal(ownerBalance)
    })

    it("Should have correct name and symbol", async () => {
      expect(await researchToken.name()).to.equal("Research Token")
      expect(await researchToken.symbol()).to.equal("RSC")
    })
  })

  describe("Transactions", () => {
    it("Should transfer tokens between accounts", async () => {
      await researchToken.transfer(addr1.address, ethers.parseEther("50"))
      expect(await researchToken.balanceOf(addr1.address)).to.equal(ethers.parseEther("50"))

      await researchToken.connect(addr1).transfer(addr2.address, ethers.parseEther("25"))
      expect(await researchToken.balanceOf(addr2.address)).to.equal(ethers.parseEther("25"))
    })

    it("Should fail if sender doesn't have enough tokens", async () => {
      const initialOwnerBalance = await researchToken.balanceOf(owner.address)
      await expect(researchToken.connect(addr1).transfer(owner.address, ethers.parseEther("1"))).to.be.reverted

      expect(await researchToken.balanceOf(owner.address)).to.equal(initialOwnerBalance)
    })
  })

  describe("Minting", () => {
    it("Should allow owner to mint tokens", async () => {
      await researchToken.mint(addr1.address, ethers.parseEther("100"))
      expect(await researchToken.balanceOf(addr1.address)).to.equal(ethers.parseEther("100"))
    })

    it("Should not allow non-owner to mint tokens", async () => {
      await expect(researchToken.connect(addr1).mint(addr2.address, ethers.parseEther("100"))).to.be.reverted
    })
  })

  describe("Burning", () => {
    it("Should allow users to burn their tokens", async () => {
      await researchToken.transfer(addr1.address, ethers.parseEther("100"))
      await researchToken.connect(addr1).burn(ethers.parseEther("50"))
      expect(await researchToken.balanceOf(addr1.address)).to.equal(ethers.parseEther("50"))
    })
  })
})
