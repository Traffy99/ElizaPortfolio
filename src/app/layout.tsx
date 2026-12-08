import type { Metadata } from "next";
import Script from "next/script";
import { CartProvider } from "@/components/cart-provider";
import { CookieBanner } from "@/components/cookie-banner";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { ScrollReveal } from "@/components/scroll-reveal";
import { ThemeSwitch } from "@/components/theme-switch";
import { getLang } from "@/lib/lang";
import "@/styles/eliza.css";

export const metadata: Metadata = {
  title: {
    default: "Elīza Skutāne",
    template: "%s — Elīza Skutāne",
  },
  description: "Gleznas, printi un pasūtījumi.",
};

export const dynamic = "force-dynamic";

const themeBoot = `
try {
  var allowed = ["blue","green","burgundy","violet","mahogany","deep-space","oxford","amber","steel"];
  var query = new URLSearchParams(location.search).get("theme");
  var stored = null;
  try { stored = JSON.parse(localStorage.getItem("es-theme") || "null"); } catch (e) {}
  var theme = query || stored || "blue";
  if (allowed.indexOf(theme) < 0) theme = "blue";
  document.documentElement.dataset.theme = theme;
} catch (e) {}
`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await getLang();
  return (
    <html lang={lang} data-theme="blue">
      <body>
        <Script id="theme-boot" strategy="beforeInteractive">{themeBoot}</Script>
        <CartProvider>
          <Header lang={lang} />
          <main>{children}</main>
          <Footer lang={lang} />
          <ScrollReveal />
          <ThemeSwitch />
          <CookieBanner lang={lang} />
        </CartProvider>
      </body>
    </html>
  );
}
