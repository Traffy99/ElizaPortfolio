import type { Metadata } from "next";
import { GalleryGrid } from "@/components/v2/gallery";
import { readSite } from "@/lib/content";
import { galleryTab } from "@/lib/site";
import { getLang } from "@/lib/lang";

export const metadata: Metadata = { title: "Galerija" };

export default async function Page({ searchParams }: { searchParams: Promise<{ kat?: string }> }) {
  const lang = await getLang();
  const site = readSite();
  const { kat } = await searchParams;
  return <GalleryGrid lang={lang} tab={galleryTab(kat, site.categories.map((item) => item.id))} />;
}
