import { LegalBody } from "@/components/legal-body";
import { readSite } from "@/lib/content";
import { copy } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { legalDoc, type LegalKind } from "@/lib/legal";

export async function Legal({ kind }: { kind: LegalKind }) {
  const lang = await getLang();
  const doc = legalDoc(kind, lang, readSite(), "");
  return (
    <article className="container plain">
      <p className="eyebrow">{copy[lang].info}</p>
      <h1 className="display" style={{ fontSize: "var(--fs-h1-work)" }}>{doc.title}</h1>
      <LegalBody doc={doc} />
    </article>
  );
}
