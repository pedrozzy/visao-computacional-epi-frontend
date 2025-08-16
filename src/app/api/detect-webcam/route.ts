import { NextResponse } from "next/server"

export async function GET() {
  const flaskRes = await fetch("http://localhost:5000/detect-webcam")
  const stream = flaskRes.body

  return new NextResponse(stream, {
    headers: {
      "Content-Type": "multipart/x-mixed-replace; boundary=frame",
    },
  })
}
