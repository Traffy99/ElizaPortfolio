"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ArtCard } from "@/components/v2/art-card";
import { useSite } from "@/components/site-provider";
import { categoryName, isShown, type GalleryTab } from "@/lib/site";
import { copy, type Lang } from "@/lib/i18n";
import { v2copy } from "@/lib/v2-copy";

export function GalleryGrid({ lang, tab: initial = "visi" }: { lang: Lang; tab?: GalleryTab }) {
  const t = copy[lang];
  const v = v2copy[lang];
  const site = useSite();
  const router = useRouter();
  const path = usePathname();
  const [tab, setTab] = useState<GalleryTab>(initial);
  const tabsIds = ["visi", ...site.categories.map((item) => item.id)];

  useEffect(() => {
    setTab(initial);
  }, [initial]);

  function choose(id: GalleryTab) {
    setTab(id);
    router.replace(id === "visi" ? path : `${path}?kat=${id}`, { scroll: false });
  }
  const visible = useMemo(() => site.works.filter(isShown), [site.works]);
  const list = useMemo(
    () => (tab === "visi" ? visible : visible.filter((work) => work.cat === tab)),
    [visible, tab],
  );
  return (
    <>
      <section className="container gallery-head">
        <div>
          <p className="crumb"><Link href="/v2">{v.home}</Link> / {t.gallery}</p>
          <h1 className="h-page">{t.gallery}</h1>
        </div>
      <div className="tabs" role="tablist">
        {tabsIds.map((id) => {
          const count = id === "visi" ? visible.length : visible.filter((work) => work.cat === id).length;
          return (
            <button key={id} className="tab" type="button" role="tab" aria-selected={tab === id} onClick={() => choose(id)}>
              {id === "visi" ? t.all : categoryName(site.categories, id, lang)} <span className="count">{count}</span>
            </button>
          );
        })}
      </div>
      </section>
      <section className="container block">
      <div className="bento-grid">
        {list.map((work, index) => {
          const feature = index % 5 === 0;
          const span = `${feature ? "r3" : "r2"}${feature && work.ar >= 0.75 ? " c2" : ""}`;
          return (
            <ArtCard
              key={work.id}
              work={work}
              lang={lang}
              className={span}
            />
          );
        })}
      </div>
      </section>
    </>
  );
}
