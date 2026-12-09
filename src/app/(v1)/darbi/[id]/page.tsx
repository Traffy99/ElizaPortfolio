import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BuyBox } from "@/components/buy-box";
import { getWork, readSite } from "@/lib/content";
import { ScrollRail } from "@/components/v2/scroll-rail";
import { canBuy, categoryName, formatPrice, fullImage, isShown, neighbourWorks, pick, similarWorks, thumbImage, workTitle } from "@/lib/site";
import { copy } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { WorkStage } from "@/components/work-stage";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const work = getWork((await params).id);
  return { title: work && isShown(work) ? work.title : "Darbs" };
}

export default async function WorkPage({ params }: Props) {
  const { id } = await params;
  const work = getWork(id);
  if (!work || !isShown(work)) notFound();
  const lang = await getLang();
  const site = readSite();
  const t = copy[lang];
  const title = workTitle(work, lang);
  const medium = pick(work.medium, work.mediumEn, lang);
  const text = pick(work.text, work.textEn, lang);
  const price = canBuy(work) ? formatPrice(work.price) : "";
  const similar = similarWorks(site, work);
  const around = neighbourWorks(site, work);
  const prev = around.prev ? { href: `/darbi/${around.prev.id}`, label: `${t.prevWork}: ${workTitle(around.prev, lang)}` } : null;
  const next = around.next ? { href: `/darbi/${around.next.id}`, label: `${t.nextWork}: ${workTitle(around.next, lang)}` } : null;

  return (
    <>
      <section className="container work">
        <WorkStage className="work-stage reveal" prev={prev} next={next}>
          <img src={fullImage(work.img)} alt={title} />
        </WorkStage>
        <div className="work-info reveal">
          <p className="eyebrow" style={{ margin: 0 }}>
            <Link href="/galerija">{t.gallery.toUpperCase()}</Link> / {categoryName(site.categories, work.cat, lang).toUpperCase()}
          </p>
          <h1>{title}</h1>
          {price ? <p className="work-price">{price}</p> : null}
          {text ? <p className="work-desc">{text}</p> : null}
          {work.sold ? (
            <p className="muted" style={{ margin: "16px 0 0", fontSize: "var(--fs-small)" }}>
              {t.soldLine} <Link href="/#kontakti" style={{ color: "var(--fg)" }}>{t.similarOrder} →</Link>
            </p>
          ) : canBuy(work) ? (
            <BuyBox id={work.id} lang={lang} />
          ) : null}
          <dl className="specs">
            {work.size ? <div className="spec"><dt>{t.size}</dt><dd>{work.size}</dd></div> : null}
            {medium ? <div className="spec"><dt>{t.medium}</dt><dd>{medium}</dd></div> : null}
            {work.year ? <div className="spec"><dt>{t.year}</dt><dd>{work.year}</dd></div> : null}
            <div className="spec"><dt>{t.delivery}</dt><dd><Link href="/piegade">{pick(site.company.shipTime, site.company.shipTimeEn, lang) || t.shipValue} →</Link></dd></div>
          </dl>
        </div>
      </section>
      {similar.length > 0 ? <section className="container section reveal" style={{ paddingBottom: 160 }}>
        <div className="section-head" style={{ marginBottom: 64 }}>
          <h2 className="label">{t.similar}</h2>
          <Link href="/galerija" style={{ fontSize: "var(--fs-small)" }}>{t.allWorks} →</Link>
        </div>
        <ScrollRail count={similar.length} backLabel={t.scrollBack} forwardLabel={t.scrollForward}>
          {similar.map((item) => (
            <Link key={item.id} href={`/darbi/${item.id}`}>
              <img src={thumbImage(item.img)} alt="" width={Math.round(340 * item.ar)} height={340} />
              <span>{workTitle(item, lang)}{canBuy(item) ? <span className="muted"> · {formatPrice(item.price)}</span> : null}</span>
            </Link>
          ))}
        </ScrollRail>
      </section> : null}
    </>
  );
}
