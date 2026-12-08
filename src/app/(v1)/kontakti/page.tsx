import { ContactForm } from "@/components/contact-form";
import { copy } from "@/lib/i18n";
import { getLang } from "@/lib/lang";

export default async function ContactsPage() {
  const lang = await getLang();
  const t = copy[lang];
  return (
    <section className="container contact-page">
      <h1>{t.contact}</h1>
      <p className="muted">{t.contactLine}</p>
      <ContactForm lang={lang} />
    </section>
  );
}
