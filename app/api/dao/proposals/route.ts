import { type NextRequest, NextResponse } from "next/server"

// In-memory storage (replace with database)
const mockProposals = [
  {
    id: "1",
    daoId: "quantum-research-dao",
    title: "Increase Research Grant Pool by 20%",
    description:
      "Proposal to allocate additional funds to the research grant pool to support more projects in quantum computing and AI research.",
    proposer: "0x1234567890123456789012345678901234567890",
    targets: [],
    values: [],
    calldatas: [],
    votesFor: 1250,
    votesAgainst: 340,
    status: "active",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    endTime: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "2",
    daoId: "biotech-dao",
    title: "Establish Peer Review Committee",
    description:
      "Create a dedicated committee of 7 members to oversee the peer review process for all submitted research papers.",
    proposer: "0x2345678901234567890123456789012345678901",
    targets: [],
    values: [],
    calldatas: [],
    votesFor: 890,
    votesAgainst: 120,
    status: "active",
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    endTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

const proposals: any[] = [...mockProposals]

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const daoId = searchParams.get("daoId")
    const status = searchParams.get("status")

    let filtered = proposals

    if (daoId) {
      filtered = filtered.filter((proposal) => proposal.daoId === daoId)
    }

    if (status) {
      filtered = filtered.filter((proposal) => proposal.status === status)
    }

    return NextResponse.json({
      success: true,
      data: filtered,
      count: filtered.length,
    })
  } catch (error) {
    return NextResponse.json({
      success: true,
      data: mockProposals,
      count: mockProposals.length,
    })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { daoId, title, description, proposer, targets, values, calldatas } = body

    if (!daoId || !title || !description || !proposer) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const newProposal = {
      id: Date.now().toString(),
      daoId,
      title,
      description,
      proposer,
      targets: targets || [],
      values: values || [],
      calldatas: calldatas || [],
      votesFor: 0,
      votesAgainst: 0,
      status: "active",
      createdAt: new Date().toISOString(),
      endTime: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days
    }

    proposals.push(newProposal)

    return NextResponse.json({
      success: true,
      data: newProposal,
    })
  } catch (error) {
    console.error("Error creating proposal:", error)
    return NextResponse.json({ error: "Failed to create proposal" }, { status: 500 })
  }
}
