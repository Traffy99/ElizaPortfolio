import type { Metadata } from "next";
import { Legal } from "@/components/legal";

export const metadata: Metadata = { title: "Piegāde un atgriešana" };

export default function Page() {
  return <Legal titleLv="Piegāde un atgriešana" titleEn="Shipping and returns" />;
}
