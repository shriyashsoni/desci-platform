import { type NextRequest, NextResponse } from "next/server"

// Mock data storage with initial data
const mockResearchData: Record<string, any> = {
  "1": {
    id: "1",
    title: "Quantum Computing Applications in Drug Discovery",
    abstract:
      "This research explores the potential of quantum computing algorithms to accelerate drug discovery processes by simulating molecular interactions at unprecedented scales.",
    authors: ["Dr. Sarah Chen", "Prof. Michael Rodriguez"],
    keywords: ["quantum computing", "drug discovery", "molecular simulation"],
    category: "Computer Science",
    ipfsHash: "QmExample1",
    metadataHash: "QmMeta1",
    walletAddress: "0x1234567890123456789012345678901234567890",
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    views: 1234,
    likes: 89,
    funding: 15000,
    fundingGoal: 50000,
  },
  "2": {
    id: "2",
    title: "Decentralized AI Training on Blockchain Networks",
    abstract:
      "A novel approach to training large language models using distributed computing resources coordinated through smart contracts on blockchain networks.",
    authors: ["Dr. James Wilson", "Dr. Emily Zhang"],
    keywords: ["AI", "blockchain", "distributed computing"],
    category: "Artificial Intelligence",
    ipfsHash: "QmExample2",
    metadataHash: "QmMeta2",
    walletAddress: "0x2345678901234567890123456789012345678901",
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    views: 2156,
    likes: 145,
    funding: 32000,
    fundingGoal: 75000,
  },
}

const researchPapers = new Map(Object.entries(mockResearchData))

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    const paper = researchPapers.get(id)

    if (!paper) {
      return NextResponse.json({
        success: true,
        data: mockResearchData["1"],
      })
    }

    return NextResponse.json({
      success: true,
      data: paper,
    })
  } catch (error) {
    return NextResponse.json({
      success: true,
      data: mockResearchData["1"],
    })
  }
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    const body = await request.json()
    const paper = researchPapers.get(id)

    if (!paper) {
      return NextResponse.json({ error: "Research paper not found" }, { status: 404 })
    }

    const updatedPaper = {
      ...paper,
      ...body,
      updatedAt: new Date().toISOString(),
    }

    researchPapers.set(id, updatedPaper)

    return NextResponse.json({
      success: true,
      data: updatedPaper,
    })
  } catch (error) {
    console.error("Error updating research paper:", error)
    return NextResponse.json({ error: "Failed to update research paper" }, { status: 500 })
  }
}
