import Link from "next/link";
import { copy, type Lang } from "@/lib/i18n";

export function Footer({ lang }: { lang: Lang }) {
  const t = copy[lang];
  return (
    <footer className="site-footer container reveal">
      <div className="footer-top">
        <div className="footer-col">
          <b>Elīza Skutāne</b>
          <span className="muted">{t.contactMail} · {t.contactPhone}</span>
        </div>
        <div className="footer-cols">
          <div className="footer-col">
            <b>{t.gallery}</b>
            <Link href="/galerija?kat=gleznas">{t.paintings}</Link>
            <Link href="/galerija?kat=printi">{t.prints}</Link>
            <Link href="/galerija?kat=citi">{t.other}</Link>
          </div>
          <div className="footer-col">
            <b>{t.info}</b>
            <Link href="/piegade">{t.shipping}</Link>
            <Link href="/noteikumi">{t.terms}</Link>
            <Link href="/privatums">{t.privacy}</Link>
          </div>
          <div className="footer-col">
            <b>{t.follow}</b>
            <a href="https://www.instagram.com/elizaskutane/">Instagram</a>
            <a href="#">Facebook</a>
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
