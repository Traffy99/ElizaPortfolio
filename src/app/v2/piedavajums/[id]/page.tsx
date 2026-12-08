import { notFound } from "next/navigation";
import { ContactForm } from "@/components/contact-form";
import { readSite } from "@/lib/content";
import { copy } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { pick } from "@/lib/site";
import { v2copy } from "@/lib/v2-copy";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const offer = readSite().offers.find((item) => item.id === id);
  const lang = await getLang();
  return { title: offer ? pick(offer.title, offer.titleEn, lang) || copy[lang].offer : copy[lang].offer };
}

export default async function OfferPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lang = await getLang();
  const v = v2copy[lang];
  const offer = readSite().offers.find((item) => item.id === id);
  if (!offer) notFound();
  const title = pick(offer.title, offer.titleEn, lang);
  const story = pick(offer.story, offer.storyEn, lang) || pick(offer.text, offer.textEn, lang);
  const photos = offer.photos.length > 0 ? offer.photos : [offer.img];
  return (
    <article className="container offer-page">
      <p className="kicker">{copy[lang].offer}</p>
      {title ? <h1>{title}</h1> : null}
      {story ? <p className="offer-story">{story}</p> : null}
      <div className="offer-photos">
        {photos.map((src, index) => <img key={`${src}-${index}`} src={src} alt="" />)}
      </div>
      <div className="cta-band">
        <div>
          <h2>{v.contactTitle}</h2>
          <p>{v.contactLead}</p>
        </div>
        <ContactForm lang={lang} />
      </div>
    </article>
  );
}
