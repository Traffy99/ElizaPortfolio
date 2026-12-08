import { V2Catalog } from "@/components/v2/catalog";
import { V2Home } from "@/components/v2/home";
import { copy } from "@/lib/i18n";
import { getLang } from "@/lib/lang";

export default async function V2Page() {
  const lang = await getLang();
  const t = copy[lang];
  return (
    <>
      <V2Home lang={lang} />
      <V2Catalog lang={lang} />
      <section className="v2-split">
        <img src="/img/eliza.jpg" alt="Elīza Skutāne pie savām gleznām" />
        <div>
          <p className="v2-label">{t.about}</p>
          <p>{t.aboutText}</p>
        </div>
      </section>
      <section id="kontakti" className="v2-block">
        <p className="v2-note">{t.contactLine}</p>
        <a className="v2-mega" href="mailto:">{t.writeMe}</a>
      </section>
    </>
  );
}
