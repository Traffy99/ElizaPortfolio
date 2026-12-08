import { ContactForm } from "@/components/contact-form";
import { copy } from "@/lib/i18n";
import { getLang } from "@/lib/lang";

export default async function V2ContactsPage() {
  const lang = await getLang();
  const t = copy[lang];
  return (
    <section className="container block contact-page">
      <p className="kicker">{t.contact}</p>
      <h1 className="h2">{t.writeMe}</h1>
      <p className="lead">{t.contactLine}</p>
      <ContactForm lang={lang} />
    </section>
  );
}
