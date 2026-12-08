import type { Metadata } from "next";
import { PastShows } from "@/components/past-shows";
import { copy } from "@/lib/i18n";
import { getLang } from "@/lib/lang";

export const metadata: Metadata = { title: "Izstādes" };

export default async function ShowsPage() {
  const lang = await getLang();
  const t = copy[lang];
  return (
    <>
      <section className="container reveal" style={{ paddingTop: 72 }}>
        <p className="eyebrow">{t.showsEyebrow}</p>
        <h1 className="display">{t.showsTitle1}<br />{t.showsTitle2}</h1>
      </section>
      <section className="container current">
        <div className="zoom reveal"><img src="/img/lowtide.jpg" alt={t.showName} /></div>
        <div className="current-info reveal">
          <p className="now">{t.onView}</p>
          <h2>{t.showName}</h2>
          <p className="desc">{t.showNowText}</p>
          <a href="#karte" className="link-u">{t.howToGet}</a>
        </div>
      </section>
      <PastShows lang={lang} />
    </>
  );
}
