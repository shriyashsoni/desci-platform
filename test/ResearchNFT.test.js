const { expect } = require("chai")
const { ethers } = require("hardhat")

describe("ResearchNFT", () => {
  let researchNFT
  let owner, addr1, addr2

  beforeEach(async () => {
    ;[owner, addr1, addr2] = await ethers.getSigners()
    const ResearchNFT = await ethers.getContractFactory("ResearchNFT")
    researchNFT = await ResearchNFT.deploy()
    await researchNFT.waitForDeployment()
  })

  describe("Deployment", () => {
    it("Should have correct name and symbol", async () => {
      expect(await researchNFT.name()).to.equal("Research Paper NFT")
      expect(await researchNFT.symbol()).to.equal("RPAPER")
    })
  })

  describe("Minting", () => {
    it("Should mint a research NFT", async () => {
      const ipfsHash = "QmTest123"
      const title = "Test Research Paper"
      const authors = [addr1.address]
      const category = "Computer Science"

      await researchNFT.connect(addr1).mintResearch(ipfsHash, title, authors, category)

      expect(await researchNFT.ownerOf(1)).to.equal(addr1.address)
      expect(await researchNFT.balanceOf(addr1.address)).to.equal(1)
    })

    it("Should store correct metadata", async () => {
      const ipfsHash = "QmTest123"
      const title = "Test Research Paper"
      const authors = [addr1.address, addr2.address]
      const category = "Biology"

      await researchNFT.connect(addr1).mintResearch(ipfsHash, title, authors, category)

      const metadata = await researchNFT.getResearchMetadata(1)
      expect(metadata.ipfsHash).to.equal(ipfsHash)
      expect(metadata.title).to.equal(title)
      expect(metadata.category).to.equal(category)
      expect(metadata.authors.length).to.equal(2)
    })

    it("Should increment token ID", async () => {
      await researchNFT.connect(addr1).mintResearch("QmTest1", "Paper 1", [addr1.address], "CS")
      await researchNFT.connect(addr2).mintResearch("QmTest2", "Paper 2", [addr2.address], "Bio")

      expect(await researchNFT.ownerOf(1)).to.equal(addr1.address)
      expect(await researchNFT.ownerOf(2)).to.equal(addr2.address)
    })
  })

  describe("Royalties", () => {
    it("Should set default royalty", async () => {
      await researchNFT.setDefaultRoyalty(addr1.address, 500) // 5%

      await researchNFT.connect(addr2).mintResearch("QmTest", "Paper", [addr2.address], "CS")

      const [receiver, amount] = await researchNFT.royaltyInfo(1, ethers.parseEther("1"))
      expect(receiver).to.equal(addr1.address)
      expect(amount).to.equal(ethers.parseEther("0.05"))
    })
  })
})
