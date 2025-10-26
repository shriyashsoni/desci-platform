import { type NextRequest, NextResponse } from "next/server"

// Semantic search implementation
function semanticSearch(query: string, documents: any[], fields: string[] = ["title", "abstract"]) {
  const queryLower = query.toLowerCase()
  const queryWords = queryLower.split(/\s+/).filter((w) => w.length > 2)

  const results = documents
    .map((doc) => {
      let score = 0

      // Search in specified fields
      fields.forEach((field) => {
        const fieldValue = doc[field]?.toLowerCase() || ""

        // Exact phrase match (highest score)
        if (fieldValue.includes(queryLower)) {
          score += 10
        }

        // Individual word matches
        queryWords.forEach((word) => {
          if (fieldValue.includes(word)) {
            score += 2
          }
        })

        // Keyword matches (if available)
        if (doc.keywords && Array.isArray(doc.keywords)) {
          doc.keywords.forEach((keyword: string) => {
            if (keyword.toLowerCase().includes(queryLower)) {
              score += 5
            }
            queryWords.forEach((word) => {
              if (keyword.toLowerCase().includes(word)) {
                score += 3
              }
            })
          })
        }
      })

      return {
        ...doc,
        searchScore: score,
      }
    })
    .filter((doc) => doc.searchScore > 0)
    .sort((a, b) => b.searchScore - a.searchScore)

  return results
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { query, documents, fields, limit } = body

    if (!query || !documents) {
      return NextResponse.json({ error: "Missing query or documents" }, { status: 400 })
    }

    const results = semanticSearch(query, documents, fields)
    const limitedResults = limit ? results.slice(0, limit) : results

    return NextResponse.json({
      success: true,
      data: limitedResults,
      count: limitedResults.length,
      totalMatches: results.length,
    })
  } catch (error) {
    console.error("Error performing semantic search:", error)
    return NextResponse.json(
      { error: "Failed to perform search", details: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 },
    )
  }
}
