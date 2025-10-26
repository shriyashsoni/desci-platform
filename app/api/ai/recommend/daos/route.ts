import { type NextRequest, NextResponse } from "next/server"
import { recommendDAOs } from "@/lib/ai-recommendations"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userProfile, allDAOs, limit } = body

    if (!userProfile || !allDAOs) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const recommendations = recommendDAOs(userProfile, allDAOs, limit || 5)

    return NextResponse.json({
      success: true,
      data: recommendations,
      count: recommendations.length,
    })
  } catch (error) {
    console.error("Error generating DAO recommendations:", error)
    return NextResponse.json(
      {
        error: "Failed to generate recommendations",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
