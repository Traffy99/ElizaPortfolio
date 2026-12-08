import type { Metadata } from "next";
import { V2Basket } from "@/components/v2/basket";
import { copy } from "@/lib/i18n";
import { getLang } from "@/lib/lang";

export const metadata: Metadata = { title: "Grozs" };

export default async function Page() {
  const lang = await getLang();
  const t = copy[lang];
  return (
    <section className="v2-block" style={{ paddingTop: 36 }}>
      <h1 style={{ margin: "0 0 12px", fontSize: 40, fontWeight: 700, letterSpacing: "-0.03em" }}>{t.basket}</h1>
      <V2Basket lang={lang} />
    </section>
  );
}
