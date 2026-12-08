"use client";

import { useEffect, useState } from "react";
import { copy, type Lang } from "@/lib/i18n";

export function CookieBanner({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(localStorage.getItem("es-cookie") == null);
  }, []);

  if (!open) return null;

  function choose(value: "yes" | "no") {
    localStorage.setItem("es-cookie", value);
    setOpen(false);
  }

  return (
    <div className="cookie" role="dialog" aria-label={t.privacy}>
      <p>{t.cookie}</p>
      <div className="cookie-actions">
        <button type="button" onClick={() => choose("yes")}>{t.accept}</button>
        <button type="button" onClick={() => choose("no")}>{t.reject}</button>
      </div>
    </div>
  );
}
