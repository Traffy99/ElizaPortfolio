"use client";

import { useState } from "react";
import { beginCheckout } from "@/app/actions";
import { useCart } from "@/components/cart-provider";
import { copy, type Lang } from "@/lib/i18n";

function allowed(url: string) {
  try {
    const next = new URL(url, window.location.origin);
    return next.origin === window.location.origin || (next.protocol === "https:" && next.hostname === "checkout.stripe.com");
  } catch {
    return false;
  }
}

export function BuyBox({ id, lang }: { id: string; lang: Lang }) {
  const t = copy[lang];
  const { has, add } = useCart();
  const [error, setError] = useState<string | null>(null);
  const pressed = has(id);

  async function pay() {
    add(id);
    setError(null);
    const result = await beginCheckout([id]);
    if (!result.ok || !allowed(result.url)) {
      setError(result.ok ? t.checkout : result.message);
      return;
    }
    window.location.assign(new URL(result.url, window.location.origin).toString());
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <button className="cta-link" type="button" onClick={() => add(id)}>
        <span className="round round--cta" style={{ fontSize: 20 }}>{pressed ? "✓" : "+"}</span>
        <span>{pressed ? t.added : t.add}</span>
      </button>
      <button className="link-u" type="button" onClick={pay} style={{ background: "none", border: 0, padding: 0, textAlign: "left" }}>{t.buyNow}</button>
      {error ? <p role="alert" className="muted">{error}</p> : null}
    </div>
  );
}
