import { NextResponse } from "next/server";
import { listImages, readSite, writeSite } from "@/lib/content";

function allowed(request: Request): boolean {
  const site = request.headers.get("sec-fetch-site");
  return !site || site === "same-origin" || site === "none";
}

export async function GET() {
  return NextResponse.json({ site: readSite(), images: listImages() });
}

export async function POST(request: Request) {
  if (!allowed(request)) return NextResponse.json({ ok: false }, { status: 403 });
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  try {
    const site = writeSite(body);
    return NextResponse.json({ ok: true, site });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
