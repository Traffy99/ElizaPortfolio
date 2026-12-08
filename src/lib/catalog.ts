export type Category = "gleznas" | "printi" | "citi";
export type GalleryTab = "visi" | Category;

export function galleryTab(value: string | undefined): GalleryTab {
  if (value === "gleznas" || value === "printi" || value === "citi") return value;
  return "visi";
}

export type Work = {
  id: string;
  title: string;
  titleEn: string;
  cat: Category;
  medium: string;
  mediumEn: string;
  size: string;
  price: number | null;
  img: string;
  ar: number;
  sold?: boolean;
};

export const WORKS: Work[] = [
  { id: "stag", title: "Rudens briedis", titleEn: "Autumn stag", cat: "gleznas", medium: "[tehnika]", mediumEn: "[medium]", size: "[izmērs]", price: 150, img: "/img/stag.jpg", ar: 0.77 },
  { id: "pelicans", title: "Pelikāni saulrietā", titleEn: "Pelicans at sunset", cat: "gleznas", medium: "[tehnika]", mediumEn: "[medium]", size: "[izmērs]", price: 140, img: "/img/pelicans.jpg", ar: 0.78 },
  { id: "chamois", title: "Kalnu kaza", titleEn: "Chamois", cat: "gleznas", medium: "[tehnika]", mediumEn: "[medium]", size: "[izmērs]", price: 150, img: "/img/chamois.jpg", ar: 0.86 },
  { id: "flamingo", title: "Flamingo", titleEn: "Flamingo", cat: "gleznas", medium: "[tehnika]", mediumEn: "[medium]", size: "[izmērs]", price: 130, img: "/img/flamingo.jpg", ar: 0.63 },
  { id: "squirrel", title: "Vāvere", titleEn: "Squirrel", cat: "gleznas", medium: "[tehnika]", mediumEn: "[medium]", size: "[izmērs]", price: 110, img: "/img/squirrel.jpg", ar: 1.37 },
  { id: "owl", title: "Guļošā pūce", titleEn: "Sleeping owl", cat: "gleznas", medium: "[tehnika]", mediumEn: "[medium]", size: "[izmērs]", price: 130, img: "/img/owl.jpg", ar: 0.78 },
  { id: "deer", title: "Stirna", titleEn: "Roe deer", cat: "gleznas", medium: "[tehnika]", mediumEn: "[medium]", size: "[izmērs]", price: 130, img: "/img/deer.jpg", ar: 0.77 },
  { id: "lowtide", title: "Bēgums", titleEn: "Low tide", cat: "gleznas", medium: "[tehnika]", mediumEn: "[medium]", size: "[izmērs]", price: 140, img: "/img/lowtide.jpg", ar: 0.52 },
  { id: "dragon", title: "Bārdainā agāma", titleEn: "Bearded dragon", cat: "gleznas", medium: "[tehnika]", mediumEn: "[medium]", size: "[izmērs]", price: 120, img: "/img/dragon.jpg", ar: 1.02 },
  { id: "cotton", title: "Spilves", titleEn: "Cottongrass", cat: "gleznas", medium: "[tehnika]", mediumEn: "[medium]", size: "[izmērs]", price: 100, img: "/img/cotton.jpg", ar: 0.76 },
  { id: "clownfish", title: "Klaunzivs", titleEn: "Clownfish", cat: "gleznas", medium: "[tehnika]", mediumEn: "[medium]", size: "[izmērs]", price: 120, img: "/img/clownfish.jpg", ar: 1.16, sold: true },
  { id: "p-stag", title: "Rudens briedis — prints", titleEn: "Autumn stag — print", cat: "printi", medium: "Prints", mediumEn: "Print", size: "[izmērs]", price: null, img: "/img/stag.jpg", ar: 0.77 },
  { id: "p-pelicans", title: "Pelikāni saulrietā — prints", titleEn: "Pelicans — print", cat: "printi", medium: "Prints", mediumEn: "Print", size: "[izmērs]", price: null, img: "/img/pelicans.jpg", ar: 0.78 },
  { id: "p-flamingo", title: "Flamingo — prints", titleEn: "Flamingo — print", cat: "printi", medium: "Prints", mediumEn: "Print", size: "[izmērs]", price: null, img: "/img/flamingo.jpg", ar: 0.63 },
  { id: "squirrels", title: "Lidvāveres", titleEn: "Flying squirrels", cat: "citi", medium: "Tuša uz kraftpapīra", mediumEn: "Ink on kraft paper", size: "[izmērs]", price: 100, img: "/img/squirrels.jpg", ar: 0.81 },
  { id: "gecko", title: "Gekons", titleEn: "Gecko", cat: "citi", medium: "Tuša uz kraftpapīra", mediumEn: "Ink on kraft paper", size: "[izmērs]", price: 100, img: "/img/gecko.jpg", ar: 1.21 },
];

export const HERO_IDS = ["stag", "pelicans", "chamois", "flamingo", "owl", "deer"];

export const THEMES = [
  ["blue", "Zils", "#0C1B33", "#E98A15"],
  ["green", "Zaļš", "#123610", "#E98A15"],
  ["burgundy", "Bordo", "#3D0C18", "#E98A15"],
  ["violet", "Violets", "#1F0318", "#E98A15"],
  ["mahogany", "Mahagonijs", "#A70013", "#FAF2A1"],
  ["deep-space", "Deep space", "#032B43", "#E98A15"],
  ["oxford", "Oxford", "#0D2C54", "#E98A15"],
  ["amber", "Amber", "#E98A15", "#0C1B33"],
  ["steel", "Steel", "#759AAB", "#0C1B33"],
] as const;

export function getWork(id: string): Work | undefined {
  return WORKS.find((work) => work.id === id);
}

export function formatPrice(price: number | null): string {
  return price == null ? "€[—]" : `€${price}`;
}
