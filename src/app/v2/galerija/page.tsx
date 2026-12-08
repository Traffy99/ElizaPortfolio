import type { Metadata } from "next";
import { GalleryGrid } from "@/components/v2/gallery";
import { galleryTab } from "@/lib/catalog";
import { getLang } from "@/lib/lang";

export const metadata: Metadata = { title: "Galerija" };

export default async function Page({ searchParams }: { searchParams: Promise<{ kat?: string }> }) {
  const lang = await getLang();
  const { kat } = await searchParams;
  return <GalleryGrid lang={lang} tab={galleryTab(kat)} />;
}
