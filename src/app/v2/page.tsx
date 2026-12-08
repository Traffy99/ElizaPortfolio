import Link from "next/link";
import { ArrowIcon } from "@/components/v2/frame";
import { WorkRail } from "@/components/v2/rail";
import { WORKS } from "@/lib/catalog";
import { copy } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { v2copy } from "@/lib/v2-copy";

export default async function V2Page() {
  const lang = await getLang();
  const t = copy[lang];
  const v = v2copy[lang];
  const originals = WORKS.filter((work) => work.cat === "gleznas").length;
  const prints = WORKS.filter((work) => work.cat === "printi").length;
  const years = ["[2025]", "[2024]", "[2023]"];

  return (
    <>
      <section className="container bento" aria-label={lang === "lv" ? "Ievads" : "Introduction"}>
        <Link href="/v2/darbi/stag" className="hero-art zoom">
          <img src="/img/stag.jpg" alt={lang === "en" ? "Painting: a stag and an owl in an autumn wood" : "Glezna: briedis un pūce rudens mežā"} />
          <span className="bar">
            <span className="pill pill--bg"><b>{lang === "en" ? "Autumn stag" : "Rudens briedis"}</b>&nbsp;· €150</span>
            <span className="pill pill--btn">{v.seeWork} →</span>
          </span>
        </Link>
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
            <Link href="/v2/izstades" className="mini mini--show lift zoom">
              <span className="ph"><img src="/img/lowtide.jpg" alt="" /></span>
              <span className="txt">
                <span className="tag">{t.now}</span>
                <b>{t.showName}</b>
                <span className="muted" style={{ fontSize: "var(--fs-small)" }}>{v.venue} · {v.datesValue}</span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((copyIndex) => (
            <span key={copyIndex} style={{ display: "inline-flex", gap: 48 }}>
              <span>{t.paintings}</span><span className="star">✦</span>
              <span>{t.prints}</span><span className="star">✦</span>
              <span>{t.other === "Citi" ? "Zīmējumi" : "Drawings"}</span><span className="star">✦</span>
              <span>{v.orders}</span><span className="star">✦</span>
              <span>{t.shows}</span><span className="star">✦</span>
            </span>
          ))}
        </div>
      </div>

      <section className="container block tiles">
        <Link href="/v2/galerija" className="tile zoom lift"><img src="/img/pelicans.jpg" alt="" /><span className="round"><ArrowIcon /></span><span className="label"><b>{t.paintings}</b><span>{originals} {v.originals}</span></span></Link>
        <Link href="/v2/galerija" className="tile zoom lift"><img src="/img/flamingo.jpg" alt="" /><span className="round"><ArrowIcon /></span><span className="label"><b>{t.prints}</b><span>{prints} {v.printsWord}</span></span></Link>
        <Link href="/v2/galerija" className="tile zoom lift"><img src="/img/squirrels.jpg" alt="" /><span className="round"><ArrowIcon /></span><span className="label"><b>{t.other}</b><span>{v.ink}</span></span></Link>
      </section>

      <WorkRail lang={lang} />

      <section id="pasutijumi" className="container block">
        <div className="commission">
          <div className="copy">
            <p className="kicker">{v.orders}</p>
            <h2 className="h2">{v.madeForYou}</h2>
            <p className="lead">{v.commissionLead}</p>
            <Link href="/v2/kontakti" className="pill pill--btn">{v.apply} →</Link>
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
          <Link href="/v2/kontakti" className="more-link">{v.learn} →</Link>
        </div>
        <div className="biz-card lift zoom"><span className="ph"><img src="/img/owl.jpg" alt="" /></span><div className="txt"><b>{v.office}</b><p>{v.short}</p></div></div>
        <div className="biz-card lift zoom"><span className="ph"><img src="/img/squirrel.jpg" alt="" /></span><div className="txt"><b>{v.gifts}</b><p>{v.short}</p></div></div>
        <div className="biz-card lift zoom"><span className="ph"><img src="/img/dragon.jpg" alt="" /></span><div className="txt"><b>{v.collab}</b><p>{v.short}</p></div></div>
      </section>

      <section id="izstades" className="container block">
        <div className="head-row"><h2 className="h2">{t.shows}</h2><Link href="/v2/izstades" className="more-link">{t.allShows} →</Link></div>
        <div className="shows">
          <div className="show is-now lift"><span className="when">{t.now}</span><span><b>{t.showName}</b><span className="place">{t.showPlace}</span></span></div>
          {years.map((year) => (
            <div className="show lift" key={year}><span className="when">{year}</span><span><b>{t.showName}</b><span className="place">{t.showPlace}</span></span></div>
          ))}
        </div>
      </section>

      <section id="par-mani" className="container about">
        <img src="/img/eliza.jpg" alt={lang === "en" ? "Elīza Skutāne with her paintings" : "Elīza Skutāne pie savām gleznām"} />
        <div className="quote">
          <p className="kicker" style={{ margin: 0 }}>{t.about}</p>
          <p className="q">{v.quote}</p>
          <div className="sig"><span>Elīza Skutāne</span><a href="#par-mani" className="more-link">{t.readMore} →</a></div>
        </div>
      </section>
    </>
  );
}
