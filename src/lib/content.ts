import "server-only";
import fs from "fs";
import path from "path";
import type { Block, Category, Company, Home, Show, Site, Step, Work } from "@/lib/site";

const file = path.join(process.cwd(), "content", "site.json");
const draftFile = path.join(process.cwd(), "content", "draft.json");
const imageDir = path.join(process.cwd(), "public", "img");
const idRe = /^[a-z0-9-]{1,48}$/;
const imgRe = /^\/img\/(?:sm\/|mid\/|full\/|plain\/)?[a-zA-Z0-9._-]+$/;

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
  const title = text(raw.title, 120);
  if (!idRe.test(id) || !categories.has(cat) || !imgRe.test(img)) return null;
  const sold = raw.sold === true;
  const price = raw.price == null || raw.price === "" ? null : Number(raw.price);
  const ar = Number(raw.ar);
  return {
    id,
    title,
    titleEn: text(raw.titleEn, 120),
    cat,
    medium: text(raw.medium, 80),
    mediumEn: text(raw.mediumEn, 80),
    size: text(raw.size, 80),
    year: text(raw.year, 40),
    text: text(raw.text, 2000),
    textEn: text(raw.textEn, 2000),
    price: price == null || !Number.isFinite(price) || price < 0 ? null : Math.round(price),
    img,
    ar: Number.isFinite(ar) && ar > 0.2 && ar < 4 ? ar : 0.8,
    sold,
    ...(raw.fresh === true ? { fresh: true } : {}),
    ...(raw.shown === false ? { shown: false } : {}),
    similar: Array.isArray(raw.similar) ? raw.similar.filter((item): item is string => typeof item === "string").slice(0, 24) : [],
  };
}

function mapLink(value: unknown): string {
  const href = text(value, 500);
  if (!href) return "";
  try {
    const url = new URL(href);
    if (url.protocol !== "https:" && url.protocol !== "http:") return "";
    return url.toString();
  } catch {
    return "";
  }
}

function showOf(value: unknown): Show | null {
  if (!value || typeof value !== "object") return null;
  const raw = value as Record<string, unknown>;
  const id = text(raw.id, 48);
  if (!idRe.test(id)) return null;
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
    map: mapLink(raw.map),
    img: imgRe.test(text(raw.img, 180)) ? text(raw.img, 180) : "/img/plain/placeholder.png",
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
    for (const item of raw.categories.slice(0, 40)) {
      if (!item || typeof item !== "object") continue;
      const row = item as Record<string, unknown>;
      const id = text(row.id, 48);
      if (!idRe.test(id) || seenCats.has(id)) continue;
      seenCats.add(id);
      const img = text(row.img, 180);
      categories.push({ id, lv: text(row.lv, 60) || id, en: text(row.en, 60) || id, img: imgRe.test(img) ? img : "" });
    }
  }
  if (categories.length === 0) return null;
  const catIds = new Set(categories.map((item) => item.id));
  const works: Work[] = [];
  const seenWorks = new Set<string>();
  if (Array.isArray(raw.works)) {
    for (const item of raw.works.slice(0, 1000)) {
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
    for (const item of raw.shows.slice(0, 300)) {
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
  const hero = idList(raw.hero, seenWorks);
  const newest = idList(raw.newest, seenWorks);
  return {
    artist: {
      name: text(artistRaw.name, 80) || "Elīza Skutāne",
      email: text(artistRaw.email, 120),
      phone: text(artistRaw.phone, 40),
      instagram: text(artistRaw.instagram, 200),
      facebook: text(artistRaw.facebook, 200),
    },
    company: companyOf(raw.company),
    categories,
    works,
    shows,
    hero,
    newest: newest.length > 0 || Array.isArray(raw.newest) ? newest : works.map((work) => work.id),
    offers: blocksOf(raw.offers),
    business: blocksOf(raw.business),
    home: homeOf(raw.home),
  };
}

function idList(value: unknown, seen: Set<string>): string[] {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((id): id is string => typeof id === "string" && seen.has(id)))].slice(0, 200);
}

function localPath(value: unknown): string {
  const href = text(value, 140);
  if (!/^\/(?![\/\\])/.test(href) || /[\\\s]|\.\.|\/\//.test(href)) return "/";
  return href;
}

function blocksOf(value: unknown): Block[] {
  if (!Array.isArray(value)) return [];
  const blocks: Block[] = [];
  const seen = new Set<string>();
  for (const item of value.slice(0, 24)) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    const id = text(row.id, 48);
    const img = text(row.img, 180);
    if (!idRe.test(id) || seen.has(id) || !imgRe.test(img)) continue;
    seen.add(id);
    const photos = Array.isArray(row.photos)
      ? [...new Set(row.photos.filter((item): item is string => typeof item === "string" && imgRe.test(item)))].slice(0, 12)
      : [];
    blocks.push({
      id,
      title: text(row.title, 120),
      titleEn: text(row.titleEn, 120),
      text: text(row.text, 400),
      textEn: text(row.textEn, 400),
      story: text(row.story, 2000),
      storyEn: text(row.storyEn, 2000),
      photos,
      img,
      href: localPath(row.href),
    });
  }
  return blocks;
}

