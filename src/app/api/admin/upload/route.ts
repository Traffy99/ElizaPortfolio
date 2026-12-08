import { NextResponse } from "next/server";
import { saveImage } from "@/lib/content";

export async function POST(request: Request) {
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin" && site !== "none") {
    return NextResponse.json({ ok: false }, { status: 403 });
  }
  const form = await request.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return NextResponse.json({ ok: false }, { status: 400 });
  if (file.size > 8_000_000) return NextResponse.json({ ok: false }, { status: 400 });
  try {
    const bytes = Buffer.from(await file.arrayBuffer());
    const path = saveImage(file.name || "bilde.jpg", bytes);
    return NextResponse.json({ ok: true, path });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
