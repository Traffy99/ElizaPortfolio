"use server";

import { beginCheckoutFor, type CheckoutResult } from "@/lib/checkout";

export async function beginCheckout(slug: string): Promise<CheckoutResult> {
  return beginCheckoutFor(slug);
}
