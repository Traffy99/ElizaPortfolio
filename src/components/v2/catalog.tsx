"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useCart } from "@/components/cart-provider";
import { WORKS, formatPrice, type Category } from "@/lib/catalog";
import { copy, type Lang } from "@/lib/i18n";

const TABS = ["visi", "gleznas", "printi", "citi"] as const;

export function V2Catalog({ lang, limit }: { lang: Lang; limit?: number }) {
  const t = copy[lang];
  const { has, add } = useCart();
  const [tab, setTab] = useState<(typeof TABS)[number]>("visi");
  const labels = { visi: t.all, gleznas: t.paintings, printi: t.prints, citi: t.other };
  const list = useMemo(() => {
    const filtered = tab === "visi" ? WORKS : WORKS.filter((work) => work.cat === (tab as Category));
    return limit ? filtered.slice(0, limit) : filtered;
  }, [tab, limit]);

  return (
    <section className="v2-block" id="darbi">
      <p className="v2-label">{limit ? t.latest : t.gallery}</p>
      <div className="v2-filters" role="tablist">
        {TABS.map((id) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)}>
            {labels[id]} {id === "visi" ? WORKS.length : WORKS.filter((work) => work.cat === id).length}
          </button>
        ))}
      </div>
      {list.map((work) => {
        const title = lang === "en" ? work.titleEn : work.title;
        const pressed = has(work.id);
        return (
          <div className="v2-row" key={work.id}>
            <Link href={`/v2/darbi/${work.id}`}><img src={work.img} alt="" /></Link>
            <Link href={`/v2/darbi/${work.id}`}><b>{title}</b></Link>
            <span className="v2-kind">{t.kind[work.cat]}</span>
            <span className="v2-money">{formatPrice(work.price)}</span>
            {work.sold ? <span className="v2-sold">{t.sold}</span> : (
              <button className="v2-add" type="button" aria-pressed={pressed} aria-label={`${t.add}: ${title}`} onClick={() => add(work.id)}>
                {pressed ? "✓" : "+"}
              </button>
            )}
          </div>
        );
      })}
    </section>
  );
}
