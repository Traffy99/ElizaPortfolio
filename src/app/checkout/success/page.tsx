import type { Metadata } from "next";
import Link from "next/link";
import { confirmCheckoutSession } from "@/lib/checkout";
import { formatEuro } from "@/lib/money";

export const metadata: Metadata = {
  title: "Payment",
};

type PageProps = { searchParams: Promise<{ session_id?: string }> };

export default async function SuccessPage({ searchParams }: PageProps) {
  const { session_id: sessionId } = await searchParams;
  const result = sessionId ? await confirmCheckoutSession(sessionId) : { state: "missing" as const };

  if (result.state === "paid") {
    return (
      <main className="mx-auto max-w-3xl px-5 py-16 md:px-8">
        <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">Payment received</p>
        <h1 className="mt-3 text-5xl tracking-tight">{result.title} is sold</h1>
        <p className="mt-6 max-w-xl leading-relaxed">
          Stripe confirmed {formatEuro(result.amountCents)}. A receipt goes to the email entered at checkout.
          The studio will write about collection or shipping.
        </p>
        <Link href="/" className="mt-10 inline-block text-sm underline underline-offset-4">
          Back to the paintings
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-5 py-16 md:px-8">
      <h1 className="text-5xl tracking-tight">
        {result.state === "unpaid" ? "Payment is not complete" : "That payment could not be confirmed"}
      </h1>
      <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">
        {result.state === "unpaid"
          ? "Stripe has not marked this checkout as paid. The painting stays available if the hold expires."
          : "Open the painting again and start checkout if you still want to buy it."}
      </p>
      <Link href="/" className="mt-10 inline-block text-sm underline underline-offset-4">
        Back to the paintings
      </Link>
    </main>
  );
}
