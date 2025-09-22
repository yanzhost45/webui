import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { token } = await request.json()

    if (!token) {
      return NextResponse.json({ error: "Token is required" }, { status: 400 })
    }

    const response = await fetch(`https://api.telegram.org/bot${token}/getMe`)
    const data = await response.json()

    if (!response.ok || !data.ok) {
      return NextResponse.json({ error: "Invalid bot token" }, { status: 400 })
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error("Telegram API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
