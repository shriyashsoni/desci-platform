import { type NextRequest, NextResponse } from "next/server"

// Mock user profiles
const profiles = new Map()

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const address = searchParams.get("address")

    if (!address) {
      return NextResponse.json({ error: "Missing wallet address" }, { status: 400 })
    }

    const profile = profiles.get(address) || {
      address,
      researchCount: 0,
      daoMemberships: 0,
      fundingReceived: 0,
      totalViews: 0,
      reputation: 0,
      joinedAt: new Date().toISOString(),
    }

    return NextResponse.json({
      success: true,
      data: profile,
    })
  } catch (error) {
    console.error("Error fetching profile:", error)
    return NextResponse.json({ error: "Failed to fetch profile" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json()
    const { address, ...updates } = body

    if (!address) {
      return NextResponse.json({ error: "Missing wallet address" }, { status: 400 })
    }

    const currentProfile = profiles.get(address) || { address }
    const updatedProfile = {
      ...currentProfile,
      ...updates,
      updatedAt: new Date().toISOString(),
    }

    profiles.set(address, updatedProfile)

    return NextResponse.json({
      success: true,
      data: updatedProfile,
    })
  } catch (error) {
    console.error("Error updating profile:", error)
    return NextResponse.json({ error: "Failed to update profile" }, { status: 500 })
  }
}
