import Link from "next/link";
import { copy } from "@/lib/i18n";
import { getLang } from "@/lib/lang";

export default async function NotFound() {
  const t = copy[await getLang()];
  return (
    <section className="container plain">
      <h1 className="display" style={{ fontSize: "var(--fs-h1-work)" }}>{t.notFound}</h1>
      <Link href="/" className="link-u">{t.back}</Link>
    </section>
  );
}
