import "server-only";
import { createHmac, timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";

export const SESSION_COOKIE = "admin_session";
export const SESSION_SECONDS = 7 * 24 * 60 * 60;
const privateJson = { "cache-control": "private, no-store" };

function adminPassword(): string {
  return process.env.ADMIN_PASSWORD ?? "";
}

export function adminConfigured(): boolean {
  return adminPassword().length > 0;
}

function sign(expires: number): string {
  return createHmac("sha256", `admin-session:${adminPassword()}`).update(String(expires)).digest("base64url");
}

function same(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

export function passwordMatches(input: unknown): boolean {
  return adminConfigured() && typeof input === "string" && same(input, adminPassword());
}

export function createSession(): string {
  const expires = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
  return `${expires}.${sign(expires)}`;
}

// The signature is keyed by the password, so changing it logs everyone out.
export function sessionValid(token: string | undefined): boolean {
  if (!adminConfigured() || !token) return false;
  const [raw, signature] = token.split(".");
  const expires = Number(raw);
  if (!Number.isInteger(expires) || expires < Date.now() / 1000 || !signature) return false;
  return same(signature, sign(expires));
}

function cookieValue(request: Request, name: string): string | undefined {
  for (const part of (request.headers.get("cookie") ?? "").split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) return rest.join("=");
  }
  return undefined;
}

export function rejectCrossSite(request: Request): Response | null {
  const site = request.headers.get("sec-fetch-site");
  if (!site || site === "same-origin" || site === "none") return null;
  return NextResponse.json({ ok: false }, { status: 403, headers: privateJson });
}

export function requireAdmin(request: Request, write = true): Response | null {
  const crossSite = write ? rejectCrossSite(request) : null;
  if (crossSite) return crossSite;
  if (sessionValid(cookieValue(request, SESSION_COOKIE))) return null;
  return NextResponse.json({ ok: false }, { status: 401, headers: privateJson });
}
