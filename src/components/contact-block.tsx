import { ContactForm } from "@/components/contact-form";
import { copy, type Lang } from "@/lib/i18n";

export function ContactBlock({ lang, titleAs = "h2" }: { lang: Lang; titleAs?: "h1" | "h2" }) {
  const t = copy[lang];
  const Title = titleAs;
  return (
    <div className="contact-block">
      <div className="contact-copy">
        <p className="eyebrow">{t.contact}</p>
        <Title className="display">{t.writeMe}</Title>
        <p className="contact-lead">{t.contactLine}</p>
        <p className="contact-meta">{t.contactMail}<br />{t.contactPhone}</p>
      </div>
      <ContactForm lang={lang} />
    </div>
  );
}
