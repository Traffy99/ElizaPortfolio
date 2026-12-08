import "server-only";
import { NextResponse } from "next/server";
import { requireIdentity, type VerifiedIdentity } from "../../cursor/identity";

export async function requireEditor(request: Request): Promise<VerifiedIdentity | Response> {
  const identity = await requireIdentity(request);
  if (identity instanceof Response) return identity;
  if (identity.kind !== "person") {
    return NextResponse.json({ ok: false }, { status: 403, headers: { "cache-control": "private, no-store" } });
  }
  return identity;
}