function stepsOf(value: unknown): Step[] {
  const rows = Array.isArray(value) ? value : [];
  return [0, 1, 2].map((index) => {
    const row = rows[index] && typeof rows[index] === "object" ? (rows[index] as Record<string, unknown>) : {};
    return {
      title: text(row.title, 80),
      titleEn: text(row.titleEn, 80),
      text: text(row.text, 240),
      textEn: text(row.textEn, 240),
    };
  });
}

function companyOf(value: unknown): Company {
  const row = value && typeof value === "object" ? (value as Record<string, unknown>) : {};
  return {
    legalName: text(row.legalName, 160),
    regNo: text(row.regNo, 40),
    vatNo: text(row.vatNo, 40),
    address: text(row.address, 240),
    bank: text(row.bank, 120),
    iban: text(row.iban, 40),
    swift: text(row.swift, 20),
    shipArea: text(row.shipArea, 400),
    shipAreaEn: text(row.shipAreaEn, 400),
    shipCost: text(row.shipCost, 400),
    shipCostEn: text(row.shipCostEn, 400),
    shipTime: text(row.shipTime, 200),
    shipTimeEn: text(row.shipTimeEn, 200),
    pickup: text(row.pickup, 400),
    pickupEn: text(row.pickupEn, 400),
  };
}

function homeOf(value: unknown): Home {
  const row = value && typeof value === "object" ? (value as Record<string, unknown>) : {};
  const portrait = text(row.portrait, 180);
  return {
    eyebrow: text(row.eyebrow, 120),
    eyebrowEn: text(row.eyebrowEn, 120),
    lead: text(row.lead, 400),
    leadEn: text(row.leadEn, 400),
    title: text(row.title, 160),
    titleEn: text(row.titleEn, 160),
    about: text(row.about, 2000),
    aboutEn: text(row.aboutEn, 2000),
    quote: text(row.quote, 400),
    quoteEn: text(row.quoteEn, 400),
    portrait: imgRe.test(portrait) ? portrait : "/img/plain/eliza.jpg",
    commissionTitle: text(row.commissionTitle, 160),
    commissionTitleEn: text(row.commissionTitleEn, 160),
    commissionLead: text(row.commissionLead, 400),
    commissionLeadEn: text(row.commissionLeadEn, 400),
    steps: stepsOf(row.steps),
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

function writeJson(target: string, site: Site) {
  fs.mkdirSync(path.dirname(target), { recursive: true });
  const tmp = `${target}.tmp`;
  fs.writeFileSync(tmp, `${JSON.stringify(site, null, 2)}\n`);
  fs.renameSync(tmp, target);
}

export function writeSite(value: unknown): Site {
  const site = normalizeSite(value);
  if (!site) throw new Error("invalid");
  writeJson(file, site);
  cache = { mtime: fs.statSync(file).mtimeMs, site };
  return site;
}

export function readDraft(): Site {
  if (!fs.existsSync(draftFile)) return readSite();
  try {
    const site = normalizeSite(JSON.parse(fs.readFileSync(draftFile, "utf8")));
    return site ?? readSite();
  } catch {
    return readSite();
  }
}

export function draftIsPublished(site: Site): boolean {
  return JSON.stringify(site) === JSON.stringify(readSite());
}

export function writeDraft(value: unknown): { site: Site; published: boolean } {
  const site = normalizeSite(value);
  if (!site) throw new Error("invalid");
  writeJson(draftFile, site);
  return { site, published: draftIsPublished(site) };
}

export function publishSite(value: unknown): Site {
  const site = normalizeSite(value);
  if (!site || site.works.some((work) => !work.title.trim() || !work.img)) throw new Error("invalid");
  const live = writeSite(site);
  writeJson(draftFile, live);
  return live;
}

export function getWork(id: string): Work | undefined {
  return readSite().works.find((work) => work.id === id);
}

// Pictures live only as clean thumbnails (sm) and watermarked copies (mid,
// full); the originals are kept outside public/. plain/ holds the few images
// that are not paintings and are served as they are.
export function listImages(): string[] {
  const list = (folder: string) => {
    const dir = path.join(imageDir, folder);
    if (!fs.existsSync(dir)) return [];
    return fs
      .readdirSync(dir)
      .filter((name) => /\.(jpe?g|png|webp|gif)$/i.test(name) && !name.includes(".."))
      .sort()
      .map((name) => `/img/${folder}/${name}`);
  };
  return [...list("sm"), ...list("plain")];
}

export function saveImage(name: string, bytes: Buffer): string {
  const base = path.basename(name).toLowerCase().replace(/[^a-z0-9.]+/g, "-").replace(/-+/g, "-");
  const match = base.match(/\.(jpe?g|png|webp|gif)$/);
  if (!match) throw new Error("type");
  const stem = base.slice(0, -match[0].length).replace(/[^a-z0-9-]/g, "").slice(0, 40) || "bilde";
  const ext = match[0] === ".jpeg" ? ".jpg" : match[0];
  const dir = path.join(imageDir, "sm");
  let filename = `${stem}${ext}`;
  fs.mkdirSync(dir, { recursive: true });
  let n = 2;
  while (fs.existsSync(path.join(dir, filename)) || fs.existsSync(path.join(imageDir, "full", filename)) || fs.existsSync(path.join(imageDir, "mid", filename)) || fs.existsSync(path.join(imageDir, "sm", filename))) {
    filename = `${stem}-${n}${ext}`;
    n += 1;
  }
  fs.writeFileSync(path.join(dir, filename), bytes);
  return `/img/sm/${filename}`;
}

