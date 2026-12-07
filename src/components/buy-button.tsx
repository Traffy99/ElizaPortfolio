"use client";

import { useState } from "react";
import { beginCheckout } from "@/app/actions";
import { Button } from "@/components/ui/button";

export function BuyButton({ slug, label }: { slug: string; label: string }) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onClick() {
    setPending(true);
    setError(null);
    try {
      const result = await beginCheckout(slug);
      if (!result.ok) {
        setError(result.message);
        setPending(false);
        return;
      }
      const next = new URL(result.url, window.location.origin);
      const allowed =
        next.origin === window.location.origin ||
        (next.protocol === "https:" && next.hostname === "checkout.stripe.com");
      if (!allowed) {
        setError("Checkout could not be opened. Nothing was charged.");
        setPending(false);
        return;
      }
      window.location.assign(next.toString());
    } catch {
      setError("Checkout could not be opened. Nothing was charged.");
      setPending(false);
    }
  }

  return (
    <div className="grid gap-3">
      <Button
        type="button"
        size="lg"
        className="h-12 rounded-md px-6 text-base"
        disabled={pending}
        aria-busy={pending}
        onClick={onClick}
      >
        {pending ? "Opening checkout…" : label}
      </Button>
      {error ? (
        <p role="alert" className="text-sm text-[#8c3d2a]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
