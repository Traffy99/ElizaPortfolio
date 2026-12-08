import Link from "next/link";
import { readSite } from "@/lib/content";
import { categoryName } from "@/lib/site";
import { copy, type Lang } from "@/lib/i18n";

export function Footer({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const site = readSite();
  return (
    <footer className="site-footer container reveal">
      <div className="footer-top">
        <div className="footer-col">
          <Link href="/" className="logo logo--primary" aria-label={site.artist.name} />
          <span className="muted">{site.artist.email} · {site.artist.phone}</span>
        </div>
        <div className="footer-cols">
          <div className="footer-col">
            <b>{t.gallery}</b>
            {site.categories.map((item) => (
              <Link key={item.id} href={`/galerija?kat=${item.id}`}>{categoryName(site.categories, item.id, lang)}</Link>
            ))}
          </div>
          <div className="footer-col">
            <b>{t.info}</b>
            <Link href="/piegade">{t.shipping}</Link>
            <Link href="/noteikumi">{t.terms}</Link>
            <Link href="/privatums">{t.privacy}</Link>
          </div>
          <div className="footer-col">
            <b>{t.follow}</b>
            {site.artist.instagram.startsWith("http") ? <a href={site.artist.instagram}>Instagram</a> : null}
            {site.artist.facebook.startsWith("http") ? <a href={site.artist.facebook}>Facebook</a> : null}
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>{t.payline}</span>
        <span>LV / EN</span>
      </div>
    </footer>
  );
}
