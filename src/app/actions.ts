"use server";

import { beginCheckoutFor, type CheckoutResult } from "@/lib/checkout";

export async function beginCheckout(ids: string[]): Promise<CheckoutResult> {
  return beginCheckoutFor(Array.isArray(ids) ? ids.slice(0, 20) : []);
}
