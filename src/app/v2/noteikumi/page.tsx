import type { Metadata } from "next";
import { V2Legal } from "@/components/v2/legal";

export const metadata: Metadata = { title: "Lietošanas noteikumi" };

export default function Page() {
  return <V2Legal titleLv="Lietošanas noteikumi" titleEn="Terms of use" />;
}
