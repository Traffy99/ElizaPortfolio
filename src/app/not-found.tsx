import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { StudioDock } from "@/components/studio-dock";
import { copy } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import "@/styles/eliza.css";

export const metadata: Metadata = { title: "404" };

export default async function NotFound() {
  const lang = await getLang();
  const t = copy[lang];
  return (
    <>
      <Header lang={lang} />
      <main className="inner">
        <section className="container plain">
          <p className="eyebrow">404</p>
          <h1 className="display" style={{ fontSize: "var(--fs-h1-work)" }}>{t.notFound}</h1>
          <Link href="/" className="link-u">{t.back}</Link>
        </section>
      </main>
      <Footer lang={lang} />
      <StudioDock />
    </>
  );
}
