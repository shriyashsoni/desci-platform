import { type NextRequest, NextResponse } from "next/server"
import { recommendSimilarResearch, recommendResearchForUser } from "@/lib/ai-recommendations"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { type, targetPaper, userProfile, allPapers, limit } = body

    if (!type || !allPapers) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    let recommendations

    if (type === "similar" && targetPaper) {
      recommendations = recommendSimilarResearch(targetPaper, allPapers, limit || 5)
    } else if (type === "personalized" && userProfile) {
      recommendations = recommendResearchForUser(userProfile, allPapers, limit || 10)
    } else {
      return NextResponse.json({ error: "Invalid recommendation type or missing data" }, { status: 400 })
    }

    return NextResponse.json({
      success: true,
      data: recommendations,
      count: recommendations.length,
    })
  } catch (error) {
    console.error("Error generating recommendations:", error)
    return NextResponse.json(
      {
        error: "Failed to generate recommendations",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
