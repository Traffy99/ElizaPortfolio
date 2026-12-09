import type { Metadata } from "next";
import Script from "next/script";
import { CartProvider } from "@/components/cart-provider";
import { SiteProvider } from "@/components/site-provider";
import "@/styles/fonts.css";
import "@/styles/logo.css";
import { readSite } from "@/lib/content";
import { getLang } from "@/lib/lang";

const fontBoot = `
(function () {
  function ready() { document.documentElement.classList.add("fonts-ready"); }
  try {
    var fonts = document.fonts;
    if (!fonts || !fonts.load) { ready(); return; }
    var sample = "Elīza Skutāne ĀĒĪŪĻĶĢŠŽČŅ";
    Promise.all([
      fonts.load("400 16px Montserrat"),
      fonts.load("700 16px Montserrat"),
      fonts.load("400 16px Montserrat", sample),
      fonts.load("700 16px Montserrat", sample)
    ]).then(ready, ready);
    setTimeout(ready, 1500);
  } catch (e) { ready(); }
})();
`;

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

export const metadata: Metadata = {
  title: {
    default: "Elīza Skutāne",
    template: "%s — Elīza Skutāne",
  },
  description: "Gleznas, printi un pasūtījumi.",
};

export const dynamic = "force-dynamic";

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await getLang();
  const site = readSite();
  return (
    <html lang={lang} data-theme="blue" suppressHydrationWarning>
      <head>
        <style>{`html:not(.fonts-ready) body{visibility:hidden}`}</style>
        <link rel="preload" href="/fonts/m-latin-400.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/m-latin-700.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/m-ext-400.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/m-ext-700.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <script dangerouslySetInnerHTML={{ __html: fontBoot }} />
        <Script id="theme-boot" strategy="beforeInteractive">{themeBoot}</Script>
        <SiteProvider site={site}>
          <CartProvider>{children}</CartProvider>
        </SiteProvider>
      </body>
    </html>
  );
}
