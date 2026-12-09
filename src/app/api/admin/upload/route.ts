import { NextResponse } from "next/server";
import path from "path";
import fs from "fs";
import { listImages, saveImage } from "@/lib/content";
import { paintingVersions } from "@/lib/pictures";
import { requireAdmin } from "@/lib/editor-auth";

const MAX_IMAGES = 1500;

export async function POST(request: Request) {
  const denied = requireAdmin(request);
  if (denied) return denied;
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > 8_500_000) return NextResponse.json({ ok: false }, { status: 413 });
  if (listImages().length >= MAX_IMAGES) return NextResponse.json({ ok: false }, { status: 507 });
  const form = await request.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return NextResponse.json({ ok: false }, { status: 400 });
  if (file.size > 8_000_000) return NextResponse.json({ ok: false }, { status: 400 });
  try {
    const bytes = Buffer.from(await file.arrayBuffer());
    const name = file.name || "bilde.jpg";
    if (form.get("kind") === "show") {
      const saved = saveImage(name, bytes);
      return NextResponse.json({ ok: true, path: saved });
    }
    const versions = await paintingVersions(bytes);
    const saved = saveImage(name.replace(/\.\w+$/, ".jpg"), versions.thumb, "sm");
    const filename = path.basename(saved);
    const root = path.join(process.cwd(), "public", "img");
    fs.mkdirSync(path.join(root, "mid"), { recursive: true });
    fs.mkdirSync(path.join(root, "full"), { recursive: true });
    fs.writeFileSync(path.join(root, "mid", filename), versions.mid);
    fs.writeFileSync(path.join(root, "full", filename), versions.full);
    return NextResponse.json({ ok: true, path: saved, ar: versions.ar });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
