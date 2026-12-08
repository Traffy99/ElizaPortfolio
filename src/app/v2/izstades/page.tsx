import type { Metadata } from "next";
import Link from "next/link";
import { copy } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { v2copy } from "@/lib/v2-copy";

export const metadata: Metadata = { title: "Izstādes" };

const PAST = [
  { year: "[2025]", img: "/img/stag.jpg" },
  { year: "[2025]", img: "/img/pelicans.jpg" },
  { year: "[2024]", img: "/img/deer.jpg" },
  { year: "[2024]", img: "/img/owl.jpg" },
  { year: "[2023]", img: "/img/chamois.jpg" },
  { year: "[2022]", img: "/img/flamingo.jpg" },
];

export default async function Page() {
  const lang = await getLang();
  const t = copy[lang];
  const v = v2copy[lang];
  return (
    <>
      <section className="container" style={{ paddingTop: 24 }}>
        <p className="crumb"><Link href="/v2">{v.home}</Link> / {t.shows}</p>
        <h1 className="h-page" style={{ marginBottom: 32 }}>{t.shows}</h1>
        <div className="current">
          <div className="ph zoom"><img src="/img/lowtide.jpg" alt="" /></div>
          <div className="info card-alt">
            <span className="tag">{v.onView}</span>
            <div><h2>{t.showName}</h2><p>{v.showText}</p></div>
            <div className="facts">
              <div className="fact"><span>{v.place}</span><br /><b>{v.venue}</b></div>
              <div className="fact"><span>{v.dates}</span><br /><b>{v.datesValue}</b></div>
            </div>
          </div>
        </div>
      </section>
      <section className="container block" style={{ paddingTop: "var(--section-gap)" }}>
        <h2 className="h2-sm" style={{ marginBottom: 32 }}>{v.past}</h2>
        <div className="past-grid">
          {PAST.map((item, index) => (
            <div className="past-card lift zoom" key={`${item.year}-${index}`}>
              <span className="ph"><img src={item.img} alt="" /></span>
              <div className="txt"><span className="tag tag--outline">{item.year}</span><b>{t.showName}</b><span className="place">{t.showPlace}</span></div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
