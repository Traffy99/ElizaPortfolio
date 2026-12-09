import Link from "next/link";
import { PlaceLink } from "@/components/place-link";
import { ArrowIcon } from "@/components/v2/frame";
import { WorkRail } from "@/components/v2/rail";
import { readSite } from "@/lib/content";
import { canBuy, categoryName, currentShow, formatPrice, isShown, midImage, pastShows, pick, thumbImage, workTitle } from "@/lib/site";
import { copy } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { v2copy } from "@/lib/v2-copy";

export default async function V2Page() {
  const lang = await getLang();
  const site = readSite();
  const t = copy[lang];
  const v = v2copy[lang];
  const featured = site.hero.map((id) => site.works.find((work) => work.id === id)).find((work) => work && isShown(work)) ?? site.works.find(isShown);
  const showing = currentShow(site);
  const past = pastShows(site).slice(0, showing ? 4 : 5);
  const businessOffer = site.offers.find((item) => item.id === "business");
  const businessLead = businessOffer ? pick(businessOffer.text, businessOffer.textEn, lang) : "";

  return (
    <>
      <section className="container bento" aria-label={lang === "lv" ? "Ievads" : "Introduction"}>
        {featured ? (
          <Link href={`/v2/darbi/${featured.id}`} className="hero-art zoom">
            <img src={midImage(featured.img)} alt={workTitle(featured, lang)} />
            <span className="bar">
              <span className="pill pill--bg"><b>{workTitle(featured, lang)}</b>{canBuy(featured) ? <>&nbsp;· {formatPrice(featured.price)}</> : null}</span>
              <span className="pill pill--btn">{v.seeWork} →</span>
            </span>
          </Link>
        ) : null}
        <div className="hero-side">
          <div className="intro card-alt">
            {pick(site.home.eyebrow, site.home.eyebrowEn, lang) ? <p className="kicker" style={{ margin: 0 }}>{pick(site.home.eyebrow, site.home.eyebrowEn, lang)}</p> : null}
            <div>{pick(site.home.title, site.home.titleEn, lang) ? <h1>{pick(site.home.title, site.home.titleEn, lang)}</h1> : null}{pick(site.home.lead, site.home.leadEn, lang) ? <p className="lead">{pick(site.home.lead, site.home.leadEn, lang)}</p> : null}</div>
            <Link href="/v2/galerija" className="pill pill--btn">{t.toGallery} →</Link>
          </div>
          <div className="mini-row">
            <Link href="/v2/piedavajums/commission" className="mini mini--badge lift">
              <span className="mini-top"><span className="round"><ArrowIcon /></span></span>
              <span className="mini-body"><b>{v.commission}</b><span className="sub">{v.commissionSub}</span></span>
            </Link>
            {showing ? (
              <div className="mini mini--show lift">
                <Link href="/v2/izstades" className="mini-top" aria-label={t.shows}>
                  <img src={thumbImage(showing.img)} alt="" />
                  <span className="tag">{t.now}</span>
                  <span className="round"><ArrowIcon /></span>
                </Link>
                <span className="mini-body">
                  <span className="tag tag--inline">{t.now}</span>
                  <b><Link href="/v2/izstades">{lang === "en" ? showing.titleEn : showing.title}</Link></b>
                  <span className="sub"><PlaceLink show={showing} lang={lang} />{showing.dates ? <> · {showing.dates}</> : null}</span>
                </span>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="container block tiles">
        {site.categories.map((item) => {
          const group = site.works.filter((work) => work.cat === item.id && isShown(work));
          const image = item.img || group[0]?.img;
          if (!image) return null;
          return (
            <Link key={item.id} href={`/v2/galerija?kat=${item.id}`} className="tile zoom lift">
              <img src={thumbImage(image)} alt="" />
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
            {pick(site.home.commissionTitle, site.home.commissionTitleEn, lang) ? <h2 className="h2">{pick(site.home.commissionTitle, site.home.commissionTitleEn, lang)}</h2> : null}
            {pick(site.home.commissionLead, site.home.commissionLeadEn, lang) ? <p className="lead">{pick(site.home.commissionLead, site.home.commissionLeadEn, lang)}</p> : null}
            <Link href="/v2/piedavajums/commission" className="pill pill--btn">{v.apply} →</Link>
          </div>
          <div className="steps">
            {site.home.steps.map((step, index) => {
              const title = pick(step.title, step.titleEn, lang);
              const text = pick(step.text, step.textEn, lang);
              if (!title && !text) return null;
              return <div className="step" key={index}><span className="n">0{index + 1}</span><span>{title ? <b>{title}</b> : null}{text ? <span className="d">{text}</span> : null}</span></div>;
            })}
          </div>
        </div>
      </section>

      <section id="uznemumiem" className="container block">
        <div className="commission">
          <div className="copy">
            <p className="kicker">{t.business}</p>
            <h2 className="h2">{v.forWork}</h2>
            {businessLead ? <p className="lead">{businessLead}</p> : null}
            <Link href="/v2/piedavajums/business" className="pill pill--btn">{v.learn} →</Link>
          </div>
          <div className="steps">
            {site.business.map((card) => {
              const title = pick(card.title, card.titleEn, lang);
              const text = pick(card.text, card.textEn, lang);
              return (
                <div className="step step--photo" key={card.id}>
                  <img src={thumbImage(card.img)} alt="" />
                  <span>{title ? <b>{title}</b> : null}{text ? <span className="d">{text}</span> : null}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="izstades" className="container block">
        <div className="head-row"><h2 className="h2">{t.shows}</h2><Link href="/v2/izstades" className="more-link">{t.allShows} →</Link></div>
        <div className="shows shows--home">
          {showing ? <div className="show is-now lift"><img src={thumbImage(showing.img)} alt="" /><span className="when">{t.now}</span><span><b>{lang === "en" ? showing.titleEn : showing.title}</b><span className="place"><PlaceLink show={showing} lang={lang} /></span></span></div> : null}
          {past.map((show) => (
            <div className="show lift" key={show.id}><img src={thumbImage(show.img)} alt="" />{show.year ? <span className="when">{show.year}</span> : null}<span>{pick(show.title, show.titleEn, lang) ? <b>{pick(show.title, show.titleEn, lang)}</b> : null}{pick(show.place, show.placeEn, lang) ? <span className="place"><PlaceLink show={show} lang={lang} /></span> : null}</span></div>
          ))}
        </div>
      </section>

      <section id="par-mani" className="container about">
        <img src={midImage(site.home.portrait)} alt={site.artist.name} />
        <div className="quote">
          <p className="kicker" style={{ margin: 0 }}>{t.about}</p>
          {pick(site.home.quote, site.home.quoteEn, lang) ? <p className="q">{pick(site.home.quote, site.home.quoteEn, lang)}</p> : null}
          <div className="sig"><span>{site.artist.name}</span></div>
        </div>
      </section>
    </>
  );
}
