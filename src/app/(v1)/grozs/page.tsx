import type { Metadata } from "next";
import { Basket } from "@/components/basket";
import { copy } from "@/lib/i18n";
import { getLang } from "@/lib/lang";

export const metadata: Metadata = { title: "Grozs" };

export default async function BasketPage() {
  const lang = await getLang();
  return (
    <section className="container plain">
      <p className="eyebrow">{copy[lang].order}</p>
      <h1 className="display">{lang === "lv" ? "Grozs" : "Basket"}</h1>
      <Basket lang={lang} />
    </section>
  );
}
