import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { token, chat_id, text } = await request.json()

    if (!token || !chat_id || !text) {
      return NextResponse.json({ error: "Missing required parameters" }, { status: 400 })
    }

    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id,
        text,
      }),
    })

    const data = await response.json()

    if (!response.ok || !data.ok) {
      return NextResponse.json({ error: "Failed to send message" }, { status: 400 })
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error("Send message error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
