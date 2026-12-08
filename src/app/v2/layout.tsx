import { V2Frame } from "@/components/v2/frame";
import { getLang } from "@/lib/lang";
import "@/styles/v2.css";

export default async function V2Layout({ children }: { children: React.ReactNode }) {
  const lang = await getLang();
  return <V2Frame lang={lang}>{children}</V2Frame>;
}
