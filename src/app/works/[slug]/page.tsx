import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BuyButton } from "@/components/buy-button";
import { PaintingImage } from "@/components/painting-image";
import { getPainting, statusLabel } from "@/lib/catalog";
import { releaseIfUnpaid } from "@/lib/checkout";
import { formatEuro, formatSize } from "@/lib/money";
import { paymentsLive } from "@/lib/stripe";
import { SLUG_PATTERN, WORKS } from "@/lib/works";

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ cancelled?: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const known = WORKS.find((work) => work.slug === slug);
  if (!known) return { title: "Not in the catalog" };
  return { title: known.title, description: known.story };
}

export default async function WorkPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  if (!SLUG_PATTERN.test(slug) || !WORKS.some((work) => work.slug === slug)) notFound();
  const { cancelled } = await searchParams;

  if (cancelled) {
    await releaseIfUnpaid(slug, cancelled);
  }

  const painting = await getPainting(slug);
  if (!painting) notFound();

  const live = paymentsLive();
  const cancelledNotice = Boolean(cancelled) && painting.status === "available";

  return (
    <main className="mx-auto max-w-6xl px-5 py-10 pb-28 md:px-8 md:py-16 md:pb-16">
      <p className="text-sm text-muted-foreground">
        <Link href="/#catalog" className="hover:text-foreground">
          Paintings
        </Link>
      </p>
      <article className="mt-6 grid items-start gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(18rem,0.75fr)] lg:gap-16">
        <PaintingImage src={painting.image} alt={painting.title} priority />
        <div className="lg:sticky lg:top-8">
          <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">
            {statusLabel(painting.status)}
          </p>
          <h1 className="mt-3 text-5xl tracking-tight text-balance">{painting.title}</h1>
          <p className="mt-4 text-sm text-muted-foreground">
            {painting.year} · {painting.medium}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {formatSize(painting.widthCm, painting.heightCm)} · Unframed
          </p>
          <p className="mt-6 hidden text-2xl md:block">{formatEuro(painting.priceCents)}</p>
          <p className="mt-6 leading-relaxed">{painting.story}</p>

          {cancelledNotice ? (
            <p className="mt-6 text-sm text-muted-foreground" role="status">
              Checkout was cancelled. No payment was taken.
            </p>
          ) : null}

          <div className="mt-8">
            {painting.status === "available" ? (
              <>
                <div className="fixed inset-x-0 bottom-0 z-10 border-t border-border bg-background p-4 md:static md:border-0 md:bg-transparent md:p-0">
                  <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 md:block">
                    <p className="text-lg md:hidden">{formatEuro(painting.priceCents)}</p>
                    <BuyButton
                      slug={painting.slug}
                      label={live ? "Buy this painting" : "Preview purchase"}
                    />
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {live
                    ? "You pay on Stripe. The studio receives the payout, then writes about shipping or pickup. The painting is marked sold only after Stripe confirms the payment."
                    : "Stripe is not connected yet. This preview does not charge a card or mark the painting sold."}
                </p>
              </>
            ) : (
              <p className="text-sm leading-relaxed text-muted-foreground">
                {painting.status === "sold"
                  ? "This painting has sold. It stays in the catalog as a record."
                  : "Someone is paying for this painting. It becomes available again if they do not finish."}
              </p>
            )}
          </div>
        </div>
      </article>
    </main>
  );
}
