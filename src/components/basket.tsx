"use client";

import Link from "next/link";
import { useState } from "react";
import { beginCheckout } from "@/app/actions";
import { useCart } from "@/components/cart-provider";
import { formatPrice, getWork } from "@/lib/catalog";
import { copy, type Lang } from "@/lib/i18n";

export function Basket({ lang }: { lang: Lang }) {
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
    const allowed = next.origin === window.location.origin || next.hostname === "checkout.stripe.com";
    if (!allowed) return;
    window.location.assign(next.toString());
  }

  if (works.length === 0) {
    return <p style={{ marginTop: 32 }}>{t.emptyBasket} <Link href="/galerija" className="link-u">{t.gallery}</Link></p>;
  }

  return (
    <div className="basket-list">
      {works.map((work) => (
        <div className="basket-line" key={work.id}>
          <img src={work.img} alt="" />
          <div style={{ flex: 1 }}>
            <Link href={`/darbi/${work.id}`}>{lang === "en" ? work.titleEn : work.title}</Link>
            <p className="muted" style={{ margin: "6px 0 0" }}>{formatPrice(work.price)}</p>
          </div>
          <button type="button" className="link-u" style={{ background: "none", border: 0 }} onClick={() => remove(work.id)}>×</button>
        </div>
      ))}
      <button type="button" className="cta-link" style={{ marginTop: 32 }} onClick={pay}>
        <span className="round round--cta">→</span>
        {t.checkout}
      </button>
      {message ? <p role="alert" className="muted" style={{ marginTop: 16 }}>{message}</p> : null}
    </div>
  );
}
