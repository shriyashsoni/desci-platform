import { type NextRequest, NextResponse } from "next/server"

// In-memory storage (replace with database in production)
const mockResearchPapers = [
  {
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
  {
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
  {
    id: "3",
    title: "CRISPR Gene Editing for Climate-Resilient Crops",
    abstract:
      "Investigating the use of CRISPR-Cas9 technology to develop crop varieties that can withstand extreme weather conditions caused by climate change.",
    authors: ["Prof. Maria Garcia", "Dr. Robert Kim"],
    keywords: ["CRISPR", "agriculture", "climate change"],
    category: "Biology",
    ipfsHash: "QmExample3",
    metadataHash: "QmMeta3",
    walletAddress: "0x3456789012345678901234567890123456789012",
    createdAt: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toISOString(),
    views: 3421,
    likes: 234,
    funding: 45000,
    fundingGoal: 100000,
  },
]

const researchPapers: any[] = [...mockResearchPapers]

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const category = searchParams.get("category")
    const search = searchParams.get("search")

    let filtered = researchPapers

    if (category && category !== "all") {
      filtered = filtered.filter((paper) => paper.category === category)
    }

    if (search) {
      const searchLower = search.toLowerCase()
      filtered = filtered.filter(
        (paper) =>
          paper.title.toLowerCase().includes(searchLower) ||
          paper.abstract.toLowerCase().includes(searchLower) ||
          paper.keywords.some((k: string) => k.toLowerCase().includes(searchLower)),
      )
    }

    return NextResponse.json({
      success: true,
      data: filtered,
      count: filtered.length,
    })
  } catch (error) {
    return NextResponse.json({
      success: true,
      data: mockResearchPapers,
      count: mockResearchPapers.length,
    })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, abstract, authors, keywords, category, ipfsHash, metadataHash, walletAddress } = body

    if (!title || !abstract || !ipfsHash || !walletAddress) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const newPaper = {
      id: Date.now().toString(),
      title,
      abstract,
      authors: authors || [],
      keywords: keywords || [],
      category,
      ipfsHash,
      metadataHash,
      walletAddress,
      createdAt: new Date().toISOString(),
      views: 0,
      likes: 0,
      funding: 0,
      fundingGoal: 0,
    }

    researchPapers.push(newPaper)

    return NextResponse.json({
      success: true,
      data: newPaper,
    })
  } catch (error) {
    console.error("Error creating research paper:", error)
    return NextResponse.json({ error: "Failed to create research paper" }, { status: 500 })
  }
}
