import type { Metadata } from "next";
import { WorkGrid } from "@/components/work-grid";
import { getLang } from "@/lib/lang";

export const metadata: Metadata = { title: "Galerija" };

export default async function GalleryPage() {
  const lang = await getLang();
  return (
    <section className="container">
      <WorkGrid lang={lang} variant="gallery" />
      <div style={{ height: 120 }} />
    </section>
  );
}
