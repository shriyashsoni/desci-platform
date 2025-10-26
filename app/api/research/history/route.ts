import { type NextRequest, NextResponse } from "next/server"

const mockHistory = [
  {
    id: "1",
    tokenId: "1",
    title: "Quantum Computing Applications in Drug Discovery",
    abstract:
      "This research explores the potential of quantum computing algorithms to accelerate drug discovery processes.",
    category: "Quantum Physics",
    author: "0x1234567890123456789012345678901234567890",
    ipfsHash: "QmExample1",
    metadataHash: "QmMeta1",
    txHash: "0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
  },
  {
    id: "2",
    tokenId: "2",
    title: "Decentralized AI Training on Blockchain Networks",
    abstract: "A novel approach to training large language models using distributed computing resources.",
    category: "Artificial Intelligence",
    author: "0x2345678901234567890123456789012345678901",
    ipfsHash: "QmExample2",
    metadataHash: "QmMeta2",
    txHash: "0xbcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890a",
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), // 5 hours ago
  },
  {
    id: "3",
    tokenId: "3",
    title: "CRISPR Gene Editing for Climate-Resilient Crops",
    abstract: "Investigating the use of CRISPR-Cas9 technology to develop climate-resilient crop varieties.",
    category: "Biotechnology",
    author: "0x3456789012345678901234567890123456789012",
    ipfsHash: "QmExample3",
    metadataHash: "QmMeta3",
    txHash: "0xcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890ab",
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
  },
]

const history: any[] = [...mockHistory]

export async function GET(request: NextRequest) {
  try {
    // Sort by timestamp, newest first
    const sorted = [...history].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())

    return NextResponse.json({
      success: true,
      data: sorted,
      count: sorted.length,
    })
  } catch (error) {
    console.error("Error fetching history:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch history",
      },
      { status: 500 },
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { tokenId, title, abstract, category, author, ipfsHash, metadataHash, txHash } = body

    const newEntry = {
      id: Date.now().toString(),
      tokenId: tokenId || history.length + 1,
      title,
      abstract,
      category,
      author,
      ipfsHash,
      metadataHash,
      txHash,
      timestamp: new Date().toISOString(),
    }

    history.unshift(newEntry) // Add to beginning for newest first

    return NextResponse.json({
      success: true,
      data: newEntry,
    })
  } catch (error) {
    console.error("Error adding history entry:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to add history entry",
      },
      { status: 500 },
    )
  }
}
