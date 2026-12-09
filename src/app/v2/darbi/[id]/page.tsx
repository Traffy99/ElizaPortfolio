import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { V2Buy } from "@/components/v2/buy";
import { ScrollRail } from "@/components/v2/scroll-rail";
import { getWork, readSite } from "@/lib/content";
import { canBuy, categoryName, formatPrice, fullImage, isShown, neighbourWorks, pick, similarWorks, thumbImage, workTitle } from "@/lib/site";
import { copy } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { WorkStage } from "@/components/work-stage";
import { v2copy } from "@/lib/v2-copy";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const work = getWork((await params).id);
  return { title: work && isShown(work) ? work.title : "Darbs" };
}

export default async function Page({ params }: Props) {
  const work = getWork((await params).id);
  if (!work || !isShown(work)) notFound();
  const lang = await getLang();
  const site = readSite();
  const t = copy[lang];
  const v = v2copy[lang];
  const title = workTitle(work, lang);
  const text = pick(work.text, work.textEn, lang);
  const medium = pick(work.medium, work.mediumEn, lang);
  const price = canBuy(work) ? formatPrice(work.price) : "";
  const similar = similarWorks(site, work);
  const around = neighbourWorks(site, work);
  const prev = around.prev ? { href: `/v2/darbi/${around.prev.id}`, label: `${t.prevWork}: ${workTitle(around.prev, lang)}` } : null;
  const next = around.next ? { href: `/v2/darbi/${around.next.id}`, label: `${t.nextWork}: ${workTitle(around.next, lang)}` } : null;
  const specs = [
    [t.size, work.size],
    [t.medium, medium],
    [t.year, work.year],
  ].filter(([, value]) => value.trim());

  return (
    <>
      <section className="container work">
        <WorkStage className="work-stage" prev={prev} next={next}><img src={fullImage(work.img)} alt={title} /></WorkStage>
        <div className="work-side">
          <div className="work-main card-alt">
            <p className="crumb"><Link href="/v2/galerija">{t.gallery}</Link> / {categoryName(site.categories, work.cat, lang)}</p>
            <h1>{title}</h1>
            {price ? <p className="price">{price}</p> : null}
            {text ? <p className="desc">{text}</p> : null}
            <V2Buy id={work.id} lang={lang} sold={work.sold} buy={canBuy(work)} />
          </div>
          {specs.length > 0 ? (
            <dl className="specs card-alt">
              {specs.map(([label, value]) => <span key={label} style={{ display: "contents" }}><dt>{label}</dt><dd>{value}</dd></span>)}
            </dl>
          ) : null}
          <div className="delivery">
            <span><b>{v.ship}</b> · {pick(site.company.shipTime, site.company.shipTimeEn, lang) || v.shipValue}</span>
            <Link href="/v2/piegade">{v.more} →</Link>
          </div>
        </div>
      </section>
      {similar.length > 0 ? <section className="block similar" style={{ paddingTop: "var(--section-gap)" }}>
        <div className="container"><h2 className="h2-sm" style={{ marginBottom: 32 }}>{t.similar}</h2></div>
        <ScrollRail count={similar.length} backLabel={t.scrollBack} forwardLabel={t.scrollForward}>
          {similar.map((item) => (
            <Link className="art-card lift" key={item.id} href={`/v2/darbi/${item.id}`}>
              <span className="art-frame"><img src={thumbImage(item.img)} alt="" /></span>
              <span className="art-row"><b style={{ fontSize: 15 }}>{workTitle(item, lang)}</b>{canBuy(item) ? <span style={{ fontSize: 15 }}>{formatPrice(item.price)}</span> : null}</span>
            </Link>
          ))}
        </ScrollRail>
      </section> : null}
    </>
  );
}
