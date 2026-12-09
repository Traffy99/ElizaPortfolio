import type { Metadata } from "next";
import { ContactBlock } from "@/components/contact-block";
import { copy } from "@/lib/i18n";
import { getLang } from "@/lib/lang";

export const metadata: Metadata = { title: "Kontakti" };

export default async function ContactsPage() {
  const lang = await getLang();
  return (
    <section className="container contact-page">
      <ContactBlock lang={lang} titleAs="h1" line={copy[lang].contactPage} />
    </section>
  );
}
