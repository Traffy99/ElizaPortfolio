import { Footer } from "@/components/footer";
import { Header, PageMain } from "@/components/header";
import { ScrollReveal } from "@/components/scroll-reveal";
import { StudioDock } from "@/components/studio-dock";
import { ThemeSwitch } from "@/components/theme-switch";
import { ToTop } from "@/components/to-top";
import { getLang } from "@/lib/lang";
import "@/styles/eliza.css";

export default async function V1Layout({ children }: { children: React.ReactNode }) {
  const lang = await getLang();
  return (
    <>
      <Header lang={lang} />
      <PageMain>{children}</PageMain>
      <Footer lang={lang} />
      <ScrollReveal />
      <ToTop lang={lang} />
      <StudioDock />
      <ThemeSwitch />
    </>
  );
}
