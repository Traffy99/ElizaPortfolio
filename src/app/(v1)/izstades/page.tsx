import type { Metadata } from "next";
import { PastShows } from "@/components/past-shows";
import { readSite } from "@/lib/content";
import { currentShow } from "@/lib/site";
import { copy } from "@/lib/i18n";
import { getLang } from "@/lib/lang";

export const metadata: Metadata = { title: "Izstādes" };

export default async function ShowsPage() {
  const lang = await getLang();
  const t = copy[lang];
  const showing = currentShow(readSite());
  return (
    <>
      <section className="container reveal" style={{ paddingTop: 72 }}>
        <p className="eyebrow">{t.showsEyebrow}</p>
        <h1 className="display">{t.showsTitle1}<br />{t.showsTitle2}</h1>
      </section>
      {showing ? (
        <section className="container current">
          <div className="zoom reveal"><img src={showing.img} alt={lang === "en" ? showing.titleEn : showing.title} /></div>
          <div className="current-info reveal">
            <p className="now">{t.onView}</p>
            <h2>{lang === "en" ? showing.titleEn : showing.title}</h2>
            <p className="desc">{lang === "en" ? showing.textEn : showing.text}</p>
            <p className="desc">{lang === "en" ? showing.placeEn : showing.place} · {showing.dates}</p>
          </div>
        </section>
      ) : null}
      <PastShows lang={lang} />
    </>
  );
}
