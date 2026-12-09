"use server";

import { beginCheckoutFor, type CheckoutResult } from "@/lib/checkout";

export async function beginCheckout(ids: string[], design?: "v1" | "v2"): Promise<CheckoutResult> {
  return beginCheckoutFor(Array.isArray(ids) ? ids.slice(0, 20) : [], design === "v2" ? "v2" : "v1");
}
