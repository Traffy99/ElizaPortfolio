import type { Metadata } from "next";
import { Basket } from "@/components/basket";
import { getLang } from "@/lib/lang";

export const metadata: Metadata = { title: "Grozs" };

export default async function BasketPage() {
  const lang = await getLang();
  return (
    <section className="container plain" style={{ maxWidth: 900 }}>
      <h1 className="display" style={{ fontSize: "var(--fs-h1-work)" }}>{lang === "lv" ? "Grozs" : "Basket"}</h1>
      <Basket lang={lang} />
    </section>
  );
}
