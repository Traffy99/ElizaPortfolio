"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ArtCard } from "@/components/v2/art-card";
import { useCart } from "@/components/cart-provider";
import { useSite } from "@/components/site-provider";
import { canBuy, categoryName, formatPrice, isShown, line, pick, type GalleryTab, type Work } from "@/lib/site";
import { copy, type Lang } from "@/lib/i18n";
import { v2copy } from "@/lib/v2-copy";

export function GalleryGrid({ lang, tab: initial = "visi" }: { lang: Lang; tab?: GalleryTab }) {
  const t = copy[lang];
  const v = v2copy[lang];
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
    router.replace(id === "visi" ? path : `${path}?kat=${id}`, { scroll: false });
  }
  const [openId, setOpenId] = useState<string | null>(null);
  const visible = useMemo(() => site.works.filter(isShown), [site.works]);
  const list = useMemo(
    () => (tab === "visi" ? visible : visible.filter((work) => work.cat === tab)),
    [visible, tab],
  );
  const open = list.find((work) => work.id === openId) ?? null;

  useEffect(() => {
    if (!openId) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openId]);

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
              onOpen={setOpenId}
            />
          );
        })}
      </div>
      </section>
      <Drawer work={open} lang={lang} pressed={open ? has(open.id) : false} onClose={() => setOpenId(null)} onAdd={(id) => add(id)} inLabel={v.inBasket} addLabel={t.add} />
    </>
  );
}

function Drawer({
  work,
  lang,
  pressed,
  onClose,
  onAdd,
  inLabel,
  addLabel,
}: {
  work: Work | null;
  lang: Lang;
  pressed: boolean;
  onClose: () => void;
  onAdd: (id: string) => void;
  inLabel: string;
  addLabel: string;
}) {
  const t = copy[lang];
  const v = v2copy[lang];
  const categories = useSite().categories;
  if (!work) return <div className="drawer" hidden />;
  const title = pick(work.title, work.titleEn, lang);
  const meta = line([categoryName(categories, work.cat, lang), pick(work.medium, work.mediumEn, lang), work.size]);
  return (
    <div className="drawer" onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <aside role="dialog" aria-modal="true" aria-label={title}>
        <button className="close" type="button" aria-label={v.close} onClick={onClose} autoFocus>×</button>
        <div className="stage"><img src={work.img} alt={title} /></div>
        {meta ? <p className="muted" style={{ margin: 0, fontSize: "var(--fs-small)" }}>{meta}</p> : null}
        <h2>{title}</h2>
        {canBuy(work) ? <p className="price">{formatPrice(work.price)}</p> : null}
        {work.sold ? (
          <p className="sold-note">{v.soldLong}</p>
        ) : canBuy(work) ? (
          <button className="pill pill--btn" type="button" onClick={() => onAdd(work.id)}>{pressed ? inLabel : addLabel}</button>
        ) : null}
        <Link className="pill pill--outline" href={`/v2/darbi/${work.id}`}>{v.full}</Link>
      </aside>
    </div>
  );
}
