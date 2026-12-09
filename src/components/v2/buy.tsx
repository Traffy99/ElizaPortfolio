"use client";

import { useState } from "react";
import { beginCheckout } from "@/app/actions";
import { useCart } from "@/components/cart-provider";
import { copy, type Lang } from "@/lib/i18n";
import { v2copy } from "@/lib/v2-copy";

export function V2Buy({ id, lang, sold, buy }: { id: string; lang: Lang; sold?: boolean; buy: boolean }) {
  const t = copy[lang];
  const v = v2copy[lang];
  const { has, add } = useCart();
  const [error, setError] = useState<string | null>(null);
  if (sold) {
    return <p className="sold-note">{v.soldLong} <a href="#kontakti">{t.similarOrder} →</a></p>;
  }
  if (!buy) return null;

  async function pay() {
    add(id);
    setError(null);
    const result = await beginCheckout([id], "v2");
    if (!result.ok) {
      setError(t.priceMissing);
      return;
    }
    const next = new URL(result.url, window.location.origin);
    if (next.origin !== window.location.origin) return;
    window.location.assign(next.toString());
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <button className="pill pill--btn add" type="button" onClick={() => add(id)}>{has(id) ? v.inBasket : t.add}</button>
      <button className="pill pill--outline" type="button" onClick={pay}>{t.buyNow}</button>
      {error ? <p className="muted">{error}</p> : null}
    </div>
  );
}
