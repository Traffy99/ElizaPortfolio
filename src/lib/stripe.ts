import "server-only";
import Stripe from "stripe";

export function paymentsLive(): boolean {
  return (process.env.STRIPE_SECRET_KEY?.trim() ?? "").startsWith("sk_");
}

export function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY?.trim() ?? "";
  if (!key.startsWith("sk_")) return null;
  return new Stripe(key);
}

export function webhookSecret(): string {
  return process.env.STRIPE_WEBHOOK_SECRET?.trim() ?? "";
}
