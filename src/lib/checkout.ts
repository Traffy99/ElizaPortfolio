import "server-only";
import { getWork } from "@/lib/content";
import { isShown, type Work } from "@/lib/site";

const ID = /^[a-z0-9-]{1,40}$/;

export type CheckoutResult = { ok: true; url: string } | { ok: false; message: string };

export function payableWorks(ids: string[]): Work[] {
  const seen = new Set<string>();
  const works: Work[] = [];
  for (const id of ids) {
    if (!ID.test(id) || seen.has(id)) continue;
    seen.add(id);
    const work = getWork(id);
    if (!work || !isShown(work) || work.sold || work.price == null) continue;
    works.push(work);
  }
  return works;
}

export function beginCheckoutFor(ids: string[], design: "v1" | "v2" = "v1"): CheckoutResult {
  const works = payableWorks(ids);
  if (works.length === 0) {
    return { ok: false, message: "Nothing in this basket can be paid for yet." };
  }
  const query = works.map((work) => work.id).join(",");
  const base = design === "v2" ? "/v2/checkout/preview" : "/checkout/preview";
  return { ok: true, url: `${base}?ids=${query}` };
}
