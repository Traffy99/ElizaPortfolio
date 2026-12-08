"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import { VersionSwitch } from "@/components/version-switch";
import { copy, type Lang } from "@/lib/i18n";

export function V2Frame({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const t = copy[lang];
  const path = usePathname();
  const { ids } = useCart();
  const [open, setOpen] = useState(false);
  const next = encodeURIComponent(path || "/v2");
  const links = [
    { href: "/v2/galerija", label: t.gallery },
    { href: "/v2/izstades", label: t.shows },
    { href: "/v2#kontakti", label: t.contact },
  ];

  return (
    <div className={`v2-root${open ? " open" : ""}`}>
      <div className="v2-wrap">
        <header className="v2-bar">
          <Link href="/v2" className="v2-name">Elīza Skutāne</Link>
          <nav className="v2-nav" aria-label={lang === "lv" ? "Galvenā navigācija" : "Main"}>
            {links.map((link) => (
              <Link key={link.href} href={link.href} aria-current={path === link.href ? "page" : undefined} onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="v2-tools">
            <VersionSwitch className="v2-ver" />
            <span>
              <a href={`/api/lang?to=lv&next=${next}`} aria-current={lang === "lv" ? "true" : undefined}>LV</a>
              {" / "}
              <a href={`/api/lang?to=en&next=${next}`} aria-current={lang === "en" ? "true" : undefined}>EN</a>
            </span>
            <Link href="/v2/grozs">{t.basket} {ids.length}</Link>
            <button className="v2-menu" type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)}>{t.menu}</button>
          </div>
        </header>
        {children}
        <footer className="v2-foot">
          <span>Elīza Skutāne · {t.contactMail}</span>
          <span>v1 / v2</span>
        </footer>
      </div>
    </div>
  );
}
