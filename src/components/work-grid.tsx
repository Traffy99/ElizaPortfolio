"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useCart } from "@/components/cart-provider";
import { WORKS, formatPrice, type Category, type GalleryTab, type Work } from "@/lib/catalog";
import { copy, type Lang } from "@/lib/i18n";

const TABS = ["visi", "gleznas", "printi", "citi"] as const;

export function WorkGrid({ lang, variant, tab: initial = "visi" }: { lang: Lang; variant: "home" | "gallery"; tab?: GalleryTab }) {
  const t = copy[lang];
  const router = useRouter();
  const path = usePathname();
  const { has, add } = useCart();
  const [tab, setTab] = useState<GalleryTab>(initial);

  useEffect(() => {
    setTab(initial);
  }, [initial]);

  function choose(id: GalleryTab) {
    setTab(id);
    if (variant !== "gallery") return;
    router.replace(id === "visi" ? path : `${path}?kat=${id}`, { scroll: false });
  }
  const labels = { visi: t.all, gleznas: t.paintings, printi: t.prints, citi: t.other };
  const limit = variant === "home" ? 6 : undefined;
  const counts = variant === "gallery";

  const list = useMemo(() => {
    const filtered = tab === "visi" ? WORKS : WORKS.filter((work) => work.cat === tab);
    return limit ? filtered.slice(0, limit) : filtered;
  }, [tab, limit]);

  const columns: Work[][] = [[], [], []];
  list.forEach((work, index) => columns[index % 3].push(work));

  const tabs = (
    <div className="tabs" role="tablist">
      {TABS.map((id) => (
        <button key={id} role="tab" className="tab" type="button" aria-selected={tab === id} onClick={() => choose(id)}>
          {labels[id]}
          {counts ? <span className="count"> {id === "visi" ? WORKS.length : WORKS.filter((work) => work.cat === (id as Category)).length}</span> : null}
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
              const title = lang === "en" ? work.titleEn : work.title;
              const pressed = has(work.id);
              return (
                <article className="card reveal" key={work.id} style={{ ["--d" as string]: `${row * 70}ms` }}>
                  <Link href={`/darbi/${work.id}`} className="zoom">
                    <img src={work.img} alt={title} width={Math.round(600 * work.ar)} height={600} />
                  </Link>
                  <div className="card-row">
                    <div>
                      <p className="card-title">{title}</p>
                      <p className="card-meta">{t.kind[work.cat]} · {formatPrice(work.price)}</p>
                    </div>
                    {work.sold ? (
                      <span className="sold">{t.sold}</span>
                    ) : (
                      <button className="add-btn" type="button" aria-pressed={pressed} aria-label={`${t.add}: ${title}`} onClick={() => add(work.id)}>
                        {pressed ? "✓" : "+"}
                      </button>
                    )}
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
