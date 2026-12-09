import type { Metadata } from "next";
import Link from "next/link";
import { PlaceLink } from "@/components/place-link";
import { readSite } from "@/lib/content";
import { currentShow, midImage, pastShows, pick, thumbImage } from "@/lib/site";
import { copy } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { v2copy } from "@/lib/v2-copy";

export const metadata: Metadata = { title: "Izstādes" };

export default async function Page() {
  const lang = await getLang();
  const t = copy[lang];
  const v = v2copy[lang];
  const site = readSite();
  const showing = currentShow(site);
  const past = pastShows(site);
  return (
    <>
      <section className="container" style={{ paddingTop: 24 }}>
        <p className="crumb"><Link href="/v2">{v.home}</Link> / {t.shows}</p>
        <h1 className="h-page" style={{ marginBottom: 32 }}>{t.shows}</h1>
        {showing ? (
          <div className="cta-band">
            <div className="cta-top">
              <div>
                <span className="tag">{v.onView}</span>
                {pick(showing.title, showing.titleEn, lang) ? <h2>{pick(showing.title, showing.titleEn, lang)}</h2> : null}
                {pick(showing.text, showing.textEn, lang) ? <p>{pick(showing.text, showing.textEn, lang)}</p> : null}
              </div>
              <img className="cta-photo" src={midImage(showing.img)} alt="" />
            </div>
            {pick(showing.place, showing.placeEn, lang) || showing.dates ? (
              <div className="facts">
                {pick(showing.place, showing.placeEn, lang) ? <div className="fact"><span>{v.place}</span><br /><b><PlaceLink show={showing} lang={lang} /></b></div> : null}
                {showing.dates ? <div className="fact"><span>{v.dates}</span><br /><b>{showing.dates}</b></div> : null}
              </div>
            ) : null}
          </div>
        ) : null}
      </section>
      <section className="container block" style={{ paddingTop: "var(--section-gap)" }}>
        <h2 className="h2-sm" style={{ marginBottom: 32 }}>{v.past}</h2>
        <div className="past-grid">
          {past.map((item) => (
            <div className="past-card lift" key={item.id}>
              <div className="txt">{item.year ? <span className="tag tag--outline">{item.year}</span> : null}{pick(item.title, item.titleEn, lang) ? <b>{pick(item.title, item.titleEn, lang)}</b> : null}{pick(item.place, item.placeEn, lang) ? <span className="place"><PlaceLink show={item} lang={lang} /></span> : null}</div>
              <img className="ph" src={thumbImage(item.img)} alt="" />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
