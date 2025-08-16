import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get("image") as File;

  if (!file) {
    return NextResponse.json({ error: "No image uploaded" }, { status: 400 });
  }

  const newFormData = new FormData();
  newFormData.append("file", file);

  const flaskRes = await fetch("http://localhost:5000/analyze-image", {
    method: "POST",
    body: newFormData,
  });

  const imageBuffer = await flaskRes.arrayBuffer();

  return new Response(imageBuffer, {
    status: flaskRes.status,
    headers: {
      "Content-Type": "image/jpeg",
    },
  });
}
