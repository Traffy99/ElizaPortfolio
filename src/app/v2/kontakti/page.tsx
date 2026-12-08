import { ContactForm } from "@/components/contact-form";
import { getLang } from "@/lib/lang";
import { v2copy } from "@/lib/v2-copy";

export default async function V2ContactsPage() {
  const lang = await getLang();
  const v = v2copy[lang];
  return (
    <section className="container contact-page">
      <div className="cta-band">
        <div>
          <h1>{v.contactTitle}</h1>
          <p>{v.contactLead}</p>
        </div>
        <ContactForm lang={lang} />
      </div>
    </section>
  );
}
