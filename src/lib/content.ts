import "server-only";
import fs from "fs";
import path from "path";
import type { Category, Show, Site, Work } from "@/lib/site";

const file = path.join(process.cwd(), "content", "site.json");
const imageDir = path.join(process.cwd(), "public", "img");
const idRe = /^[a-z0-9-]{1,48}$/;
const imgRe = /^\/img\/[a-zA-Z0-9._-]+$/;

let cache: { mtime: number; site: Site } | null = null;

function text(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function workOf(value: unknown, categories: Set<string>): Work | null {
  if (!value || typeof value !== "object") return null;
  const raw = value as Record<string, unknown>;
  const id = text(raw.id, 48);
  const cat = text(raw.cat, 48);
  const img = text(raw.img, 180);
  if (!idRe.test(id) || !categories.has(cat) || !imgRe.test(img)) return null;
  const price = raw.price == null || raw.price === "" ? null : Number(raw.price);
  const ar = Number(raw.ar);
  return {
    id,
    title: text(raw.title, 120),
    titleEn: text(raw.titleEn, 120),
    cat,
    medium: text(raw.medium, 80),
    mediumEn: text(raw.mediumEn, 80),
    size: text(raw.size, 80),
    year: text(raw.year, 40),
    text: text(raw.text, 2000),
    textEn: text(raw.textEn, 2000),
    price: price != null && Number.isFinite(price) && price >= 0 ? Math.round(price) : null,
    img,
    ar: Number.isFinite(ar) && ar > 0.2 && ar < 4 ? ar : 0.8,
    sold: raw.sold === true,
    similar: Array.isArray(raw.similar) ? raw.similar.filter((item): item is string => typeof item === "string") : [],
  };
}

function showOf(value: unknown): Show | null {
  if (!value || typeof value !== "object") return null;
  const raw = value as Record<string, unknown>;
  const id = text(raw.id, 48);
  const img = text(raw.img, 180);
  if (!idRe.test(id) || !imgRe.test(img)) return null;
  return {
    id,
    title: text(raw.title, 160),
    titleEn: text(raw.titleEn, 160),
    place: text(raw.place, 160),
    placeEn: text(raw.placeEn, 160),
    text: text(raw.text, 2000),
    textEn: text(raw.textEn, 2000),
    dates: text(raw.dates, 80),
    year: text(raw.year, 40),
    img,
    current: raw.current === true,
  };
}

export function normalizeSite(value: unknown): Site | null {
  if (!value || typeof value !== "object") return null;
  const raw = value as Record<string, unknown>;
  const artistRaw = raw.artist && typeof raw.artist === "object" ? (raw.artist as Record<string, unknown>) : {};
  const categories: Category[] = [];
  const seenCats = new Set<string>();
  if (Array.isArray(raw.categories)) {
    for (const item of raw.categories) {
      if (!item || typeof item !== "object") continue;
      const row = item as Record<string, unknown>;
      const id = text(row.id, 48);
      if (!idRe.test(id) || seenCats.has(id)) continue;
      seenCats.add(id);
      categories.push({ id, lv: text(row.lv, 60) || id, en: text(row.en, 60) || id });
    }
  }
  if (categories.length === 0) return null;
  const catIds = new Set(categories.map((item) => item.id));
  const works: Work[] = [];
  const seenWorks = new Set<string>();
  if (Array.isArray(raw.works)) {
    for (const item of raw.works) {
      const work = workOf(item, catIds);
      if (!work || seenWorks.has(work.id)) continue;
      seenWorks.add(work.id);
      works.push(work);
    }
  }
  for (const work of works) {
    work.similar = [...new Set(work.similar.filter((id) => id !== work.id && seenWorks.has(id)))];
  }
  const shows: Show[] = [];
  const seenShows = new Set<string>();
  if (Array.isArray(raw.shows)) {
    for (const item of raw.shows) {
      const show = showOf(item);
      if (!show || seenShows.has(show.id)) continue;
      seenShows.add(show.id);
      shows.push(show);
    }
  }
  let marked = false;
  for (const show of shows) {
    if (show.current && !marked) marked = true;
    else show.current = false;
  }
  const hero = Array.isArray(raw.hero)
    ? [...new Set(raw.hero.filter((id): id is string => typeof id === "string" && seenWorks.has(id)))]
    : [];
  return {
    artist: {
      name: text(artistRaw.name, 80) || "Elīza Skutāne",
      email: text(artistRaw.email, 120),
      phone: text(artistRaw.phone, 40),
      instagram: text(artistRaw.instagram, 200),
      facebook: text(artistRaw.facebook, 200),
    },
    categories,
    works,
    shows,
    hero,
  };
}

export function readSite(): Site {
  const stat = fs.statSync(file);
  if (cache && cache.mtime === stat.mtimeMs) return cache.site;
  const site = normalizeSite(JSON.parse(fs.readFileSync(file, "utf8")));
  if (!site) throw new Error("content/site.json is not valid");
  cache = { mtime: stat.mtimeMs, site };
  return site;
}

export function writeSite(value: unknown): Site {
  const site = normalizeSite(value);
  if (!site) throw new Error("invalid");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const next = `${JSON.stringify(site, null, 2)}\n`;
  const tmp = `${file}.tmp`;
  fs.writeFileSync(tmp, next);
  fs.renameSync(tmp, file);
  cache = { mtime: fs.statSync(file).mtimeMs, site };
  return site;
}

export function getWork(id: string): Work | undefined {
  return readSite().works.find((work) => work.id === id);
}

export function listImages(): string[] {
  if (!fs.existsSync(imageDir)) return [];
  return fs
    .readdirSync(imageDir)
    .filter((name) => /\.(jpe?g|png|webp|gif)$/i.test(name) && !name.includes(".."))
    .sort()
    .map((name) => `/img/${name}`);
}

export function saveImage(name: string, bytes: Buffer): string {
  const base = path.basename(name).toLowerCase().replace(/[^a-z0-9.]+/g, "-").replace(/-+/g, "-");
  const match = base.match(/\.(jpe?g|png|webp|gif)$/);
  if (!match) throw new Error("type");
  const stem = base.slice(0, -match[0].length).replace(/[^a-z0-9-]/g, "").slice(0, 40) || "bilde";
  let filename = `${stem}${match[0] === ".jpeg" ? ".jpg" : match[0]}`;
  fs.mkdirSync(imageDir, { recursive: true });
  let n = 2;
  while (fs.existsSync(path.join(imageDir, filename))) {
    filename = `${stem}-${n}${path.extname(filename)}`;
    n += 1;
  }
  fs.writeFileSync(path.join(imageDir, filename), bytes);
  return `/img/${filename}`;
}
