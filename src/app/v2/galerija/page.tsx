import type { Metadata } from "next";
import { V2Catalog } from "@/components/v2/catalog";
import { getLang } from "@/lib/lang";

export const metadata: Metadata = { title: "Galerija" };

export default async function Page() {
  const lang = await getLang();
  return (
    <div style={{ paddingTop: 28 }}>
      <V2Catalog lang={lang} />
    </div>
  );
}
