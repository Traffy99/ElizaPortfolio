import "server-only";
import { NextResponse } from "next/server";
import {
  requireIdentity,
  requireTeamRole,
  type Identity,
  type VerifiedIdentity,
} from "../../cursor/identity";

const privateJson = { "cache-control": "private, no-store" };
const OWNER_USER_ID = 309540217;

export function isEditor(identity: Identity): identity is VerifiedIdentity {
  if (!identity.verified || identity.kind !== "person") return false;
  if (identity.appVisibility === "team") {
    return !(requireTeamRole(identity, ["admin", "member"]) instanceof Response);
  }
  return identity.userId === OWNER_USER_ID;
}

export async function requireEditor(request: Request): Promise<VerifiedIdentity | Response> {
  const identity = await requireIdentity(request);
  if (identity instanceof Response) return identity;
  if (isEditor(identity)) return identity;
  return NextResponse.json({ ok: false }, { status: 403, headers: privateJson });
}
