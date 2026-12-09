import { NextResponse } from "next/server";

function safeNext(next: string, origin: string): string {
  if (!next.startsWith("/") || next.startsWith("//") || next.includes("\\") || /%5c/i.test(next)) return "/";
  try {
    const parsed = new URL(next, origin);
    if (parsed.origin !== new URL(origin).origin) return "/";
    const path = decodeURIComponent(parsed.pathname);
    if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return "/";
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return "/";
  }
}

export function GET(request: Request) {
  const url = new URL(request.url);
  const to = url.searchParams.get("to") === "en" ? "en" : "lv";
  const next = url.searchParams.get("next") ?? "/";
  const response = new NextResponse(null, { status: 303, headers: { Location: safeNext(next, url.origin), "Cache-Control": "no-store" } });
  response.cookies.set("es-lang", to, { path: "/", sameSite: "lax", maxAge: 60 * 60 * 24 * 365 });
  return response;
}
