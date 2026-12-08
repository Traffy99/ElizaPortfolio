"use client";

import { useState } from "react";
import { copy, type Lang } from "@/lib/i18n";

const ROWS = [
  { year: "[2025]", img: "/img/stag.jpg" },
  { year: "[2025]", img: "/img/pelicans.jpg" },
  { year: "[2024]", img: "/img/deer.jpg" },
  { year: "[2024]", img: "/img/owl.jpg" },
  { year: "[2023]", img: "/img/chamois.jpg" },
  { year: "[2022]", img: "/img/flamingo.jpg" },
];

export function PastShows({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const [active, setActive] = useState(0);
  return (
    <section className="container section past reveal">
      <div className="past-list">
        <h2 className="label" style={{ marginBottom: 40 }}>{t.past}</h2>
        {ROWS.map((row, index) => (
          <div
            key={`${row.year}-${index}`}
            className={`past-row${active === index ? " is-active" : ""}`}
            tabIndex={0}
            onMouseEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
          >
            <span className="year">{row.year}</span>
            <b>{t.showName}</b>
            <span className="place">{t.showPlace}</span>
          </div>
        ))}
      </div>
      <div className="past-img"><img src={ROWS[active].img} alt="" /></div>
    </section>
  );
}
