import { ContactForm } from "@/components/contact-form";
import { readSite } from "@/lib/content";
import { copy, type Lang } from "@/lib/i18n";

export function ContactBlock({ lang, titleAs = "h2" }: { lang: Lang; titleAs?: "h1" | "h2" }) {
  const t = copy[lang];
  const artist = readSite().artist;
  const Title = titleAs;
  return (
    <div className="contact-block">
      <div className="contact-copy">
        <p className="eyebrow">{t.contact}</p>
        <Title className="display">{t.writeMe}</Title>
        <p className="contact-lead">{t.contactLine}</p>
        <p className="contact-meta">{artist.email}<br />{artist.phone}</p>
      </div>
      <ContactForm lang={lang} />
    </div>
  );
}
