import { NextResponse } from "next/server";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const hour = 60 * 60 * 1000;
const perAddress = 3;
const perSite = 20;
const byAddress = new Map<string, number[]>();
const siteHits: number[] = [];

function recent(times: number[], now: number) {
  return times.filter((time) => now - time < hour);
}

function limited(address: string) {
  const now = Date.now();
  const own = recent(byAddress.get(address) ?? [], now);
  const all = recent(siteHits, now);
  siteHits.length = 0;
  siteHits.push(...all);
  if (own.length >= perAddress || all.length >= perSite) {
    byAddress.set(address, own);
    return true;
  }
  own.push(now);
  siteHits.push(now);
  byAddress.set(address, own);
  return false;
}

function caller(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || "unknown";
}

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
  if (limited(caller(request))) {
    return NextResponse.json({ ok: false, code: "limited" }, { status: 429 });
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

  const to = process.env.ARTIST_EMAIL;
  const key = process.env.RESEND_API_KEY;
  if (!to || !key) return NextResponse.json({ ok: false, code: "unconfigured" }, { status: 503 });

  const from = process.env.RESEND_FROM || "Elīza Skutāne <onboarding@resend.dev>";
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `Ziņa no vietnes — ${name}`,
      text: `${name} <${email}>\n\n${message}`,
    }),
  });
  if (!res.ok) return NextResponse.json({ ok: false, code: "failed" }, { status: 502 });
  return NextResponse.json({ ok: true });
}
