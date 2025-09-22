import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { token, offset, timeout = 10 } = await request.json()

    if (!token) {
      return NextResponse.json({ error: "Token is required" }, { status: 400 })
    }

    const params = new URLSearchParams({
      timeout: timeout.toString(),
      ...(offset && { offset: offset.toString() }),
    })

    const response = await fetch(`https://api.telegram.org/bot${token}/getUpdates?${params}`)
    const data = await response.json()

    if (!response.ok || !data.ok) {
      return NextResponse.json({ error: "Failed to get updates" }, { status: 400 })
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error("Get updates error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
