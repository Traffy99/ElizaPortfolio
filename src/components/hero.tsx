"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSite } from "@/components/site-provider";
import { canBuy, formatPrice, isShown, line, pick, workTitle, type Work } from "@/lib/site";
import { copy, type Lang } from "@/lib/i18n";

export function Hero({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const site = useSite();
  const byId = new Map(site.works.map((work) => [work.id, work]));
  const works = site.hero.map((id) => byId.get(id)).filter((work): work is Work => work != null && isShown(work));
  const [first, ...rest] = site.artist.name.split(" ");
  const [index, setIndex] = useState(0);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 900px)");
    const apply = () => setMobile(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  const height = mobile ? 420 : 600;
  const shift = works.slice(0, index).reduce((total, work) => total + Math.round(height * work.ar) + 40, 0);
  const current = works[index];

  return (
    <section className="hero container" aria-label={lang === "lv" ? "Ievads" : "Introduction"}>
      <div className="hero-track-wrap">
        <div className="hero-track" style={{ transform: `translateX(${-shift}px)` }}>
          {works.map((work, position) => (
            <Link key={work.id} className="hero-slide" href={`/darbi/${work.id}`} style={{ opacity: position === index ? 1 : position > index ? 0.45 : 0 }}>
              <img src={work.img} alt={lang === "en" ? work.titleEn : work.title} width={Math.round(height * work.ar)} height={height} />
            </Link>
          ))}
        </div>
      </div>
      <div className="hero-controls">
        <button id="hero-prev" className="round round--ghost" type="button" aria-label={t.prev} onClick={() => setIndex((value) => (value - 1 + works.length) % works.length)}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
        </button>
        <button id="hero-next" className="round round--ghost" type="button" aria-label={t.next} onClick={() => setIndex((value) => (value + 1) % works.length)}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </button>
        <span className="muted">{String(index + 1).padStart(2, "0")} / {String(works.length).padStart(2, "0")}</span>
        {current ? <span>{line([workTitle(current, lang), canBuy(current) ? formatPrice(current.price) : ""])}</span> : null}
      </div>
      <div className="hero-text">
        {pick(site.home.eyebrow, site.home.eyebrowEn, lang) ? <p className="eyebrow" style={{ marginBottom: 28 }}>{pick(site.home.eyebrow, site.home.eyebrowEn, lang)}</p> : null}
        <h1 className="display">{first}<br />{rest.join(" ")}</h1>
        {pick(site.home.lead, site.home.leadEn, lang) ? <p className="lead">{pick(site.home.lead, site.home.leadEn, lang)}</p> : null}
        <Link href="/galerija" className="cta-link">
          <span className="round round--cta">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </span>
          {t.toGallery}
        </Link>
      </div>
    </section>
  );
}
