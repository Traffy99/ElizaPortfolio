"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useCart } from "@/components/cart-provider";
import { useSite } from "@/components/site-provider";
import { canBuy, categoryName, formatPrice, isShown, line, orderedWorks, thumbImage, workTitle, type GalleryTab, type Work } from "@/lib/site";
import { copy, type Lang } from "@/lib/i18n";

const HOME_LIMIT = 9;

export function WorkGrid({ lang, variant, tab: initial = "visi" }: { lang: Lang; variant: "home" | "gallery"; tab?: GalleryTab }) {
  const t = copy[lang];
  const site = useSite();
  const router = useRouter();
  const path = usePathname();
  const { has, add } = useCart();
  const [tab, setTab] = useState<GalleryTab>(initial);
  const tabsIds = ["visi", ...site.categories.map((item) => item.id)];

  useEffect(() => {
    setTab(initial);
  }, [initial]);

  function choose(id: GalleryTab) {
    setTab(id);
    if (variant !== "gallery") return;
    router.replace(id === "visi" ? path : `${path}?kat=${id}`, { scroll: false });
  }
  const counts = variant === "gallery";

  const visible = useMemo(() => site.works.filter(isShown), [site.works]);
  const list = useMemo(() => {
    const pool = variant === "home" ? orderedWorks(visible, site.newest) : visible;
    const filtered = tab === "visi" ? pool : pool.filter((work) => work.cat === tab);
    return variant === "home" ? filtered.slice(0, HOME_LIMIT) : filtered;
  }, [visible, site.newest, tab, variant]);

  const columns: Work[][] = [[], [], []];
  list.forEach((work, index) => columns[index % 3].push(work));

  const tabs = (
    <div className="tabs" role="tablist">
      {tabsIds.map((id) => (
        <button key={id} role="tab" className="tab" type="button" aria-selected={tab === id} onClick={() => choose(id)}>
          {id === "visi" ? t.all : categoryName(site.categories, id, lang)}
          {counts ? <span className="count"> {id === "visi" ? visible.length : visible.filter((work) => work.cat === id).length}</span> : null}
        </button>
      ))}
      {variant === "home" ? <Link className="all" href="/galerija">{t.allWorks} →</Link> : null}
    </div>
  );

  const grid = (
      <div className={variant === "home" ? "stagger" : "stagger stagger--gallery"}>
        {columns.map((column, index) => (
          <div className="stagger-col" key={index}>
            {column.map((work, row) => {
              const title = workTitle(work, lang);
              const pressed = has(work.id);
              const meta = line([categoryName(site.categories, work.cat, lang), canBuy(work) ? formatPrice(work.price) : ""]);
              return (
                <article className="card reveal" key={work.id} style={{ ["--d" as string]: `${row * 70}ms` }}>
                  <Link href={`/darbi/${work.id}`} className="zoom">
                    <img src={thumbImage(work.img)} alt={title} width={Math.round(600 * work.ar)} height={600} />
                  </Link>
                  <div className="card-row">
                    <div>
                      <p className="card-title">{title}{work.fresh && !work.sold ? <span className="fresh"> {t.fresh}</span> : null}</p>
                      {meta ? <p className="card-meta">{meta}</p> : null}
                    </div>
                    {work.sold ? (
                      <span className="sold">{t.sold}</span>
                    ) : canBuy(work) ? (
                      <button className="add-btn" type="button" aria-pressed={pressed} aria-label={`${t.add}: ${title}`} onClick={() => add(work.id)}>
                        {pressed ? "✓" : "+"}
                      </button>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        ))}
      </div>
  );

  if (variant === "gallery") {
    return (
      <>
        <div className="page-head reveal">
          <div><p className="eyebrow">{t.gallery}</p><h1 className="display">{t.allWorks}</h1></div>
          {tabs}
        </div>
        {grid}
      </>
    );
  }

  return (
    <>
      <div className="section-head reveal">
        <h2 className="label">{t.latest}</h2>
        {tabs}
      </div>
      {grid}
    </>
  );
}
