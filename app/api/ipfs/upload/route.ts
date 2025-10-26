import { type NextRequest, NextResponse } from "next/server"
import { uploadToIPFS } from "@/lib/ipfs"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    // Upload file to IPFS
    const result = await uploadToIPFS(file)

    return NextResponse.json({
      success: true,
      data: result,
    })
  } catch (error) {
    console.error("Error in IPFS upload:", error)
    return NextResponse.json(
      { error: "Failed to upload to IPFS", details: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 },
    )
  }
}
