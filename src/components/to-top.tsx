"use client";

import { useEffect, useState } from "react";
import { copy, type Lang } from "@/lib/i18n";

export function ToTop({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const [on, setOn] = useState(false);

  useEffect(() => {
    const update = () => setOn(window.scrollY > 480);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <button
      type="button"
      className={`to-top${on ? " is-on" : ""}`}
      aria-label={t.toTop}
      aria-hidden={on ? undefined : true}
      tabIndex={on ? 0 : -1}
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 19V5M6 11l6-6 6 6" />
      </svg>
    </button>
  );
}
