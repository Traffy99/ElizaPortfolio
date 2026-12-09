import type { Metadata } from "next";
import { Legal } from "@/components/legal";

export const metadata: Metadata = { title: "Privātuma un sīkdatņu politika" };

export default function Page() {
  return <Legal titleLv="Privātuma un sīkdatņu politika" titleEn="Privacy and cookie policy" />;
}
