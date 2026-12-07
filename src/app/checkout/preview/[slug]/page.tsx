import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PaintingImage } from "@/components/painting-image";
import { getPainting } from "@/lib/catalog";
import { formatEuro, formatSize } from "@/lib/money";
import { paymentsLive } from "@/lib/stripe";
import { SLUG_PATTERN, WORKS } from "@/lib/works";

type PageProps = { params: Promise<{ slug: string }> };

export const metadata: Metadata = {
  title: "Purchase preview",
  description: "A preview of buying a painting. No card is charged until Stripe is connected.",
};

export default async function PreviewPage({ params }: PageProps) {
  const { slug } = await params;
  if (!SLUG_PATTERN.test(slug) || !WORKS.some((work) => work.slug === slug)) notFound();
  const painting = await getPainting(slug);
  if (!painting) notFound();

  return (
    <main className="mx-auto max-w-3xl px-5 py-12 md:px-8 md:py-16">
      <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">Purchase preview</p>
      <h1 className="mt-3 text-4xl tracking-tight md:text-5xl">No payment was taken</h1>
      <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
        {paymentsLive()
          ? "Stripe is connected. Use Buy on the painting page to pay."
          : "A Stripe account is not connected yet, so this page stands in for checkout. A card is not requested, and the painting stays available."}
      </p>

      <div className="mt-10 grid gap-8 border-t border-border pt-8 sm:grid-cols-[12rem_minmax(0,1fr)]">
        <PaintingImage src={painting.image} alt="" />
        <div>
          <h2 className="text-2xl tracking-tight">{painting.title}</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {painting.year} · {painting.medium} · {formatSize(painting.widthCm, painting.heightCm)}
          </p>
          <p className="mt-4 text-lg">{formatEuro(painting.priceCents)}</p>
        </div>
      </div>

      <ol className="mt-10 grid gap-4 border-t border-border pt-8 text-sm leading-relaxed">
        <li>The buyer is sent to the Stripe payment page.</li>
        <li>The card stays with Stripe. The studio never sees the number.</li>
        <li>The payout goes to the Stripe account the studio connects.</li>
        <li>The painting is marked sold only after Stripe confirms the payment.</li>
      </ol>

      <Link
        href={`/works/${painting.slug}`}
        className="mt-10 inline-block text-sm underline underline-offset-4"
      >
        Return to the painting
      </Link>
    </main>
  );
}
