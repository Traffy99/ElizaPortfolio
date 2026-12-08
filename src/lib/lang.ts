import "server-only";
import { cookies } from "next/headers";
import type { Lang } from "@/lib/i18n";

export async function getLang(): Promise<Lang> {
  const value = (await cookies()).get("es-lang")?.value;
  return value === "en" ? "en" : "lv";
}
