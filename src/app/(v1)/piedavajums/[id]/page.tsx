import { notFound } from "next/navigation";
import { ContactBlock } from "@/components/contact-block";
import { readSite } from "@/lib/content";
import { copy } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { fullImage, pick } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const offer = readSite().offers.find((item) => item.id === id);
  const lang = await getLang();
  return { title: offer ? pick(offer.title, offer.titleEn, lang) || copy[lang].offer : copy[lang].offer };
}

export default async function OfferPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lang = await getLang();
  const offer = readSite().offers.find((item) => item.id === id);
  if (!offer) notFound();
  const title = pick(offer.title, offer.titleEn, lang);
  const story = pick(offer.story, offer.storyEn, lang) || pick(offer.text, offer.textEn, lang);
  const photos = offer.photos.length > 0 ? offer.photos : [offer.img];
  const [cover, ...rest] = photos;
  return (
    <article className="container offer-page">
      <div className="offer-head">
        <div>
          <p className="eyebrow">{copy[lang].offer}</p>
          {title ? <h1 className="display">{title}</h1> : null}
          {story ? <p className="offer-story">{story}</p> : null}
        </div>
        {cover ? <img className="offer-side" src={fullImage(cover)} alt="" /> : null}
      </div>
      {rest.length > 0 ? (
        <div className="offer-photos">
          {rest.map((src, index) => <img key={`${src}-${index}`} src={fullImage(src)} alt="" />)}
        </div>
      ) : null}
      <ContactBlock lang={lang} line={copy[lang].contactPage} />
    </article>
  );
}
