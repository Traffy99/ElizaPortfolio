"use client";

import { useState } from "react";
import { beginCheckout } from "@/app/actions";
import { useCart } from "@/components/cart-provider";
import { copy, type Lang } from "@/lib/i18n";

export function V2Buy({ id, lang }: { id: string; lang: Lang }) {
  const t = copy[lang];
  const { has, add } = useCart();
  const [error, setError] = useState<string | null>(null);
  const pressed = has(id);

  async function pay() {
    add(id);
    setError(null);
    const result = await beginCheckout([id]);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    const next = new URL(result.url, window.location.origin);
    if (next.origin !== window.location.origin) return;
    window.location.assign(next.toString());
  }

  return (
    <div className="v2-actions">
      <button type="button" onClick={() => add(id)}>{pressed ? t.added : t.add}</button>
      <button type="button" onClick={pay}>{t.buyNow}</button>
      {error ? <span>{error}</span> : null}
    </div>
  );
}
