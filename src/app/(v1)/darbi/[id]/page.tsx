import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BuyBox } from "@/components/buy-box";
import { getWork, readSite } from "@/lib/content";
import { categoryName, formatPrice, similarWorks, workTitle } from "@/lib/site";
import { copy } from "@/lib/i18n";
import { getLang } from "@/lib/lang";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const work = getWork((await params).id);
  return { title: work ? work.title : "Darbs" };
}

export default async function WorkPage({ params }: Props) {
  const { id } = await params;
  const work = getWork(id);
  if (!work) notFound();
  const lang = await getLang();
  const site = readSite();
  const t = copy[lang];
  const title = workTitle(work, lang);
  const medium = lang === "en" ? work.mediumEn : work.medium;
  const similar = similarWorks(site, work);

  return (
    <>
      <section className="container work">
        <div className="work-stage reveal">
          <img src={work.img} alt={title} />
        </div>
        <div className="work-info reveal">
          <p className="eyebrow" style={{ margin: 0 }}>
            <Link href="/galerija">{t.gallery.toUpperCase()}</Link> / {categoryName(site.categories, work.cat, lang).toUpperCase()}
          </p>
          <h1>{title}</h1>
          <p className="work-price">{formatPrice(work.price)}</p>
          <p className="work-desc">{lang === "en" ? work.textEn : work.text}</p>
          {work.sold ? (
            <p className="muted" style={{ margin: "16px 0 0", fontSize: "var(--fs-small)" }}>
              {t.soldLine} <Link href="/#kontakti" style={{ color: "var(--fg)" }}>{t.similarOrder} →</Link>
            </p>
          ) : (
            <BuyBox id={work.id} lang={lang} />
          )}
          <dl className="specs">
            <div className="spec"><dt>{t.size}</dt><dd>{work.size}</dd></div>
            <div className="spec"><dt>{t.medium}</dt><dd>{medium}</dd></div>
            <div className="spec"><dt>{t.year}</dt><dd>{work.year}</dd></div>
            <div className="spec"><dt>{t.delivery}</dt><dd><Link href="/piegade">{t.shipValue} →</Link></dd></div>
          </dl>
        </div>
      </section>
      <section className="container section reveal" style={{ paddingBottom: 160 }}>
        <div className="section-head" style={{ marginBottom: 64 }}>
          <h2 className="label">{t.similar}</h2>
          <Link href="/galerija" style={{ fontSize: "var(--fs-small)" }}>{t.allWorks} →</Link>
        </div>
        <div className="more">
          {similar.map((item) => (
            <Link key={item.id} href={`/darbi/${item.id}`}>
              <img src={item.img} alt="" width={Math.round(340 * item.ar)} height={340} />
              <span>{workTitle(item, lang)} <span className="muted">· {formatPrice(item.price)}</span></span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
