export type Aspect = "wide" | "portrait" | "square";

export type Work = {
  slug: string;
  title: string;
  year: number;
  medium: string;
  widthCm: number;
  heightCm: number;
  priceCents: number;
  story: string;
  image: string;
  aspect: Aspect;
};

export const WORKS: Work[] = [
  {
    slug: "thaw-on-the-river",
    title: "Thaw on the river",
    year: 2023,
    medium: "Oil on linen",
    widthCm: 140,
    heightCm: 90,
    priceCents: 420_000,
    story:
      "The ice has broken into plates, and the river under them is almost black. Late light sits on the far bank, the color of a peeled almond.",
    image: "/works/thaw-on-the-river.svg",
    aspect: "wide",
  },
  {
    slug: "kitchen-after-rain",
    title: "Kitchen after rain",
    year: 2024,
    medium: "Oil on canvas",
    widthCm: 70,
    heightCm: 100,
    priceCents: 280_000,
    story:
      "A blue window, a table still wet at the edge, one cup left out. The wall is the yellow of a hallway bulb.",
    image: "/works/kitchen-after-rain.svg",
    aspect: "portrait",
  },
  {
    slug: "two-chairs",
    title: "Two chairs",
    year: 2022,
    medium: "Oil on canvas",
    widthCm: 110,
    heightCm: 80,
    priceCents: 240_000,
    story:
      "Neither chair is pulled out. The floorboards run toward a green wall, and the afternoon stops there.",
    image: "/works/two-chairs.svg",
    aspect: "wide",
  },
  {
    slug: "pine-edge",
    title: "Pine edge",
    year: 2021,
    medium: "Oil on linen",
    widthCm: 70,
    heightCm: 120,
    priceCents: 360_000,
    story:
      "Five trunks, snow between them, a narrow band of warm sky. The dark is the green of wet needles, not of night.",
    image: "/works/pine-edge.svg",
    aspect: "portrait",
  },
  {
    slug: "the-yellow-bowl",
    title: "The yellow bowl",
    year: 2024,
    medium: "Oil on panel",
    widthCm: 50,
    heightCm: 50,
    priceCents: 160_000,
    story:
      "A bowl the size of a small sun, sitting off-center on a gray table. Its shadow is longer than the bowl is tall.",
    image: "/works/the-yellow-bowl.svg",
    aspect: "square",
  },
  {
    slug: "last-tram",
    title: "Last tram",
    year: 2023,
    medium: "Oil on canvas",
    widthCm: 120,
    heightCm: 70,
    priceCents: 310_000,
    story:
      "The platform is empty. One carriage window is still lit, a rectangle of tungsten in a violet evening.",
    image: "/works/last-tram.svg",
    aspect: "wide",
  },
];

export const SLUG_PATTERN = /^[a-z0-9-]{1,80}$/;
