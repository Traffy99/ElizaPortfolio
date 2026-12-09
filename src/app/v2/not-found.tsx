import Link from "next/link";
import { copy } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { v2copy } from "@/lib/v2-copy";

export default async function V2NotFound() {
  const lang = await getLang();
  const t = copy[lang];
  return (
    <section className="container block legal page-top">
      <p className="crumb"><Link href="/v2">{v2copy[lang].home}</Link> / 404</p>
      <h1 className="h-page">{t.notFound}</h1>
      <Link href="/v2" className="more-link">{t.back} →</Link>
    </section>
  );
}
