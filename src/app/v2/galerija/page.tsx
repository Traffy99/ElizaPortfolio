import type { Metadata } from "next";
import { GalleryGrid } from "@/components/v2/gallery";
import { getLang } from "@/lib/lang";

export const metadata: Metadata = { title: "Galerija" };

export default async function Page() {
  const lang = await getLang();
  return <GalleryGrid lang={lang} />;
}
