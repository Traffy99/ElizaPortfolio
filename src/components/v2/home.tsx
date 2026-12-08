"use client";

import Link from "next/link";
import { useState } from "react";
import { HERO_IDS, formatPrice, getWork, type Work } from "@/lib/catalog";
import { copy, type Lang } from "@/lib/i18n";

export function V2Home({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const works = HERO_IDS.map((id) => getWork(id)).filter((work): work is Work => Boolean(work));
  const [index, setIndex] = useState(0);
  const work = works[index];
  if (!work) return null;
  const title = lang === "en" ? work.titleEn : work.title;

  return (
    <section className="v2-stage">
      <div className="v2-figure">
        <img src={work.img} alt={title} />
      </div>
      <div className="v2-caption">
        <p className="v2-kicker">{String(index + 1).padStart(2, "0")} / {String(works.length).padStart(2, "0")}</p>
        <h1>{title}</h1>
        <p className="v2-price">{formatPrice(work.price)}</p>
        <p className="v2-note">{t.lead}</p>
        <div className="v2-actions">
          <button type="button" onClick={() => setIndex((value) => (value - 1 + works.length) % works.length)}>{t.prev}</button>
          <button type="button" onClick={() => setIndex((value) => (value + 1) % works.length)}>{t.next}</button>
          <Link className="v2-textlink" href={`/v2/darbi/${work.id}`}>{t.toGallery}</Link>
        </div>
      </div>
    </section>
  );
}
