import { NextResponse } from "next/server";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const site = request.headers.get("sec-fetch-site");
  const origin = request.headers.get("origin");
  if (site ? site !== "same-origin" && site !== "none" : !origin || origin === "null") {
    return NextResponse.json({ ok: false, code: "forbidden" }, { status: 403 });
  }

  let body: { name?: unknown; email?: unknown; message?: unknown; company?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, code: "invalid" }, { status: 400 });
  }
  if (typeof body.company === "string" && body.company.trim()) {
    return NextResponse.json({ ok: true });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const valid =
    name.length >= 1 &&
    name.length <= 80 &&
    email.length <= 120 &&
    emailRe.test(email) &&
    message.length >= 1 &&
    message.length <= 4000;
  if (!valid) return NextResponse.json({ ok: false, code: "invalid" }, { status: 400 });

  return NextResponse.json({ ok: true });
}
