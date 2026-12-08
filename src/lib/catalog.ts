export type { Category, GalleryTab, Show, Site, Work } from "@/lib/site";
export { categoryName, currentShow, formatPrice, galleryTab, similarWorks, showTitle, workTitle } from "@/lib/site";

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
