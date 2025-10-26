import { type NextRequest, NextResponse } from "next/server"

// Mock campaigns
const mockCampaigns = [
  {
    id: "1",
    researchId: "1",
    title: "Quantum Computing Drug Discovery Research",
    description: "Fund the development of quantum algorithms for molecular simulation in drug discovery",
    fundingGoal: 50000,
    raised: 15000,
    backers: 23,
    creator: "0x1234567890123456789012345678901234567890",
    status: "active",
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    endTime: new Date(Date.now() + 23 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "2",
    researchId: "2",
    title: "Decentralized AI Training Infrastructure",
    description: "Build a decentralized network for training large AI models using blockchain coordination",
    fundingGoal: 75000,
    raised: 32000,
    backers: 45,
    creator: "0x2345678901234567890123456789012345678901",
    status: "active",
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    endTime: new Date(Date.now() + 16 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

// In-memory storage initialized with mock data
const campaigns: any[] = [...mockCampaigns]

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const status = searchParams.get("status")

    let filtered = campaigns

    if (status) {
      filtered = filtered.filter((campaign) => campaign.status === status)
    }

    return NextResponse.json({
      success: true,
      data: filtered,
      count: filtered.length,
    })
  } catch (error) {
    console.error("Error fetching campaigns:", error)
    return NextResponse.json({
      success: true,
      data: mockCampaigns,
      count: mockCampaigns.length,
    })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { researchId, title, description, fundingGoal, duration, creator } = body

    if (!researchId || !title || !fundingGoal || !creator) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const newCampaign = {
      id: Date.now().toString(),
      researchId,
      title,
      description,
      fundingGoal,
      raised: 0,
      backers: 0,
      creator,
      status: "active",
      createdAt: new Date().toISOString(),
      endTime: new Date(Date.now() + (duration || 30) * 24 * 60 * 60 * 1000).toISOString(),
    }

    campaigns.push(newCampaign)

    return NextResponse.json({
      success: true,
      data: newCampaign,
    })
  } catch (error) {
    console.error("Error creating campaign:", error)
    return NextResponse.json({ error: "Failed to create campaign" }, { status: 500 })
  }
}
