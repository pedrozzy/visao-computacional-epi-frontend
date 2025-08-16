import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const frame = formData.get("frame") as File;

  if (!frame) {
    return new Response("No frame provided", { status: 400 });
  }

  const buffer = await frame.arrayBuffer();
  const blob = new Blob([buffer], { type: frame.type });

  const newFormData = new FormData();
  newFormData.append("frame", blob, "frame.jpg");

  const flaskRes = await fetch("http://localhost:5000/analyze-video", {
    method: "POST",
    body: newFormData,
  });

  if (!flaskRes.ok) {
    return new Response("Erro no backend Flask", { status: 500 });
  }

  const boxes = await flaskRes.json();
  return new Response(JSON.stringify(boxes), {
    headers: {
      "Content-Type": "application/json",
    },
  });
}
