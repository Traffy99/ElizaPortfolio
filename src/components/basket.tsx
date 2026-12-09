"use client";

import Link from "next/link";
import { useState } from "react";
import { beginCheckout } from "@/app/actions";
import { useCart } from "@/components/cart-provider";
import { useSite } from "@/components/site-provider";
import { canBuy, formatPrice, isShown, thumbImage, workTitle, type Work } from "@/lib/site";
import { copy, type Lang } from "@/lib/i18n";

export function Basket({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const site = useSite();
  const { ids, remove } = useCart();
  const [message, setMessage] = useState<string | null>(null);
  const works = ids.map((id) => site.works.find((work) => work.id === id)).filter((work): work is Work => work != null).filter(isShown);
  const payable = works.some((work) => canBuy(work));

  async function pay() {
    setMessage(null);
    const result = await beginCheckout(works.map((work) => work.id));
    if (!result.ok) {
      setMessage(t.priceMissing);
      return;
    }
    const next = new URL(result.url, window.location.origin);
    const allowed = next.origin === window.location.origin;
    if (!allowed) return;
    window.location.assign(next.toString());
  }

  if (works.length === 0) {
    return <p style={{ marginTop: 32 }}>{t.emptyBasket} <Link href="/galerija" className="link-u">{t.toGallery}</Link></p>;
  }

  return (
    <div className="basket-list">
      {works.map((work) => (
        <div className="basket-line" key={work.id}>
          <img src={thumbImage(work.img)} alt="" />
          <div style={{ flex: 1 }}>
            <Link href={`/darbi/${work.id}`}>{workTitle(work, lang)}</Link>
            {canBuy(work) ? <p className="muted" style={{ margin: "6px 0 0" }}>{formatPrice(work.price)}</p> : work.sold ? <p className="muted" style={{ margin: "6px 0 0" }}>{t.sold}</p> : null}
          </div>
          <button type="button" className="remove-btn" onClick={() => remove(work.id)}>{t.remove}</button>
        </div>
      ))}
      {payable ? <button type="button" className="cta-link" style={{ marginTop: 32 }} onClick={pay}>
        <span className="round round--cta">→</span>
        {t.checkout}
      </button> : null}
      {message ? <p role="alert" className="muted" style={{ marginTop: 16 }}>{message}</p> : null}
    </div>
  );
}
