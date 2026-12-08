import { getStripe, webhookSecret } from "@/lib/stripe";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const stripe = getStripe();
  const secret = webhookSecret();
  if (!stripe || !secret.startsWith("whsec_")) {
    return Response.json({ error: "payments_not_configured" }, { status: 503 });
  }
  const signature = request.headers.get("stripe-signature");
  if (!signature) return Response.json({ error: "missing_signature" }, { status: 400 });
  const body = await request.text();
  if (body.length > 1_000_000) return Response.json({ error: "payload_too_large" }, { status: 413 });
  try {
    stripe.webhooks.constructEvent(body, signature, secret);
  } catch {
    return Response.json({ error: "invalid_signature" }, { status: 400 });
  }
  return Response.json({ received: true });
}
