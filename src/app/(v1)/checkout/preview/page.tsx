import type { Metadata } from "next";
import Link from "next/link";
import { payableWorks } from "@/lib/checkout";
import { formatPrice } from "@/lib/catalog";
import { thumbImage } from "@/lib/site";
import { copy } from "@/lib/i18n";
import { getLang } from "@/lib/lang";

export const metadata: Metadata = { title: "Pasūtījums" };

type Props = { searchParams: Promise<{ ids?: string }> };

export default async function PreviewPage({ searchParams }: Props) {
  const lang = await getLang();
  const t = copy[lang];
  const ids = ((await searchParams).ids ?? "").split(",").filter(Boolean);
  const works = payableWorks(ids);
  const total = works.reduce((sum, work) => sum + (work.price ?? 0), 0);

  return (
    <section className="container plain">
      <p className="eyebrow">{lang === "lv" ? "Priekšskatījums" : "Preview"}</p>
      <h1 className="display" style={{ fontSize: "var(--fs-h1-work)" }}>
        {lang === "lv" ? "Maksājums nav veikts" : "No payment was taken"}
      </h1>
      <p style={{ marginTop: 24 }}>
        {lang === "lv"
          ? "EveryPay vēl nav pieslēgts. Šis ir tikai pasūtījuma kopsavilkums — kartes dati netiek prasīti."
          : "EveryPay isn’t connected yet. This is only an order summary — no card details are requested."}
      </p>
      {works.length === 0 ? <p style={{ marginTop: 24 }}>{t.emptyBasket}</p> : null}
      <div className="basket-list">
        {works.map((work) => (
          <div className="basket-line" key={work.id}>
            <img src={thumbImage(work.img)} alt="" />
            <div>
              <b>{lang === "en" ? work.titleEn : work.title}</b>
              <p className="muted" style={{ margin: "6px 0 0" }}>{formatPrice(work.price)}</p>
            </div>
          </div>
        ))}
      </div>
      {works.length > 0 ? <p style={{ marginTop: 24 }}>{formatPrice(total)}</p> : null}
      <Link href="/grozs" className="link-u" style={{ display: "inline-block", marginTop: 28 }}>{t.basket}</Link>
    </section>
  );
}
