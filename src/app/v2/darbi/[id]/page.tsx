import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { V2Buy } from "@/components/v2/buy";
import { WORKS, formatPrice, getWork } from "@/lib/catalog";
import { copy } from "@/lib/i18n";
import { getLang } from "@/lib/lang";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const work = getWork((await params).id);
  return { title: work ? work.title : "Darbs" };
}

export default async function Page({ params }: Props) {
  const work = getWork((await params).id);
  if (!work) notFound();
  const lang = await getLang();
  const t = copy[lang];
  const title = lang === "en" ? work.titleEn : work.title;
  const similar = WORKS.filter((item) => item.id !== work.id && item.cat === work.cat).slice(0, 4);

  return (
    <>
      <article className="v2-work">
        <img src={work.img} alt={title} />
        <div>
          <p className="v2-kicker">{t.kind[work.cat]}</p>
          <h1>{title}</h1>
          <p className="v2-price">{formatPrice(work.price)}</p>
          <p className="v2-note">[Divas vai trīs rindas par šo darbu — kur tas radies un ko tas stāsta.]</p>
          {work.sold ? <p className="v2-sold" style={{ marginTop: 24 }}>{t.soldLine}</p> : <V2Buy id={work.id} lang={lang} />}
          <div className="v2-facts">
            <div className="v2-fact"><span>{t.size}</span><b>{work.size}</b></div>
            <div className="v2-fact"><span>{t.medium}</span><b>{lang === "en" ? work.mediumEn : work.medium}</b></div>
            <div className="v2-fact"><span>{t.year}</span><b>{t.yearValue}</b></div>
          </div>
        </div>
      </article>
      <section className="v2-block">
        <p className="v2-label">{t.similar}</p>
        {similar.map((item) => (
          <Link className="v2-row" key={item.id} href={`/v2/darbi/${item.id}`}>
            <img src={item.img} alt="" />
            <b>{lang === "en" ? item.titleEn : item.title}</b>
            <span className="v2-kind">{t.kind[item.cat]}</span>
            <span className="v2-money">{formatPrice(item.price)}</span>
          </Link>
        ))}
      </section>
    </>
  );
}
