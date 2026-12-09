"use client";

import { PlaceLink } from "@/components/place-link";
import { useSite } from "@/components/site-provider";
import { pastShows, pick, thumbImage } from "@/lib/site";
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
            <img src={thumbImage(row.img)} alt="" />
            {row.year ? <span className="year">{row.year}</span> : null}
            {pick(row.title, row.titleEn, lang) ? <b>{pick(row.title, row.titleEn, lang)}</b> : null}
            {pick(row.place, row.placeEn, lang) ? <span className="place"><PlaceLink show={row} lang={lang} /></span> : null}
          </div>
        ))}
      </div>
    </section>
  );
}
