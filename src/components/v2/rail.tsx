"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArtCard } from "@/components/v2/art-card";
import { ScrollRail } from "@/components/v2/scroll-rail";
import { useSite } from "@/components/site-provider";
import { categoryName, orderedWorks } from "@/lib/site";
import { copy, type Lang } from "@/lib/i18n";

export function WorkRail({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const site = useSite();
  const tabs = ["visi", ...site.categories.map((item) => item.id)];
  const [tab, setTab] = useState("visi");
  const list = useMemo(() => {
    const newest = orderedWorks(site.works, site.newest);
    return tab === "visi" ? newest : newest.filter((work) => work.cat === tab);
  }, [site.works, site.newest, tab]);

  return (
    <section id="galerija" className="block">
      <div className="container head-row">
        <h2 className="h2">{t.latest}</h2>
        <div className="tabs" role="tablist">
          {tabs.map((id) => (
            <button key={id} className="tab" type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)}>
              {id === "visi" ? t.all : categoryName(site.categories, id, lang)}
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
