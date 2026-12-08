import { CookieBanner } from "@/components/cookie-banner";
import { Footer } from "@/components/footer";
import { Header, PageMain } from "@/components/header";
import { ScrollReveal } from "@/components/scroll-reveal";
import { ThemeSwitch } from "@/components/theme-switch";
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
      <ThemeSwitch />
      <CookieBanner lang={lang} />
    </>
  );
}
