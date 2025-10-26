import { type NextRequest, NextResponse } from "next/server"
import { uploadJSONToIPFS } from "@/lib/ipfs"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, abstract, authors, keywords, category, fileHash } = body

    if (!title || !abstract || !fileHash) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Create metadata object
    const metadata = {
      title,
      abstract,
      authors: authors || [],
      keywords: keywords || [],
      category,
      fileHash,
      timestamp: new Date().toISOString(),
      version: "1.0",
    }

    // Upload metadata to IPFS
    const result = await uploadJSONToIPFS(metadata)

    return NextResponse.json({
      success: true,
      data: result,
    })
  } catch (error) {
    console.error("Error uploading metadata:", error)
    return NextResponse.json(
      { error: "Failed to upload metadata", details: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 },
    )
  }
}
