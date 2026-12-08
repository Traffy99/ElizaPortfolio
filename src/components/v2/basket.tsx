"use client";

import Link from "next/link";
import { useState } from "react";
import { beginCheckout } from "@/app/actions";
import { useCart } from "@/components/cart-provider";
import { formatPrice, getWork } from "@/lib/catalog";
import { copy, type Lang } from "@/lib/i18n";

export function V2Basket({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const { ids, remove } = useCart();
  const [message, setMessage] = useState<string | null>(null);
  const works = ids.map((id) => getWork(id)).filter((work) => work != null);

  async function pay() {
    setMessage(null);
    const result = await beginCheckout(works.map((work) => work.id));
    if (!result.ok) {
      setMessage(t.priceMissing);
      return;
    }
    const next = new URL(result.url, window.location.origin);
    if (next.origin !== window.location.origin) return;
    window.location.assign(next.toString());
  }

  if (works.length === 0) {
    return <p style={{ marginTop: 28 }}>{t.emptyBasket} <Link className="v2-textlink" href="/v2/galerija">{t.gallery}</Link></p>;
  }

  return (
    <div>
      {works.map((work) => (
        <div className="v2-row" key={work.id}>
          <img src={work.img} alt="" />
          <Link href={`/v2/darbi/${work.id}`}><b>{lang === "en" ? work.titleEn : work.title}</b></Link>
          <span className="v2-kind">{t.kind[work.cat]}</span>
          <span className="v2-money">{formatPrice(work.price)}</span>
          <button type="button" className="v2-add" onClick={() => remove(work.id)} aria-label={t.basket}>×</button>
        </div>
      ))}
      <div className="v2-actions">
        <button type="button" onClick={pay}>{t.checkout}</button>
      </div>
      {message ? <p>{message}</p> : null}
    </div>
  );
}
