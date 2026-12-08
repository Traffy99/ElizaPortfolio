import type { Metadata } from "next";
import Link from "next/link";
import { V2Basket } from "@/components/v2/basket";
import { copy } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { v2copy } from "@/lib/v2-copy";

export const metadata: Metadata = { title: "Grozs" };

export default async function Page() {
  const lang = await getLang();
  const t = copy[lang];
  const v = v2copy[lang];
  return (
    <section className="container block" style={{ paddingTop: 32 }}>
      <p className="crumb"><Link href="/v2">{v.home}</Link> / {t.basket}</p>
      <h1 className="h-page">{t.basket}</h1>
      <V2Basket lang={lang} />
    </section>
  );
}
