export type Category = {
  id: string;
  lv: string;
  en: string;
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

export type Site = {
  artist: Artist;
  categories: Category[];
  works: Work[];
  shows: Show[];
  hero: string[];
};

export type GalleryTab = string;

export function formatPrice(price: number | null): string {
  return price == null ? "€[—]" : `€${price}`;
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
  return site.shows.find((show) => show.current) ?? site.shows[0];
}

export function similarWorks(site: Site, work: Work): Work[] {
  const byId = new Map(site.works.map((item) => [item.id, item]));
  const linked = work.similar.map((id) => byId.get(id)).filter((item): item is Work => Boolean(item));
  if (linked.length > 0) return linked;
  return site.works.filter((item) => item.id !== work.id && item.cat === work.cat).slice(0, 4);
}

export function workTitle(work: Work, lang: "lv" | "en"): string {
  return lang === "en" ? work.titleEn : work.title;
}

export function showTitle(show: Show, lang: "lv" | "en"): string {
  return lang === "en" ? show.titleEn : show.title;
}
