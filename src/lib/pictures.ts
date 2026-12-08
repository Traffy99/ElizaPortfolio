import sharp from "sharp";
import fs from "fs";
import path from "path";

const logoPath = path.join(process.cwd(), "public", "logo", "primary.png");

async function whiteLogo(width: number): Promise<Buffer> {
  const resized = await sharp(logoPath).resize({ width }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const data = resized.data;
  for (let i = 0; i < data.length; i += 4) {
    data[i] = 255;
    data[i + 1] = 255;
    data[i + 2] = 255;
    data[i + 3] = Math.round(data[i + 3] * 0.1);
  }
  return sharp(data, { raw: { width: resized.info.width, height: resized.info.height, channels: 4 } }).png().toBuffer();
}

async function watermarkTile(imageWidth: number, imageHeight: number): Promise<Buffer> {
  const logoW = Math.max(1, Math.min(imageWidth, Math.round(imageWidth * 0.72)));
  const logo = await whiteLogo(logoW);
  const logoH = (await sharp(logo).metadata()).height || 1;
  const tileH = Math.max(1, Math.min(imageHeight, logoH + Math.round(logoH * 0.28)));
  return sharp({
    create: { width: imageWidth, height: tileH, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
  })
    .composite([{ input: logo, left: Math.round((imageWidth - logoW) / 2), top: Math.max(0, Math.round((tileH - logoH) / 2)) }])
    .png()
    .toBuffer();
}

export async function paintingVersions(bytes: Buffer): Promise<{ thumb: Buffer; mid: Buffer; full: Buffer; ar: number }> {
  const meta = await sharp(bytes, { failOn: "none" }).rotate().metadata();
  const width = meta.width || 1;
  const height = meta.height || 1;
  const ar = Math.round((width / height) * 100) / 100;
  const thumb = await sharp(bytes, { failOn: "none" })
    .rotate()
    .resize({ width: 640, height: 640, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 68, mozjpeg: true })
    .toBuffer();
  const mid = await sharp(bytes, { failOn: "none" })
    .rotate()
    .resize({ width: 1280, height: 1280, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 78, mozjpeg: true })
    .toBuffer();
  const fitted = sharp(bytes, { failOn: "none" }).rotate().resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true });
  const fittedMeta = await fitted.clone().metadata();
  const full = await fitted
    .composite([{ input: await watermarkTile(fittedMeta.width || 1, fittedMeta.height || 1), tile: true, blend: "over" }])
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();
  return { thumb, mid, full, ar };
}

export async function writePaintingVersions(source: string): Promise<void> {
  const name = path.basename(source);
  const bytes = fs.readFileSync(source);
  const versions = await paintingVersions(bytes);
  const root = path.join(process.cwd(), "public", "img");
  fs.mkdirSync(path.join(root, "sm"), { recursive: true });
  fs.mkdirSync(path.join(root, "mid"), { recursive: true });
  fs.mkdirSync(path.join(root, "full"), { recursive: true });
  const jpg = name.replace(/\.\w+$/, ".jpg");
  fs.writeFileSync(path.join(root, "sm", jpg), versions.thumb);
  fs.writeFileSync(path.join(root, "mid", jpg), versions.mid);
  fs.writeFileSync(path.join(root, "full", jpg), versions.full);
}
