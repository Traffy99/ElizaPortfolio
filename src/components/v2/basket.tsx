"use client";

import Link from "next/link";
import { useState } from "react";
import { beginCheckout } from "@/app/actions";
import { useCart } from "@/components/cart-provider";
import { useSite } from "@/components/site-provider";
import { canBuy, formatPrice, isShown, thumbImage, workTitle, type Work } from "@/lib/site";
import { copy, type Lang } from "@/lib/i18n";

export function V2Basket({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const site = useSite();
  const { ids, remove } = useCart();
  const [message, setMessage] = useState<string | null>(null);
  const works = ids.map((id) => site.works.find((work) => work.id === id)).filter((work): work is Work => work != null).filter(isShown);
  const payable = works.some((work) => canBuy(work));

  async function pay() {
    setMessage(null);
    const result = await beginCheckout(works.map((work) => work.id), "v2");
    if (!result.ok) {
      setMessage(t.priceMissing);
      return;
    }
    const next = new URL(result.url, window.location.origin);
    if (next.origin !== window.location.origin) return;
    window.location.assign(next.toString());
  }

  if (works.length === 0) {
    return <p style={{ marginTop: 24 }}>{t.emptyBasket} <Link className="more-link" href="/v2/galerija">{t.toGallery} →</Link></p>;
  }

  return (
    <div>
      <div className="bento-grid" style={{ marginTop: 28 }}>
        {works.map((work) => {
          const title = workTitle(work, lang);
          return (
            <article className="art-card lift r2" key={work.id}>
              <Link className="art-frame" href={`/v2/darbi/${work.id}`}><img src={thumbImage(work.img)} alt={title} /></Link>
              <div className="art-row">
                <div><p className="t">{title}</p>{canBuy(work) ? <p className="m">{formatPrice(work.price)}</p> : work.sold ? <p className="m">{t.sold}</p> : null}</div>
                <button className="remove-btn" type="button" onClick={() => remove(work.id)}>{t.remove}</button>
              </div>
            </article>
          );
        })}
      </div>
      {payable ? <button className="pill pill--btn" type="button" style={{ marginTop: 28 }} onClick={pay}>{t.checkout}</button> : null}
      {message ? <p className="muted">{message}</p> : null}
    </div>
  );
}
