import type { Metadata } from "next";
import { Legal } from "@/components/legal";

export const metadata: Metadata = { title: "Piegāde un atgriešana" };

export default function Page() {
  return <Legal kind="shipping" />;
}
