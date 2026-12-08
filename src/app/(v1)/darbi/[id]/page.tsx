import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BuyBox } from "@/components/buy-box";
import { WORKS, formatPrice, getWork } from "@/lib/catalog";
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
  const t = copy[lang];
  const title = lang === "en" ? work.titleEn : work.title;
  const medium = lang === "en" ? work.mediumEn : work.medium;
  const similar = WORKS.filter((item) => item.id !== work.id && item.cat === work.cat).slice(0, 4);

  return (
    <>
      <section className="container work">
        <div className="work-stage reveal">
          <img src={work.img} alt={title} />
        </div>
        <div className="work-info reveal">
          <p className="eyebrow" style={{ margin: 0 }}>
            <Link href="/galerija">{t.gallery.toUpperCase()}</Link> / {t.kind[work.cat].toUpperCase()}
          </p>
          <h1>{title}</h1>
          <p className="work-price">{formatPrice(work.price)}</p>
          <p className="work-desc">[Divas vai trīs rindas par šo darbu — kur tas radies un ko tas stāsta.]</p>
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
            <div className="spec"><dt>{t.year}</dt><dd>{t.yearValue}</dd></div>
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
              <span>{lang === "en" ? item.titleEn : item.title} <span className="muted">· {formatPrice(item.price)}</span></span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
