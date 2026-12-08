import { copy } from "@/lib/i18n";
import { getLang } from "@/lib/lang";

export async function Legal({ titleLv, titleEn }: { titleLv: string; titleEn: string }) {
  const lang = await getLang();
  const t = copy[lang];
  return (
    <article className="container plain">
      <h1 className="display" style={{ fontSize: "var(--fs-h1-work)" }}>{lang === "en" ? titleEn : titleLv}</h1>
      <p>{t.legalNote}</p>
    </article>
  );
}
