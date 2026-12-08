"use client";

import Link from "next/link";
import { useSite } from "@/components/site-provider";
import { fullImage, pick } from "@/lib/site";
import { copy, type Lang } from "@/lib/i18n";

export function Offers({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const rows = useSite().offers;
  if (rows.length === 0) return null;
  return (
    <section id="piedavajums" className="container section offers reveal">
      <div className="offers-list">
        <h2 className="label" style={{ marginBottom: 40 }}>{t.offer}</h2>
        {rows.map((row, index) => (
          <Link key={row.id} href={row.href || "/"} className="offer-row" data-offer={index}>
            <span className="offer-num">0{index + 1}</span>
            <span className="offer-body">{pick(row.title, row.titleEn, lang) ? <b>{pick(row.title, row.titleEn, lang)}</b> : null}{pick(row.text, row.textEn, lang) ? <span>{pick(row.text, row.textEn, lang)}</span> : null}</span>
            <span className="offer-arrow">→</span>
          </Link>
        ))}
      </div>
      <div className="offer-img">
        {rows.map((row, index) => <img key={row.id} src={fullImage(row.img)} alt="" data-offer={index} />)}
      </div>
    </section>
  );
}
