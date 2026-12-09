export type Category = {
  id: string;
  lv: string;
  en: string;
  img: string;
};

export type Work = {
  id: string;
  title: string;
  titleEn: string;
  cat: string;
  medium: string;
  mediumEn: string;
  size: string;
  year: string;
  text: string;
  textEn: string;
  price: number | null;
  img: string;
  ar: number;
  sold?: boolean;
  fresh?: boolean;
  shown?: boolean;
  similar: string[];
};

export type Show = {
  id: string;
  title: string;
  titleEn: string;
  place: string;
  placeEn: string;
  text: string;
  textEn: string;
  dates: string;
  year: string;
  map: string;
  img: string;
  current: boolean;
};

export type Artist = {
  name: string;
  email: string;
  phone: string;
  instagram: string;
  facebook: string;
};

export type Company = {
  legalName: string;
  regNo: string;
  vatNo: string;
  address: string;
  bank: string;
  iban: string;
  swift: string;
  shipArea: string;
  shipAreaEn: string;
  shipCost: string;
  shipCostEn: string;
  shipTime: string;
  shipTimeEn: string;
  pickup: string;
  pickupEn: string;
};

export type Step = {
  title: string;
  titleEn: string;
  text: string;
  textEn: string;
};

export type Block = {
  id: string;
  title: string;
  titleEn: string;
  text: string;
  textEn: string;
  story: string;
  storyEn: string;
  photos: string[];
  img: string;
  href: string;
};

export type Home = {
  eyebrow: string;
  eyebrowEn: string;
  lead: string;
  leadEn: string;
  title: string;
  titleEn: string;
  about: string;
  aboutEn: string;
  quote: string;
  quoteEn: string;
  portrait: string;
  commissionTitle: string;
  commissionTitleEn: string;
  commissionLead: string;
  commissionLeadEn: string;
  steps: Step[];
};

export type Site = {
  artist: Artist;
  company: Company;
  categories: Category[];
  works: Work[];
  shows: Show[];
  hero: string[];
  newest: string[];
  offers: Block[];
  business: Block[];
  home: Home;
};

export type GalleryTab = string;

export function formatPrice(price: number | null): string {
  return price == null ? "" : `€${price}`;
}

function imageName(src: string): string {
  if (src.startsWith("/img/plain/")) return "";
  const name = src.split("/").pop() ?? "";
  return /^[a-zA-Z0-9._-]+$/.test(name) ? name : "";
}

export function thumbImage(src: string): string {
  const name = imageName(src);
  return name ? `/img/sm/${name}` : src;
}

export function midImage(src: string): string {
  const name = imageName(src);
  return name ? `/img/mid/${name}` : src;
}

export function fullImage(src: string): string {
  const name = imageName(src);
  return name ? `/img/full/${name}` : src;
}

export function isShown(work: Work): boolean {
  return work.shown !== false;
}

export function canBuy(work: Work): boolean {
  return work.sold !== true && work.price != null;
}

export function line(parts: Array<string | null | undefined | false>): string {
  return parts.map((part) => (typeof part === "string" ? part.trim() : "")).filter(Boolean).join(" · ");
}

export function galleryTab(value: string | undefined, ids: string[]): string {
  if (value && ids.includes(value)) return value;
  return "visi";
}

export function categoryName(categories: Category[], id: string, lang: "lv" | "en"): string {
  const category = categories.find((item) => item.id === id);
  if (!category) return id;
  return lang === "en" ? category.en : category.lv;
}

export function currentShow(site: Site): Show | undefined {
  return site.shows.find((show) => show.current);
}

export function pastShows(site: Site): Show[] {
  const now = currentShow(site);
  return site.shows.filter((show) => show.id !== now?.id);
}

export function similarWorks(site: Site, work: Work): Work[] {
  const byId = new Map(site.works.map((item) => [item.id, item]));
  return work.similar.map((id) => byId.get(id)).filter((item): item is Work => item != null).filter(isShown);
}

export function workTitle(work: Work, lang: "lv" | "en"): string {
  return pick(work.title, work.titleEn, lang);
}

export function showTitle(show: Show, lang: "lv" | "en"): string {
  return lang === "en" ? show.titleEn : show.title;
}

export function pick(lv: string, en: string, lang: "lv" | "en"): string {
  const primary = lang === "en" ? en : lv;
  const other = lang === "en" ? lv : en;
  return primary.trim() || other.trim();
}

export function neighbourWorks(site: Site, work: Work): { prev: Work | null; next: Work | null } {
  const shown = site.works.filter(isShown);
  const index = shown.findIndex((item) => item.id === work.id);
  if (index < 0 || shown.length < 2) return { prev: null, next: null };
  return {
    prev: shown[(index - 1 + shown.length) % shown.length],
    next: shown[(index + 1) % shown.length],
  };
}

export function orderedWorks(works: Work[], ids: string[]): Work[] {
  const byId = new Map(works.map((work) => [work.id, work]));
  return ids.map((id) => byId.get(id)).filter((work): work is Work => Boolean(work));
}
