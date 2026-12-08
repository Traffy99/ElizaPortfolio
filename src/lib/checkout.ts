import "server-only";
import { headers } from "next/headers";
import type Stripe from "stripe";
import { formatPrice, getWork, type Work } from "@/lib/catalog";
import { getStripe, paymentsLive } from "@/lib/stripe";

const ID = /^[a-z0-9-]{1,40}$/;

export type CheckoutResult = { ok: true; url: string } | { ok: false; message: string };

function requestOrigin(headerList: Headers): string | null {
  const host = headerList.get("x-forwarded-host") ?? headerList.get("host") ?? "";
  if (!/^[A-Za-z0-9.-]+(?::\d+)?$/.test(host)) return null;
  const protoHeader = headerList.get("x-forwarded-proto")?.split(",")[0]?.trim();
  const proto =
    protoHeader === "http" || protoHeader === "https"
      ? protoHeader
      : host.startsWith("localhost") || host.startsWith("127.0.0.1")
        ? "http"
        : "https";
  return `${proto}://${host}`;
}

export function payableWorks(ids: string[]): Work[] {
  const seen = new Set<string>();
  const works: Work[] = [];
  for (const id of ids) {
    if (!ID.test(id) || seen.has(id)) continue;
    seen.add(id);
    const work = getWork(id);
    if (!work || work.sold || work.price == null) continue;
    works.push(work);
  }
  return works;
}

export async function beginCheckoutFor(ids: string[]): Promise<CheckoutResult> {
  const works = payableWorks(ids);
  if (works.length === 0) {
    return { ok: false, message: "Nothing in this basket can be paid for yet." };
  }
  const headerList = await headers();
  const origin = requestOrigin(headerList);
  if (!origin) return { ok: false, message: "Checkout could not be opened. Nothing was charged." };

  const query = works.map((work) => work.id).join(",");
  if (!paymentsLive()) return { ok: true, url: `${origin}/checkout/preview?ids=${query}` };

  const stripe = getStripe();
  if (!stripe) return { ok: true, url: `${origin}/checkout/preview?ids=${query}` };

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      metadata: { work_ids: query },
      shipping_address_collection: {
        allowed_countries: ["LV", "EE", "LT", "FI", "SE", "DE", "PL", "FR", "NL", "GB"],
      },
      line_items: works.map((work) => ({
        quantity: 1,
        price_data: {
          currency: "eur",
          unit_amount: (work.price ?? 0) * 100,
          product_data: { name: work.title, description: work.medium },
        },
      })),
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/grozs`,
    });
    if (!session.url) return { ok: false, message: "Checkout could not be opened. Nothing was charged." };
    return { ok: true, url: session.url };
  } catch {
    return { ok: false, message: "Checkout could not be opened. Nothing was charged." };
  }
}

export async function confirmCheckoutSession(sessionId: string): Promise<
  | { state: "paid"; summary: string }
  | { state: "unpaid" }
  | { state: "missing" }
> {
  if (!/^cs_[A-Za-z0-9_]{8,200}$/.test(sessionId)) return { state: "missing" };
  const stripe = getStripe();
  if (!stripe) return { state: "missing" };
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    if (session.payment_status !== "paid") return { state: "unpaid" };
    const ids = (session.metadata?.work_ids ?? "").split(",").filter(Boolean);
    const titles = payableWorks(ids).map((work) => work.title);
    const amount = session.amount_total != null ? formatPrice(session.amount_total / 100) : "";
    return { state: "paid", summary: [titles.join(", "), amount].filter(Boolean).join(" · ") };
  } catch {
    return { state: "missing" };
  }
}

export type PaidSession = Stripe.Checkout.Session;
