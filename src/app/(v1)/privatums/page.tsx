import type { Metadata } from "next";
import { Legal } from "@/components/legal";

export const metadata: Metadata = { title: "Privātuma un sīkdatņu politika" };

export default function Page() {
  return <Legal kind="privacy" />;
}
