import type { Metadata } from "next";
import Link from "next/link";
import { ContactBand } from "@/components/v2/frame";
import { copy } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { v2copy } from "@/lib/v2-copy";

export const metadata: Metadata = { title: "Kontakti" };

export default async function V2ContactsPage() {
  const lang = await getLang();
  return (
    <section className="container contact-page page-top">
      <p className="crumb"><Link href="/v2">{v2copy[lang].home}</Link> / {copy[lang].contact}</p>
      <h1 className="h-page">{copy[lang].contact}</h1>
      <ContactBand lang={lang} />
    </section>
  );
}
