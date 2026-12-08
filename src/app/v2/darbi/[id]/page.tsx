import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { V2Buy } from "@/components/v2/buy";
import { ScrollRail } from "@/components/v2/scroll-rail";
import { getWork, readSite } from "@/lib/content";
import { categoryName, formatPrice, similarWorks, workTitle } from "@/lib/site";
import { copy } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { v2copy } from "@/lib/v2-copy";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const work = getWork((await params).id);
  return { title: work ? work.title : "Darbs" };
}

export default async function Page({ params }: Props) {
  const work = getWork((await params).id);
  if (!work) notFound();
  const lang = await getLang();
  const site = readSite();
  const t = copy[lang];
  const v = v2copy[lang];
  const title = workTitle(work, lang);
  const similar = similarWorks(site, work);

  return (
    <>
      <section className="container work">
        <div className="work-stage"><img src={work.img} alt={title} /></div>
        <div className="work-side">
          <div className="work-main card-alt">
            <p className="crumb"><Link href="/v2/galerija">{t.gallery}</Link> / {categoryName(site.categories, work.cat, lang)}</p>
            <h1>{title}</h1>
            <p className="price">{formatPrice(work.price)}</p>
            <p className="desc">{lang === "en" ? work.textEn : work.text}</p>
            <V2Buy id={work.id} lang={lang} sold={work.sold} />
          </div>
          <dl className="specs card-alt">
            <dt>{t.size}</dt><dd>{work.size}</dd>
            <dt>{t.medium}</dt><dd>{lang === "en" ? work.mediumEn : work.medium}</dd>
            <dt>{t.year}</dt><dd>{work.year}</dd>
          </dl>
          <div className="delivery">
            <span><b>{v.ship}</b> · {v.shipValue}</span>
            <Link href="/piegade">{v.more} →</Link>
          </div>
        </div>
      </section>
      <section className="block similar" style={{ paddingTop: "var(--section-gap)" }}>
        <div className="container"><h2 className="h2-sm" style={{ marginBottom: 32 }}>{t.similar}</h2></div>
        <ScrollRail count={similar.length} backLabel={t.scrollBack} forwardLabel={t.scrollForward}>
          {similar.map((item) => (
            <Link className="art-card lift" key={item.id} href={`/v2/darbi/${item.id}`}>
              <span className="art-frame"><img src={item.img} alt="" /></span>
              <span className="art-row"><b style={{ fontSize: 15 }}>{workTitle(item, lang)}</b><span style={{ fontSize: 15 }}>{formatPrice(item.price)}</span></span>
            </Link>
          ))}
        </ScrollRail>
      </section>
    </>
  );
}
