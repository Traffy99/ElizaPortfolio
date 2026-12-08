import { ContactBlock } from "@/components/contact-block";
import { getLang } from "@/lib/lang";

export default async function ContactsPage() {
  const lang = await getLang();
  return (
    <section className="container contact-page">
      <ContactBlock lang={lang} titleAs="h1" />
    </section>
  );
}
