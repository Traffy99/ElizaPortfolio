"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import { useSite } from "@/components/site-provider";
import { VersionSwitch } from "@/components/version-switch";
import { copy, type Lang } from "@/lib/i18n";

export function PageMain({ children }: { children: React.ReactNode }) {
  const path = usePathname() || "/";
  return <main className={path === "/" ? undefined : "inner"}>{children}</main>;
}

export function Header({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const site = useSite();
  const path = usePathname();
  const { ids } = useCart();
  const [open, setOpen] = useState(false);
  const next = encodeURIComponent(path || "/");

  const links = [
    { href: "/galerija", label: t.gallery },
    { href: "/izstades", label: t.shows },
    { href: "/kontakti", label: t.contact },
  ];

  return (
    <header className={`site-header container${open ? " open" : ""}`}>
      <Link href="/" className="brand"><span className="logo logo--mark" aria-hidden="true" /><span className="brand-name">{site.artist.name}</span></Link>
      <nav className="nav" aria-label={lang === "lv" ? "Galvenā navigācija" : "Main"}>
        <Link className="ver-admin" href="/admin" onClick={() => setOpen(false)}>Admin</Link>
        {links.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            aria-current={path === link.href ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </Link>
        ))}
        <span className="nav-lang">
          <a href={`/api/lang?to=lv&next=${next}`} aria-current={lang === "lv" ? "true" : undefined} lang="lv">LV</a>
          {" / "}
          <a href={`/api/lang?to=en&next=${next}`} aria-current={lang === "en" ? "true" : undefined} lang="en">EN</a>
        </span>
      </nav>
      <div className="header-tools">
        <VersionSwitch />
        <span className="lang">
          <a href={`/api/lang?to=lv&next=${next}`} aria-current={lang === "lv" ? "true" : undefined} lang="lv">LV</a>
          {" / "}
          <a href={`/api/lang?to=en&next=${next}`} aria-current={lang === "en" ? "true" : undefined} lang="en">EN</a>
        </span>
        <Link href="/grozs" className="basket-btn">{t.basket} ({ids.length})</Link>
        <button className="menu-btn" aria-expanded={open} aria-label={t.menu} type="button" onClick={() => setOpen((value) => !value)}>☰</button>
      </div>
    </header>
  );
}
