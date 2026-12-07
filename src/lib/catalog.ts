import "server-only";
import { cache } from "react";
import { sql } from "@/lib/db";
import { WORKS, type Aspect, type Work } from "@/lib/works";

export type PaintingStatus = "available" | "reserved" | "sold";

export type Painting = Work & {
  status: PaintingStatus;
};

type PaintingRow = {
  slug: string;
  title: string;
  year: number;
  medium: string;
  width_cm: number;
  height_cm: number;
  price_cents: number;
  story: string;
  image: string;
  sort_index: number;
  status: string;
};

const IMAGE_PATH = /^\/works\/[a-z0-9-]+\.svg$/;

function asStatus(value: string): PaintingStatus {
  if (value === "available" || value === "sold" || value === "reserved") return value;
  return "reserved";
}

function toPainting(row: PaintingRow): Painting {
  const known = WORKS.find((work) => work.slug === row.slug);
  const image = IMAGE_PATH.test(row.image) ? row.image : known?.image ?? "/works/thaw-on-the-river.svg";
  return {
    slug: row.slug,
    title: row.title,
    year: Number(row.year),
    medium: row.medium,
    widthCm: Number(row.width_cm),
    heightCm: Number(row.height_cm),
    priceCents: Number(row.price_cents),
    story: row.story,
    image,
    aspect: known?.aspect ?? "wide",
    status: asStatus(row.status),
  };
}

async function syncCatalog(): Promise<void> {
  for (const [index, work] of WORKS.entries()) {
    await sql(
      `insert into paintings
        (slug, title, year, medium, width_cm, height_cm, price_cents, story, image, sort_index)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       on conflict (slug) do update set
         title = excluded.title,
         year = excluded.year,
         medium = excluded.medium,
         width_cm = excluded.width_cm,
         height_cm = excluded.height_cm,
         price_cents = excluded.price_cents,
         story = excluded.story,
         image = excluded.image,
         sort_index = excluded.sort_index`,
      [
        work.slug,
        work.title,
        work.year,
        work.medium,
        work.widthCm,
        work.heightCm,
        work.priceCents,
        work.story,
        work.image,
        index,
      ],
    );
  }
}

async function releaseExpiredHolds(): Promise<void> {
  await sql(
    `update paintings
     set status = 'available', reserved_until = null, reservation_id = null
     where status = 'reserved' and reserved_until < now()`,
  );
}

const prepare = cache(async () => {
  await syncCatalog();
  await releaseExpiredHolds();
});

export const listPaintings = cache(async (): Promise<Painting[]> => {
  await prepare();
  const rows = await sql<PaintingRow>(
    `select slug, title, year, medium, width_cm, height_cm, price_cents, story, image, sort_index, status
     from paintings
     order by sort_index asc`,
  );
  return rows.map(toPainting);
});

export const getPainting = cache(async (slug: string): Promise<Painting | null> => {
  await prepare();
  const rows = await sql<PaintingRow>(
    `select slug, title, year, medium, width_cm, height_cm, price_cents, story, image, sort_index, status
     from paintings
     where slug = $1`,
    [slug],
  );
  const row = rows[0];
  return row ? toPainting(row) : null;
});

export function statusLabel(status: PaintingStatus): string {
  if (status === "available") return "Available";
  if (status === "sold") return "Sold";
  return "Held for checkout";
}

export function aspectClass(aspect: Aspect): string {
  if (aspect === "portrait") return "aspect-[4/5]";
  if (aspect === "square") return "aspect-square";
  return "aspect-[3/2]";
}
