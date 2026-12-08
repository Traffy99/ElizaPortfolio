import Link from "next/link";
import { ContactButton } from "@/components/contact-form";
import { Hero } from "@/components/hero";
import { Offers } from "@/components/offers";
import { WorkGrid } from "@/components/work-grid";
import { copy } from "@/lib/i18n";
import { getLang } from "@/lib/lang";

export default async function HomePage() {
  const lang = await getLang();
  const t = copy[lang];
  const years = ["[2025]", "[2024]", "[2023]"];
  return (
    <>
      <Hero lang={lang} />
      <section id="galerija" className="container section">
        <WorkGrid lang={lang} variant="home" />
      </section>
      <Offers lang={lang} />
      <section id="izstades" className="container section">
        <div className="section-head reveal" style={{ marginBottom: 64 }}>
          <h2 className="label">{t.showsLabel}</h2>
          <Link href="/izstades" style={{ fontSize: "var(--fs-small)" }}>{t.allShows} →</Link>
        </div>
        <div className="timeline">
          <div className="tl-item is-now reveal">
            <span className="tl-dot" />
            <span className="tl-when">{t.now}</span>
            <span className="tl-title">{t.showName}</span>
            <span className="tl-place">{t.showPlace}</span>
          </div>
          {years.map((year) => (
            <div className="tl-item reveal" key={year}>
              <span className="tl-dot" />
              <span className="tl-when">{year}</span>
              <span className="tl-title">{t.showName}</span>
              <span className="tl-place">{t.showPlace}</span>
            </div>
          ))}
        </div>
      </section>
      <section id="par-mani" className="container section about">
        <img className="about-photo reveal" src="/img/eliza.jpg" alt="Elīza Skutāne pie savām gleznām" />
        <div className="about-card reveal">
          <h2 className="label" style={{ marginBottom: 18 }}>{t.about}</h2>
          <p>{t.aboutText}</p>
          <a href="#par-mani" className="link-u">{t.readMore}</a>
        </div>
      </section>
      <section id="kontakti" className="container contact reveal">
        <p className="muted" style={{ margin: "0 0 20px", fontSize: "var(--fs-small)" }}>{t.contactLine}</p>
        <ContactButton lang={lang} className="mega">
          {t.writeMe}
          <span className="round">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>
          </span>
        </ContactButton>
      </section>
    </>
  );
}
