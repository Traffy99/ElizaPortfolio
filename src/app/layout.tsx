import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import { SiteFooter, SiteHeader } from "@/components/site-frame";
import { paymentsLive } from "@/lib/stripe";
import "./globals.css";

const sans = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
});

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: {
    default: "Long Light",
    template: "%s · Long Light",
  },
  description:
    "A studio catalog of single paintings. Buy a work and the payment is paid to the studio through Stripe.",
};

export const dynamic = "force-dynamic";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const live = paymentsLive();
  return (
    <html lang="en">
      <body className={`${sans.variable} ${display.variable} antialiased`}>
        <div className="flex min-h-screen flex-col">
          <SiteHeader paymentsLive={live} />
          <div className="flex-1">{children}</div>
          <SiteFooter paymentsLive={live} />
        </div>
      </body>
    </html>
  );
}
