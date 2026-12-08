import type { Metadata } from "next";
import { V2Shows } from "@/components/v2/shows";
import { copy } from "@/lib/i18n";
import { getLang } from "@/lib/lang";

export const metadata: Metadata = { title: "Izstādes" };

export default async function Page() {
  const lang = await getLang();
  const t = copy[lang];
  return (
    <>
      <div style={{ paddingTop: 36 }}>
        <p className="v2-kicker">{t.showsEyebrow}</p>
        <h1 style={{ margin: "8px 0 0", fontSize: "clamp(36px, 5vw, 64px)", lineHeight: 1.02, fontWeight: 700, letterSpacing: "-0.04em" }}>
          {t.showsTitle1}<br />{t.showsTitle2}
        </h1>
      </div>
      <V2Shows lang={lang} />
    </>
  );
}
