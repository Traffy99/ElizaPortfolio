import type { Metadata } from "next";
import { CartProvider } from "@/components/cart-provider";
import { getLang } from "@/lib/lang";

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
  return (
    <html lang={lang}>
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
