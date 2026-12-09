import type { Metadata } from "next";
import { PastShows } from "@/components/past-shows";
import { PlaceLink } from "@/components/place-link";
import { readSite } from "@/lib/content";
import { currentShow, midImage, pick } from "@/lib/site";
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
          <img className="current-photo reveal" src={midImage(showing.img)} alt="" />
          <div className="current-info reveal">
            <p className="now">{t.onView}</p>
            {pick(showing.title, showing.titleEn, lang) ? <h2>{pick(showing.title, showing.titleEn, lang)}</h2> : null}
            {pick(showing.text, showing.textEn, lang) ? <p className="desc">{pick(showing.text, showing.textEn, lang)}</p> : null}
            {pick(showing.place, showing.placeEn, lang) || showing.dates ? <p className="desc">{pick(showing.place, showing.placeEn, lang) ? <PlaceLink show={showing} lang={lang} /> : null}{pick(showing.place, showing.placeEn, lang) && showing.dates ? " · " : ""}{showing.dates}</p> : null}
          </div>
        </section>
      ) : null}
      <PastShows lang={lang} />
    </>
  );
}
