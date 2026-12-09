import type { Metadata } from "next";
import { Legal } from "@/components/legal";

export const metadata: Metadata = { title: "Lietošanas noteikumi" };

export default function Page() {
  return <Legal titleLv="Lietošanas noteikumi" titleEn="Terms of use" />;
}
