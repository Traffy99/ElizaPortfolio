import "server-only";
import { randomUUID } from "node:crypto";
import { headers } from "next/headers";
import type Stripe from "stripe";
import { getPainting } from "@/lib/catalog";
import { sql } from "@/lib/db";
import { getStripe, paymentsLive } from "@/lib/stripe";
import { SLUG_PATTERN } from "@/lib/works";

const HOLD_MINUTES = 35;
const SESSION_ID = /^cs_[A-Za-z0-9_]{8,200}$/;
const HOLD_ID = /^hold_[0-9a-f-]{36}$/;

const SHIP_TO = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR",
  "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK",
  "SI", "ES", "SE", "NO", "CH", "GB", "US", "CA",
] as const;

export type CheckoutResult =
  | { ok: true; url: string }
  | { ok: false; message: string };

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

async function reserve(slug: string, holdId: string, untilIso: string): Promise<boolean> {
  const rows = await sql<{ slug: string }>(
    `update paintings
     set status = 'reserved', reserved_until = $2::timestamptz, reservation_id = $3
     where slug = $1 and status = 'available'
     returning slug`,
    [slug, untilIso, holdId],
  );
  return rows.length > 0;
}

async function attachSession(slug: string, holdId: string, sessionId: string): Promise<void> {
  await sql(
    `update paintings
     set checkout_session_id = $3
     where slug = $1 and reservation_id = $2 and status = 'reserved'`,
    [slug, holdId, sessionId],
  );
}

export async function releaseByReservation(reservationId: string): Promise<void> {
  if (!HOLD_ID.test(reservationId)) return;
  await sql(
    `update paintings
     set status = 'available', reserved_until = null, reservation_id = null, checkout_session_id = null
     where reservation_id = $1 and status = 'reserved'`,
    [reservationId],
  );
}

export async function releaseByCheckoutSession(sessionId: string): Promise<void> {
  if (!SESSION_ID.test(sessionId)) return;
  await sql(
    `update paintings
     set status = 'available', reserved_until = null, reservation_id = null, checkout_session_id = null
     where checkout_session_id = $1 and status = 'reserved'`,
    [sessionId],
  );
}

export async function releaseIfUnpaid(slug: string, token: string): Promise<void> {
  if (!SLUG_PATTERN.test(slug) || (!HOLD_ID.test(token) && !SESSION_ID.test(token))) return;
  const rows = await sql<{ checkout_session_id: string | null }>(
    `select checkout_session_id
     from paintings
     where slug = $1 and status = 'reserved' and (reservation_id = $2 or checkout_session_id = $2)`,
    [slug, token],
  );
  const sessionId = rows[0]?.checkout_session_id ?? "";
  if (!SESSION_ID.test(sessionId)) {
    if (HOLD_ID.test(token)) await releaseByReservation(token);
    return;
  }
  const stripe = getStripe();
  if (!stripe) return;
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    if (session.metadata?.painting_slug !== slug) return;
    if (session.payment_status === "paid") {
      await fulfillPaidSession(session);
      return;
    }
    await releaseByCheckoutSession(sessionId);
  } catch {
    return;
  }
}

export async function fulfillPaidSession(session: Stripe.Checkout.Session): Promise<void> {
  if (session.payment_status !== "paid") return;
  const slug = session.metadata?.painting_slug ?? "";
  if (!SLUG_PATTERN.test(slug) || !session.id || !SESSION_ID.test(session.id)) return;

  const painting = await getPainting(slug);
  if (!painting) return;
  if (session.amount_total !== painting.priceCents) return;
  if ((session.currency ?? "").toLowerCase() !== "eur") return;

  await sql(
    `insert into orders (id, painting_slug, stripe_session_id, amount_cents, currency, status)
     values ($1, $2, $3, $4, 'eur', 'paid')
     on conflict (stripe_session_id) do nothing`,
    [randomUUID(), slug, session.id, painting.priceCents],
  );
  await sql(
    `update paintings
     set status = 'sold', reserved_until = null, reservation_id = null
     where slug = $1 and status <> 'sold'`,
    [slug],
  );
}

export async function beginCheckoutFor(slug: string): Promise<CheckoutResult> {
  if (!SLUG_PATTERN.test(slug)) {
    return { ok: false, message: "That painting is not in the catalog." };
  }

  const headerList = await headers();
  const origin = requestOrigin(headerList);
  if (!origin) {
    return { ok: false, message: "Checkout could not be opened. Nothing was charged." };
  }

  const painting = await getPainting(slug);
  if (!painting) {
    return { ok: false, message: "That painting is not in the catalog." };
  }
  if (painting.status !== "available") {
    return {
      ok: false,
      message:
        painting.status === "sold"
          ? "This painting has sold."
          : "This painting is already held for checkout. It becomes available again if payment is not finished.",
    };
  }
  if (!paymentsLive()) {
    return { ok: true, url: `${origin}/checkout/preview/${painting.slug}` };
  }

  const stripe = getStripe();
  if (!stripe) {
    return { ok: true, url: `${origin}/checkout/preview/${painting.slug}` };
  }

  const holdId = `hold_${randomUUID()}`;
  const until = new Date(Date.now() + HOLD_MINUTES * 60 * 1000).toISOString();
  const reserved = await reserve(painting.slug, holdId, until);
  if (!reserved) {
    return {
      ok: false,
      message: "This painting is already held for checkout. It becomes available again if payment is not finished.",
    };
  }

  let createdSessionId = "";
  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      expires_at: Math.floor(Date.now() / 1000) + HOLD_MINUTES * 60,
      client_reference_id: painting.slug,
      metadata: { painting_slug: painting.slug },
      shipping_address_collection: { allowed_countries: [...SHIP_TO] },
      phone_number_collection: { enabled: true },
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "eur",
            unit_amount: painting.priceCents,
            product_data: {
              name: painting.title,
              description: `${painting.medium}, ${painting.year}. One painting.`,
            },
          },
        },
      ],
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/works/${painting.slug}?cancelled=${holdId}`,
    });

    createdSessionId = session.id;
    if (!session.url || !SESSION_ID.test(session.id)) {
      throw new Error("checkout_unavailable");
    }

    await attachSession(painting.slug, holdId, session.id);
    return { ok: true, url: session.url };
  } catch {
    if (SESSION_ID.test(createdSessionId)) {
      await stripe.checkout.sessions.expire(createdSessionId).catch(() => undefined);
    }
    await releaseByReservation(holdId);
    return { ok: false, message: "Checkout could not be opened. Nothing was charged." };
  }
}

export async function confirmCheckoutSession(sessionId: string): Promise<
  | { state: "paid"; title: string; amountCents: number }
  | { state: "unpaid" }
  | { state: "missing" }
> {
  if (!SESSION_ID.test(sessionId)) return { state: "missing" };
  const stripe = getStripe();
  if (!stripe) return { state: "missing" };
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    if (session.payment_status !== "paid") return { state: "unpaid" };
    await fulfillPaidSession(session);
    const slug = session.metadata?.painting_slug ?? "";
    const painting = SLUG_PATTERN.test(slug) ? await getPainting(slug) : null;
    return {
      state: "paid",
      title: painting?.title ?? "The painting",
      amountCents: painting?.priceCents ?? session.amount_total ?? 0,
    };
  } catch {
    return { state: "missing" };
  }
}
