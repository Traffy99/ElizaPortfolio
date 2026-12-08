"use client";

import Link from "next/link";
import { useState } from "react";
import { copy, type Lang } from "@/lib/i18n";

const ROWS = [
  { href: "/galerija", img: "/img/chamois.jpg", title: "offer1", text: "offer1s" },
  { href: "/#kontakti", img: "/img/squirrel.jpg", title: "offer2", text: "offer2s" },
  { href: "/#kontakti", img: "/img/owl.jpg", title: "offer3", text: "offer3s" },
] as const;

export function Offers({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const [active, setActive] = useState(0);
  return (
    <section id="piedavajums" className="container section offers reveal">
      <div className="offers-list">
        <h2 className="label" style={{ marginBottom: 40 }}>{t.offer}</h2>
        {ROWS.map((row, index) => (
          <Link
            key={row.title}
            href={row.href}
            className={`offer-row${active === index ? " is-active" : ""}`}
            onMouseEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
          >
            <span className="offer-num">0{index + 1}</span>
            <span className="offer-body"><b>{t[row.title]}</b><span>{t[row.text]}</span></span>
            <span className="offer-arrow">→</span>
          </Link>
        ))}
      </div>
      <div className="offer-img"><img src={ROWS[active].img} alt="" /></div>
    </section>
  );
}
