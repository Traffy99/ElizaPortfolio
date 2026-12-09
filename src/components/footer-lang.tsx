"use client";

import { usePathname } from "next/navigation";
import type { Lang } from "@/lib/i18n";

export function FooterLang({ lang }: { lang: Lang }) {
  const next = encodeURIComponent(usePathname() || "/");
  return (
    <span className="footer-lang">
      <a href={`/api/lang?to=lv&next=${next}`} aria-current={lang === "lv" ? "true" : undefined} lang="lv">LV</a>
      {" / "}
      <a href={`/api/lang?to=en&next=${next}`} aria-current={lang === "en" ? "true" : undefined} lang="en">EN</a>
    </span>
  );
}
