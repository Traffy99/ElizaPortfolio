import sharp, { type Sharp } from "sharp";
import fs from "fs";
import path from "path";

const logoPath = path.join(process.cwd(), "public", "logo", "primary.png");

async function tintedLogo(width: number, shade: number, opacity: number): Promise<Buffer> {
  const resized = await sharp(logoPath).resize({ width }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const data = resized.data;
  for (let i = 0; i < data.length; i += 4) {
    data[i] = shade;
    data[i + 1] = shade;
    data[i + 2] = shade;
    data[i + 3] = Math.round(data[i + 3] * opacity);
  }
  return sharp(data, { raw: { width: resized.info.width, height: resized.info.height, channels: 4 } }).png().toBuffer();
}

// One logo in the bottom-right corner. Its width follows the painting's area
// rather than its width, so tall, square and wide works get a similar-looking
// mark; it never takes more than a third of the width. The mark is white on
// dark corners and dark on light ones, where white at 30% would vanish.
async function watermark(image: Sharp): Promise<Sharp> {
  const meta = await image.clone().metadata();
  const width = meta.width || 1;
  const height = meta.height || 1;
  const logoW = Math.max(1, Math.round(Math.min(Math.sqrt(width * height) * 0.24, width / 3)));
  const logoH = Math.max(1, Math.round((logoW * 389) / 941));
  const margin = Math.round(Math.min(width, height) * 0.035);
  const left = Math.max(0, width - logoW - margin);
  const top = Math.max(0, height - logoH - margin);
  const corner = await image
    .clone()
    .extract({ left, top, width: Math.min(logoW, width - left), height: Math.min(logoH, height - top) })
    .greyscale()
    .stats();
  const light = corner.channels[0].mean > 150;
  const logo = await tintedLogo(logoW, light ? 20 : 255, 0.3);
  return image.composite([{ input: logo, left, top }]);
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
  const mid = await (await watermark(sharp(await sharp(bytes, { failOn: "none" }).rotate().resize({ width: 1280, height: 1280, fit: "inside", withoutEnlargement: true }).toBuffer())))
    .jpeg({ quality: 78, mozjpeg: true })
    .toBuffer();
  const full = await (await watermark(sharp(await sharp(bytes, { failOn: "none" }).rotate().resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true }).toBuffer())))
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
