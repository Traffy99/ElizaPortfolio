import sharp from "sharp";
import fs from "fs";
import path from "path";

const logoPath = path.join(process.cwd(), "public", "logo", "primary.png");

let tilePromise: Promise<Buffer> | null = null;

async function watermarkTile(): Promise<Buffer> {
  const resized = await sharp(logoPath).resize({ width: 340 }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const data = resized.data;
  for (let i = 0; i < data.length; i += 4) {
    data[i] = 255;
    data[i + 1] = 255;
    data[i + 2] = 255;
    data[i + 3] = Math.round(data[i + 3] * 0.2);
  }
  const logo = await sharp(data, { raw: { width: resized.info.width, height: resized.info.height, channels: 4 } }).png().toBuffer();
  const padX = 28;
  const padY = 22;
  return sharp({
    create: {
      width: resized.info.width + padX * 2,
      height: resized.info.height + padY * 2,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([{ input: logo, left: padX, top: padY }])
    .png()
    .toBuffer();
}

function tile(): Promise<Buffer> {
  tilePromise ??= watermarkTile();
  return tilePromise;
}

export async function paintingVersions(bytes: Buffer): Promise<{ thumb: Buffer; full: Buffer; ar: number }> {
  const meta = await sharp(bytes, { failOn: "none" }).rotate().metadata();
  const width = meta.width || 1;
  const height = meta.height || 1;
  const ar = Math.round((width / height) * 100) / 100;
  const thumb = await sharp(bytes, { failOn: "none" })
    .rotate()
    .resize({ width: 640, height: 640, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 68, mozjpeg: true })
    .toBuffer();
  const full = await sharp(bytes, { failOn: "none" })
    .rotate()
    .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
    .composite([{ input: await tile(), tile: true, blend: "over" }])
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();
  return { thumb, full, ar };
}

export async function writePaintingVersions(source: string): Promise<void> {
  const name = path.basename(source);
  const bytes = fs.readFileSync(source);
  const versions = await paintingVersions(bytes);
  const root = path.join(process.cwd(), "public", "img");
  fs.mkdirSync(path.join(root, "sm"), { recursive: true });
  fs.mkdirSync(path.join(root, "full"), { recursive: true });
  const jpg = name.replace(/\.\w+$/, ".jpg");
  fs.writeFileSync(path.join(root, "sm", jpg), versions.thumb);
  fs.writeFileSync(path.join(root, "full", jpg), versions.full);
}
