"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArtCard } from "@/components/v2/art-card";
import { ScrollRail } from "@/components/v2/scroll-rail";
import { WORKS, type Category } from "@/lib/catalog";
import { copy, type Lang } from "@/lib/i18n";

const TABS = ["visi", "gleznas", "printi", "citi"] as const;

export function WorkRail({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const [tab, setTab] = useState<(typeof TABS)[number]>("visi");
  const labels = { visi: t.all, gleznas: t.paintings, printi: t.prints, citi: t.other };
  const list = useMemo(
    () => (tab === "visi" ? WORKS : WORKS.filter((work) => work.cat === (tab as Category))),
    [tab],
  );

  return (
    <section id="galerija" className="block">
      <div className="container head-row">
        <h2 className="h2">{t.latest}</h2>
        <div className="tabs" role="tablist">
          {TABS.map((id) => (
            <button key={id} className="tab" type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)}>
              {labels[id]}
            </button>
          ))}
          <Link className="more-link" href="/v2/galerija">{t.allWorks} →</Link>
        </div>
      </div>
      <ScrollRail count={list.length} backLabel={t.scrollBack} forwardLabel={t.scrollForward}>
        {list.map((work, index) => (
          <ArtCard key={work.id} work={work} lang={lang} isNew={index < 2 && !work.sold} />
        ))}
      </ScrollRail>
    </section>
  );
}
