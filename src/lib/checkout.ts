import "server-only";
import { headers } from "next/headers";
import { getWork } from "@/lib/content";
import { isShown, type Work } from "@/lib/site";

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
    if (!work || !isShown(work) || work.sold || work.price == null) continue;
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
  return { ok: true, url: `${origin}/checkout/preview?ids=${query}` };
}
