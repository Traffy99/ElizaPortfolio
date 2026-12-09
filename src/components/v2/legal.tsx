import Link from "next/link";
import { LegalBody } from "@/components/legal-body";
import { readSite } from "@/lib/content";
import { getLang } from "@/lib/lang";
import { legalDoc, type LegalKind } from "@/lib/legal";
import { v2copy } from "@/lib/v2-copy";

export async function V2Legal({ kind }: { kind: LegalKind }) {
  const lang = await getLang();
  const doc = legalDoc(kind, lang, readSite(), "/v2");
  return (
    <article className="container block legal" style={{ paddingTop: 24 }}>
      <p className="crumb"><Link href="/v2">{v2copy[lang].home}</Link> / {doc.title}</p>
      <h1 className="h-page">{doc.title}</h1>
      <LegalBody doc={doc} />
    </article>
  );
}
