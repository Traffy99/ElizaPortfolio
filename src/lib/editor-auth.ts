import "server-only";
import { NextResponse } from "next/server";

const privateJson = { "cache-control": "private, no-store" };

// The admin is open to anyone with the link; only cross-site writes are refused.
export function rejectCrossSite(request: Request): Response | null {
  const site = request.headers.get("sec-fetch-site");
  if (!site || site === "same-origin" || site === "none") return null;
  return NextResponse.json({ ok: false }, { status: 403, headers: privateJson });
}
