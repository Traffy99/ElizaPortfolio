import type { Metadata } from "next";
import { WorkGrid } from "@/components/work-grid";
import { readSite } from "@/lib/content";
import { galleryTab } from "@/lib/site";
import { getLang } from "@/lib/lang";

export const metadata: Metadata = { title: "Galerija" };

export default async function GalleryPage({ searchParams }: { searchParams: Promise<{ kat?: string }> }) {
  const lang = await getLang();
  const site = readSite();
  const { kat } = await searchParams;
  return (
    <section className="container">
      <WorkGrid lang={lang} variant="gallery" tab={galleryTab(kat, site.categories.map((item) => item.id))} />
      <div style={{ height: 120 }} />
    </section>
  );
}
