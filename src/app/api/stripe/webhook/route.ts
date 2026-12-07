import { fulfillPaidSession, releaseByCheckoutSession } from "@/lib/checkout";
import { getStripe, webhookSecret } from "@/lib/stripe";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY = 1_000_000;

export async function POST(request: Request) {
  const stripe = getStripe();
  const secret = webhookSecret();
  if (!stripe || !secret.startsWith("whsec_")) {
    return Response.json({ error: "payments_not_configured" }, { status: 503 });
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return Response.json({ error: "missing_signature" }, { status: 400 });
  }

  const body = await request.text();
  if (body.length > MAX_BODY) {
    return Response.json({ error: "payload_too_large" }, { status: 413 });
  }

  let event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, secret);
  } catch {
    return Response.json({ error: "invalid_signature" }, { status: 400 });
  }

  try {
    if (
      event.type === "checkout.session.completed" ||
      event.type === "checkout.session.async_payment_succeeded"
    ) {
      await fulfillPaidSession(event.data.object);
    } else if (event.type === "checkout.session.expired") {
      await releaseByCheckoutSession(event.data.object.id);
    }
  } catch {
    return Response.json({ error: "fulfillment_failed" }, { status: 500 });
  }

  return Response.json({ received: true });
}
