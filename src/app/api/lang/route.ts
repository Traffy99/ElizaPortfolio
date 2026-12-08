import { NextResponse } from "next/server";

export function GET(request: Request) {
  const url = new URL(request.url);
  const to = url.searchParams.get("to") === "en" ? "en" : "lv";
  const next = url.searchParams.get("next") ?? "/";
  const safe = next.startsWith("/") && !next.startsWith("//") ? next : "/";
  const response = NextResponse.redirect(new URL(safe, url.origin));
  response.cookies.set("es-lang", to, { path: "/", sameSite: "lax", maxAge: 60 * 60 * 24 * 365 });
  return response;
}
