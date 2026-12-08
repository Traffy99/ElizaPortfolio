import type { Metadata } from "next";
import { WorkGrid } from "@/components/work-grid";
import { galleryTab } from "@/lib/catalog";
import { getLang } from "@/lib/lang";

export const metadata: Metadata = { title: "Galerija" };

export default async function GalleryPage({ searchParams }: { searchParams: Promise<{ kat?: string }> }) {
  const lang = await getLang();
  const { kat } = await searchParams;
  return (
    <section className="container">
      <WorkGrid lang={lang} variant="gallery" tab={galleryTab(kat)} />
      <div style={{ height: 120 }} />
    </section>
  );
}
