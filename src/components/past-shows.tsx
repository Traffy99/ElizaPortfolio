"use client";

import { useState } from "react";
import { useSite } from "@/components/site-provider";
import { currentShow } from "@/lib/site";
import { copy, type Lang } from "@/lib/i18n";

export function PastShows({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const site = useSite();
  const now = currentShow(site);
  const rows = site.shows.filter((show) => show.id !== now?.id);
  const [active, setActive] = useState(0);
  if (rows.length === 0) return null;
  const shown = rows[Math.min(active, rows.length - 1)];
  return (
    <section className="container section past reveal">
      <div className="past-list">
        <h2 className="label" style={{ marginBottom: 40 }}>{t.past}</h2>
        {rows.map((row, index) => (
          <div
            key={row.id}
            className={`past-row${index === Math.min(active, rows.length - 1) ? " is-active" : ""}`}
            tabIndex={0}
            onMouseEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
          >
            <span className="year">{row.year}</span>
            <b>{lang === "en" ? row.titleEn : row.title}</b>
            <span className="place">{lang === "en" ? row.placeEn : row.place}</span>
          </div>
        ))}
      </div>
      <div className="past-img"><img src={shown.img} alt="" /></div>
    </section>
  );
}
