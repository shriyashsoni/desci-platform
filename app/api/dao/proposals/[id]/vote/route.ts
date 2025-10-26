import { type NextRequest, NextResponse } from "next/server"

// Mock storage
const proposals = new Map()
const votes = new Map()

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = await request.json()
    const { voter, support, weight } = body

    if (!voter) {
      return NextResponse.json({ error: "Missing voter address" }, { status: 400 })
    }

    const voteKey = `${id}-${voter}`
    if (votes.has(voteKey)) {
      return NextResponse.json({ error: "Already voted on this proposal" }, { status: 400 })
    }

    const vote = {
      proposalId: id,
      voter,
      support,
      weight: weight || 1,
      timestamp: new Date().toISOString(),
    }

    votes.set(voteKey, vote)

    return NextResponse.json({
      success: true,
      data: vote,
    })
  } catch (error) {
    console.error("Error recording vote:", error)
    return NextResponse.json({ error: "Failed to record vote" }, { status: 500 })
  }
}
