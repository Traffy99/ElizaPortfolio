import Link from "next/link";
import { copy } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { v2copy } from "@/lib/v2-copy";

export async function V2Legal({ titleLv, titleEn }: { titleLv: string; titleEn: string }) {
  const lang = await getLang();
  const t = copy[lang];
  const title = lang === "en" ? titleEn : titleLv;
  return (
    <article className="container block legal" style={{ paddingTop: 24 }}>
      <p className="crumb"><Link href="/v2">{v2copy[lang].home}</Link> / {title}</p>
      <h1 className="h-page">{title}</h1>
      <p>{t.legalNote}</p>
    </article>
  );
}
