import type { Metadata } from "next";
import Link from "next/link";
import { payableWorks } from "@/lib/checkout";
import { formatPrice } from "@/lib/catalog";
import { thumbImage } from "@/lib/site";
import { copy } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { v2copy } from "@/lib/v2-copy";

export const metadata: Metadata = { title: "Pasūtījums" };

type Props = { searchParams: Promise<{ ids?: string }> };

export default async function V2PreviewPage({ searchParams }: Props) {
  const lang = await getLang();
  const t = copy[lang];
  const v = v2copy[lang];
  const ids = ((await searchParams).ids ?? "").split(",").filter(Boolean);
  const works = payableWorks(ids);
  const total = works.reduce((sum, work) => sum + (work.price ?? 0), 0);

  return (
    <section className="container block legal" style={{ paddingTop: 24 }}>
      <p className="crumb"><Link href="/v2">{v.home}</Link> / <Link href="/v2/grozs">{t.basket}</Link></p>
      <h1 className="h-page">{lang === "lv" ? "Maksājums nav veikts" : "No payment was taken"}</h1>
      <p>
        {lang === "lv"
          ? "EveryPay vēl nav pieslēgts. Šis ir tikai pasūtījuma kopsavilkums — kartes dati netiek prasīti."
          : "EveryPay isn’t connected yet. This is only an order summary — no card details are requested."}
      </p>
      {works.length === 0 ? <p>{t.emptyBasket}</p> : (
        <div className="order-lines">
          {works.map((work) => (
            <div className="order-line" key={work.id}>
              <img src={thumbImage(work.img)} alt="" />
              <b>{lang === "en" ? work.titleEn : work.title}</b>
              <span>{formatPrice(work.price)}</span>
            </div>
          ))}
          <div className="order-line order-total"><b>{lang === "lv" ? "Kopā" : "Total"}</b><span>{formatPrice(total)}</span></div>
        </div>
      )}
      <Link href="/v2/grozs" className="more-link">← {t.basket}</Link>
    </section>
  );
}
