import { ContactBand } from "@/components/v2/frame";
import { getLang } from "@/lib/lang";

export default async function V2ContactsPage() {
  const lang = await getLang();
  return (
    <section className="container contact-page">
      <ContactBand lang={lang} heading="h1" />
    </section>
  );
}
