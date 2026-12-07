import Link from "next/link";

export function SiteHeader({ paymentsLive }: { paymentsLive: boolean }) {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-5 md:px-8">
        <Link href="/" className="font-heading text-2xl tracking-tight text-foreground">
          Long Light
        </Link>
        <nav>
          <Link href="/#catalog" className="text-sm text-muted-foreground hover:text-foreground">
            Paintings
          </Link>
        </nav>
      </div>
      {paymentsLive ? null : (
        <p className="border-t border-border px-5 py-2 text-center text-sm text-muted-foreground md:px-8">
          Sample catalog. Stripe is not connected, so purchase opens a preview and does not charge a card.
        </p>
      )}
    </header>
  );
}

export function SiteFooter({ paymentsLive }: { paymentsLive: boolean }) {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-3 px-5 py-8 text-sm text-muted-foreground md:px-8">
        <p>
          {paymentsLive
            ? "Card payment is handled by Stripe. The payout goes to the Stripe account the studio connects."
            : "When the studio connects Stripe, buyers pay on the Stripe page and the payout goes to that account."}
        </p>
        <p>These six paintings stand in until the real works are added.</p>
      </div>
    </footer>
  );
}
