"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import { useSite } from "@/components/site-provider";
import { categoryName, isShown, thumbImage } from "@/lib/site";
import { ContactForm } from "@/components/contact-form";
import { ThemeSwitch } from "@/components/theme-switch";
import { ToTop } from "@/components/to-top";
import { VersionSwitch } from "@/components/version-switch";
import { copy, type Lang } from "@/lib/i18n";
import { v2copy } from "@/lib/v2-copy";

const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>
);

export function ArrowIcon() {
  return <Arrow />;
}

export function ContactBand({ lang, heading = "h2", image }: { lang: Lang; heading?: "h1" | "h2"; image?: string }) {
  const v = v2copy[lang];
  const site = useSite();
  const found = image || site.works.find(isShown)?.img;
  const photo = found ? thumbImage(found) : site.home.portrait;
  const Title = heading;
  return (
    <div className="cta-band">
      <div className="cta-top">
        <div>
          <Title>{v.contactTitle}</Title>
          <p>{v.contactLead}</p>
        </div>
        {photo ? <img className="cta-photo" src={photo} alt="" /> : null}
      </div>
      <ContactForm lang={lang} />
    </div>
  );
}

export function V2Frame({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const t = copy[lang];
  const v = v2copy[lang];
  const site = useSite();
  const path = usePathname() || "/v2";
  const { ids } = useCart();
  const [open, setOpen] = useState(false);
  const next = encodeURIComponent(path);
  const links = [
    { href: "/v2/galerija", label: t.gallery },
    { href: "/v2/izstades", label: t.shows },
    { href: "/v2/kontakti", label: t.contact },
  ];

  return (
    <div className={`v2-root${open ? " open" : ""}`}>
      <div className="container header-wrap">
        <header className={`site-header${open ? " open" : ""}`}>
          <Link href="/v2" className="brand" aria-label={site.artist.name}><span className="logo logo--primary logo--header" /></Link>
          <nav className="nav" aria-label={lang === "lv" ? "Galvenā navigācija" : "Main"}>
            <Link className="ver-admin" href="/admin" onClick={() => setOpen(false)}>Admin</Link>
            {links.map((link) => (
              <Link key={link.href} href={link.href} aria-current={path === link.href ? "page" : undefined} onClick={() => setOpen(false)}>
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
            <Link href="/v2/grozs" className="basket">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
              <span className="basket-label">{t.basket} · </span>{ids.length}
            </Link>
            <button className="menu-btn" type="button" aria-expanded={open} aria-label={t.menu} onClick={() => setOpen((value) => !value)}>☰</button>
          </div>
        </header>
      </div>
      <main className={path === "/v2" ? undefined : "inner"}>{children}</main>
      {path === "/v2/kontakti" || path.startsWith("/v2/piedavajums/") ? null : (
        <section id="kontakti" className="container">
          <ContactBand lang={lang} />
        </section>
      )}
      <div className="container">
        <footer className="site-footer">
          <Link href="/v2" className="logo logo--mark logo--footer" aria-label={site.artist.name} />
          <div className="footer-cols">
            <div className="footer-col"><b>{t.gallery}</b>{site.categories.map((item) => <Link key={item.id} href={`/v2/galerija?kat=${item.id}`}>{categoryName(site.categories, item.id, lang)}</Link>)}</div>
            <div className="footer-col"><b>{t.info}</b><Link href="/piegade">{t.shipping}</Link><Link href="/noteikumi">{t.terms}</Link><Link href="/privatums">{t.privacy}</Link></div>
            <div className="footer-col">
              <b>{t.contactMe}</b>
              {site.artist.email ? <span>{site.artist.email}</span> : null}
              {site.artist.phone ? <span>{site.artist.phone}</span> : null}
              {site.artist.facebook.startsWith("http") ? <a href={site.artist.facebook}>Facebook</a> : null}
              {site.artist.instagram.startsWith("http") ? <a href={site.artist.instagram}>Instagram</a> : null}
            </div>
          </div>
        </footer>
        <div className="footer-bottom">
          <span>© 2026 {site.artist.name}</span>
          <span>{v.payLine}</span>
          <span><b>{lang === "lv" ? "LV" : "EN"}</b> / {lang === "lv" ? "EN" : "LV"}</span>
        </div>
      </div>
      <ToTop lang={lang} />
      <ThemeSwitch />
    </div>
  );
}
