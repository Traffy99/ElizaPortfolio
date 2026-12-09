import sharp from "sharp";

// Builds public/logo/stacked.png from primary.png: birches scaled to the
// width of the name, and the name thinned so its strokes sit closer to the
// birch lines. Usage: node scripts/make-stacked-logo.mjs [thin-px] [out]
const thin = Number(process.argv[2] ?? 3);
const out = process.argv[3] ?? "public/logo/stacked.png";
const src = "public/logo/primary.png";
const width = 504;

const trees = await sharp(src).extract({ left: 0, top: 0, width: 941, height: 256 }).resize({ width, kernel: "lanczos3" }).png().toBuffer();
const treesHeight = (await sharp(trees).metadata()).height;

const scale = 4;
const pad = (thin + 2) * scale;
const { data, info } = await sharp(src)
  .extract({ left: 219, top: 304, width, height: 85 })
  .resize({ width: width * scale, kernel: "lanczos3" })
  .extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const w = info.width, h = info.height;
const alpha = new Uint8Array(w * h);
for (let i = 0; i < w * h; i++) alpha[i] = data[i * 4 + 3];

// Erode with an ellipse that is wide but short: the upright strokes that
// make this condensed lettering look heavy lose `thin` px per side, while
// the short horizontal parts (crossbars, macrons) lose only a fraction.
const rx = thin * scale, ry = scale;
const offsets = [];
for (let dy = -ry; dy <= ry; dy++) for (let dx = -rx; dx <= rx; dx++) if ((dx * dx) / (rx * rx) + (dy * dy) / (ry * ry) <= 1) offsets.push(dy * w + dx);
const eroded = Buffer.alloc(w * h * 4);
for (let y = ry; y < h - ry; y++) {
  for (let x = rx; x < w - rx; x++) {
    const base = y * w + x;
    let m = alpha[base];
    if (m === 0) continue;
    for (const o of offsets) { const a = alpha[base + o]; if (a < m) { m = a; if (m === 0) break; } }
    eroded[base * 4 + 3] = m;
  }
}

// The macrons over Ī and Ā are only 5 px tall in the source and vanish at
// header size, so they grow upward instead of being thinned.
const macronEnd = pad + 7 * scale, macronGrow = 3 * scale;
for (let y = pad - macronGrow; y < macronEnd; y++) {
  for (let x = 0; x < w; x++) {
    let m = 0;
    for (let dy = 0; dy <= macronGrow; dy++) {
      const yy = y + dy;
      if (yy >= pad && yy < macronEnd) m = Math.max(m, alpha[yy * w + x]);
    }
    eroded[(y * w + x) * 4 + 3] = m;
  }
}

const name = await sharp(eroded, { raw: { width: w, height: h, channels: 4 } })
  .extract({ left: pad, top: pad - macronGrow, width: width * scale, height: h - 2 * pad + macronGrow })
  .resize({ width, kernel: "lanczos3" })
  .png()
  .toBuffer();
const nameHeight = (await sharp(name).metadata()).height;

const gap = Math.round((48 * width) / 941);
await sharp({ create: { width, height: treesHeight + gap + nameHeight, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
  .composite([{ input: trees, top: 0, left: 0 }, { input: name, top: treesHeight + gap, left: 0 }])
  .png({ compressionLevel: 9 })
  .toFile(out);
console.log(out, width, treesHeight + gap + nameHeight);
