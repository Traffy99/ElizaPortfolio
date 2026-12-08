import { NextResponse } from "next/server";
import path from "path";
import fs from "fs";
import { saveImage } from "@/lib/content";
import { paintingVersions } from "@/lib/pictures";
import { requireEditor } from "@/lib/editor-auth";

export async function POST(request: Request) {
  const editor = await requireEditor(request);
  if (editor instanceof Response) return editor;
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
