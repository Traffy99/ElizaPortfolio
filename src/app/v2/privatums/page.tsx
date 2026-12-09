import type { Metadata } from "next";
import { V2Legal } from "@/components/v2/legal";

export const metadata: Metadata = { title: "Privātuma un sīkdatņu politika" };

export default function Page() {
  return <V2Legal titleLv="Privātuma un sīkdatņu politika" titleEn="Privacy and cookie policy" />;
}
