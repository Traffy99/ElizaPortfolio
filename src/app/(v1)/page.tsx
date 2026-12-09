import Link from "next/link";
import { ContactBlock } from "@/components/contact-block";
import { Hero } from "@/components/hero";
import { Offers } from "@/components/offers";
import { PlaceLink } from "@/components/place-link";
import { WorkGrid } from "@/components/work-grid";
import { readSite } from "@/lib/content";
import { currentShow, midImage, pastShows, pick, thumbImage } from "@/lib/site";
import { copy } from "@/lib/i18n";
import { getLang } from "@/lib/lang";

export default async function HomePage() {
  const lang = await getLang();
  const site = readSite();
  const t = copy[lang];
  const showing = currentShow(site);
  const past = pastShows(site);
  return (
    <>
      <Hero lang={lang} />
      <section id="galerija" className="container section">
        <WorkGrid lang={lang} variant="home" />
      </section>
      <Offers lang={lang} />
      <section id="izstades" className="container section">
        <div className="section-head reveal" style={{ marginBottom: 64 }}>
          <h2 className="label">{t.showsLabel}</h2>
          <Link href="/izstades" style={{ fontSize: "var(--fs-small)" }}>{t.allShows} →</Link>
        </div>
        <div className="timeline">
          {showing ? (
            <div className="tl-item is-now reveal">
              <img className="tl-img" src={thumbImage(showing.img)} alt="" />
              <span className="tl-dot" />
              <span className="tl-when">{t.now}</span>
              <span className="tl-title">{lang === "en" ? showing.titleEn : showing.title}</span>
              <span className="tl-place"><PlaceLink show={showing} lang={lang} /></span>
            </div>
          ) : null}
          {past.map((show) => (
            <div className="tl-item reveal" key={show.id}>
              <img className="tl-img" src={thumbImage(show.img)} alt="" />
              <span className="tl-dot" />
              {show.year ? <span className="tl-when">{show.year}</span> : null}
              <span className="tl-title">{lang === "en" ? show.titleEn : show.title}</span>
              <span className="tl-place"><PlaceLink show={show} lang={lang} /></span>
            </div>
          ))}
        </div>
      </section>
      <section id="par-mani" className="container section about">
        <img className="about-photo reveal" src={midImage(site.home.portrait)} alt={site.artist.name} />
        <div className="about-card reveal">
          <h2 className="label" style={{ marginBottom: 18 }}>{t.about}</h2>
          {pick(site.home.about, site.home.aboutEn, lang) ? <p>{pick(site.home.about, site.home.aboutEn, lang)}</p> : null}
        </div>
      </section>
      <section id="kontakti" className="container section reveal">
        <ContactBlock lang={lang} />
      </section>
    </>
  );
}
