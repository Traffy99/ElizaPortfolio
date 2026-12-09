import type { Metadata } from "next";
import { V2Legal } from "@/components/v2/legal";

export const metadata: Metadata = { title: "Piegāde un atgriešana" };

export default function Page() {
  return <V2Legal titleLv="Piegāde un atgriešana" titleEn="Shipping and returns" />;
}
