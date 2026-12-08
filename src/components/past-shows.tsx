"use client";

import { PlaceLink } from "@/components/place-link";
import { useSite } from "@/components/site-provider";
import { pastShows } from "@/lib/site";
import { copy, type Lang } from "@/lib/i18n";

export function PastShows({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const rows = pastShows(useSite());
  if (rows.length === 0) return null;
  return (
    <section className="container section past reveal">
      <div className="past-list">
        <h2 className="label" style={{ marginBottom: 40 }}>{t.past}</h2>
        {rows.map((row) => (
          <div className="past-row" key={row.id}>
            <span className="year">{row.year}</span>
            <b>{lang === "en" ? row.titleEn : row.title}</b>
            <span className="place"><PlaceLink show={row} lang={lang} /></span>
          </div>
        ))}
      </div>
    </section>
  );
}
