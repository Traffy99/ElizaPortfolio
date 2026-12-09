import { NextResponse } from "next/server";
import { SESSION_COOKIE, SESSION_SECONDS, createSession, passwordMatches, rejectCrossSite } from "@/lib/editor-auth";

const privateJson = { "cache-control": "private, no-store" };
const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILURES = 10;
const failures = new Map<string, { count: number; since: number }>();

function clientKey(request: Request): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "local";
}

function tooMany(key: string): boolean {
  const entry = failures.get(key);
  if (!entry) return false;
  if (Date.now() - entry.since > WINDOW_MS) {
    failures.delete(key);
    return false;
  }
  return entry.count >= MAX_FAILURES;
}

function recordFailure(key: string) {
  const entry = failures.get(key);
  if (!entry || Date.now() - entry.since > WINDOW_MS) failures.set(key, { count: 1, since: Date.now() });
  else entry.count += 1;
  if (failures.size > 5000) failures.clear();
}

export async function POST(request: Request) {
  const rejected = rejectCrossSite(request);
  if (rejected) return rejected;
  const key = clientKey(request);
  if (tooMany(key)) return NextResponse.json({ ok: false, error: "wait" }, { status: 429, headers: privateJson });
  let password: unknown;
  try {
    password = ((await request.json()) as { password?: unknown })?.password;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400, headers: privateJson });
  }
  if (!passwordMatches(password)) {
    recordFailure(key);
    return NextResponse.json({ ok: false, error: "wrong" }, { status: 401, headers: privateJson });
  }
  failures.delete(key);
  const response = NextResponse.json({ ok: true }, { headers: privateJson });
  response.cookies.set(SESSION_COOKIE, createSession(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_SECONDS,
  });
  return response;
}

export async function DELETE(request: Request) {
  const rejected = rejectCrossSite(request);
  if (rejected) return rejected;
  const response = NextResponse.json({ ok: true }, { headers: privateJson });
  response.cookies.set(SESSION_COOKIE, "", { httpOnly: true, sameSite: "lax", path: "/", maxAge: 0 });
  return response;
}
