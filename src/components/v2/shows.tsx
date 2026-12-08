"use client";

import { useState } from "react";
import { copy, type Lang } from "@/lib/i18n";

const ROWS = [
  { year: "[2026]", img: "/img/lowtide.jpg", now: true },
  { year: "[2025]", img: "/img/stag.jpg" },
  { year: "[2025]", img: "/img/pelicans.jpg" },
  { year: "[2024]", img: "/img/deer.jpg" },
  { year: "[2024]", img: "/img/owl.jpg" },
  { year: "[2023]", img: "/img/chamois.jpg" },
];

export function V2Shows({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const [active, setActive] = useState(0);
  return (
    <section className="v2-shows">
      <img src={ROWS[active].img} alt="" />
      <div>
        <p className="v2-label">{t.shows}</p>
        {ROWS.map((row, index) => (
          <button
            key={`${row.year}-${index}`}
            type="button"
            className={`v2-showrow${active === index ? " is-on" : ""}`}
            onMouseEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
          >
            <span>{row.now ? t.now : row.year}</span>
            <b>{t.showName}</b>
            <span>{t.showPlace}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
