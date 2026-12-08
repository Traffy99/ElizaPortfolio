import Link from "next/link";
import { ArrowIcon } from "@/components/v2/frame";
import { WorkRail } from "@/components/v2/rail";
import { readSite } from "@/lib/content";
import { categoryName, currentShow, formatPrice, workTitle } from "@/lib/site";
import { copy } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { v2copy } from "@/lib/v2-copy";

export default async function V2Page() {
  const lang = await getLang();
  const site = readSite();
  const t = copy[lang];
  const v = v2copy[lang];
  const featured = site.works.find((work) => work.id === site.hero[0]) ?? site.works[0];
  const showing = currentShow(site);
  const past = site.shows.filter((show) => show.id !== showing?.id);

  return (
    <>
      <section className="container bento" aria-label={lang === "lv" ? "Ievads" : "Introduction"}>
        {featured ? (
          <Link href={`/v2/darbi/${featured.id}`} className="hero-art zoom">
            <img src={featured.img} alt={workTitle(featured, lang)} />
            <span className="bar">
              <span className="pill pill--bg"><b>{workTitle(featured, lang)}</b>&nbsp;· {formatPrice(featured.price)}</span>
              <span className="pill pill--btn">{v.seeWork} →</span>
            </span>
          </Link>
        ) : null}
        <div className="hero-side">
          <div className="intro card-alt">
            <p className="kicker" style={{ margin: 0 }}>{t.eyebrow}</p>
            <div><h1>{v.heroTitle}</h1><p className="lead">{v.heroLead}</p></div>
            <Link href="/v2/galerija" className="pill pill--btn">{t.toGallery} →</Link>
          </div>
          <div className="mini-row">
            <a href="#pasutijumi" className="mini mini--badge lift">
              <span className="round"><ArrowIcon /></span>
              <span><b>{v.commission}</b><span className="sub">{v.commissionSub}</span></span>
            </a>
            {showing ? (
              <Link href="/v2/izstades" className="mini mini--show lift zoom">
                <span className="ph"><img src={showing.img} alt="" /></span>
                <span className="txt">
                  <span className="tag">{t.now}</span>
                  <b>{lang === "en" ? showing.titleEn : showing.title}</b>
                  <span className="muted" style={{ fontSize: "var(--fs-small)" }}>{lang === "en" ? showing.placeEn : showing.place} · {showing.dates}</span>
                </span>
              </Link>
            ) : null}
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((copyIndex) => (
            <span key={copyIndex} style={{ display: "inline-flex", gap: 48 }}>
              {site.categories.map((item) => (
                <span key={item.id} style={{ display: "contents" }}><span>{categoryName(site.categories, item.id, lang)}</span><span className="star">✦</span></span>
              ))}
              <span>{v.orders}</span><span className="star">✦</span>
              <span>{t.shows}</span><span className="star">✦</span>
            </span>
          ))}
        </div>
      </div>

      <section className="container block tiles">
        {site.categories.map((item) => {
          const group = site.works.filter((work) => work.cat === item.id);
          const image = group[0]?.img;
          if (!image) return null;
          return (
            <Link key={item.id} href={`/v2/galerija?kat=${item.id}`} className="tile zoom lift">
              <img src={image} alt="" />
              <span className="round"><ArrowIcon /></span>
              <span className="label"><b>{categoryName(site.categories, item.id, lang)}</b><span>{group.length}</span></span>
            </Link>
          );
        })}
      </section>

      <WorkRail lang={lang} />

      <section id="pasutijumi" className="container block">
        <div className="commission">
          <div className="copy">
            <p className="kicker">{v.orders}</p>
            <h2 className="h2">{v.madeForYou}</h2>
            <p className="lead">{v.commissionLead}</p>
            <a href="#kontakti" className="pill pill--btn">{v.apply} →</a>
          </div>
          <div className="steps">
            <div className="step"><span className="n">01</span><span><b>{v.idea}</b><span className="d">{v.ideaD}</span></span></div>
            <div className="step"><span className="n">02</span><span><b>{v.sketch}</b><span className="d">{v.sketchD}</span></span></div>
            <div className="step"><span className="n">03</span><span><b>{v.painting}</b><span className="d">{v.paintingD}</span></span></div>
          </div>
        </div>
      </section>

      <section id="uznemumiem" className="container block biz">
        <div className="biz-intro">
          <p className="kicker">{t.business}</p>
          <h2 className="h2" style={{ fontSize: "clamp(30px, 3.2vw, 44px)" }}>{v.forWork}</h2>
          <a href="#kontakti" className="more-link">{v.learn} →</a>
        </div>
        <div className="biz-card lift zoom"><span className="ph"><img src="/img/owl.jpg" alt="" /></span><div className="txt"><b>{v.office}</b><p>{v.short}</p></div></div>
        <div className="biz-card lift zoom"><span className="ph"><img src="/img/squirrel.jpg" alt="" /></span><div className="txt"><b>{v.gifts}</b><p>{v.short}</p></div></div>
        <div className="biz-card lift zoom"><span className="ph"><img src="/img/dragon.jpg" alt="" /></span><div className="txt"><b>{v.collab}</b><p>{v.short}</p></div></div>
      </section>

      <section id="izstades" className="container block">
        <div className="head-row"><h2 className="h2">{t.shows}</h2><Link href="/v2/izstades" className="more-link">{t.allShows} →</Link></div>
        <div className="shows">
          {showing ? <div className="show is-now lift"><span className="when">{t.now}</span><span><b>{lang === "en" ? showing.titleEn : showing.title}</b><span className="place">{lang === "en" ? showing.placeEn : showing.place}</span></span></div> : null}
          {past.map((show) => (
            <div className="show lift" key={show.id}><span className="when">{show.year}</span><span><b>{lang === "en" ? show.titleEn : show.title}</b><span className="place">{lang === "en" ? show.placeEn : show.place}</span></span></div>
          ))}
        </div>
      </section>

      <section id="par-mani" className="container about">
        <img src="/img/eliza.jpg" alt={lang === "en" ? "Elīza Skutāne with her paintings" : "Elīza Skutāne pie savām gleznām"} />
        <div className="quote">
          <p className="kicker" style={{ margin: 0 }}>{t.about}</p>
          <p className="q">{v.quote}</p>
          <div className="sig"><span>{site.artist.name}</span><a href="#par-mani" className="more-link">{t.readMore} →</a></div>
        </div>
      </section>
    </>
  );
}
