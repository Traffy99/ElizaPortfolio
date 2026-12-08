import { NextResponse } from "next/server";
import { draftIsPublished, listImages, publishSite, readDraft, writeDraft } from "@/lib/content";
import { requireEditor } from "@/lib/editor-auth";

const privateJson = { "cache-control": "private, no-store" };

export async function GET(request: Request) {
  const editor = await requireEditor(request);
  if (editor instanceof Response) return editor;
  const site = readDraft();
  return NextResponse.json({ site, images: listImages(), published: draftIsPublished(site) }, { headers: privateJson });
}

export async function POST(request: Request) {
  const editor = await requireEditor(request);
  if (editor instanceof Response) return editor;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const payload = body && typeof body === "object" ? (body as { action?: unknown; site?: unknown }) : {};
  const action = payload.action === "publish" ? "publish" : payload.action === "save" ? "save" : "";
  if (!action) return NextResponse.json({ ok: false }, { status: 400 });
  try {
    if (action === "publish") {
      const site = publishSite(payload.site);
      return NextResponse.json({ ok: true, site, published: true }, { headers: privateJson });
    }
    const saved = writeDraft(payload.site);
    return NextResponse.json({ ok: true, site: saved.site, published: saved.published }, { headers: privateJson });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
