import type { Metadata } from "next";
import Link from "next/link";
import { getLang } from "@/lib/lang";

export const metadata: Metadata = { title: "Pasūtījums" };

export default async function SuccessPage() {
  const lang = await getLang();
  return (
    <section className="container plain">
      <h1 className="display" style={{ fontSize: "var(--fs-h1-work)" }}>
        {lang === "lv" ? "Maksājums vēl nav pieslēgts" : "Payment is not connected yet"}
      </h1>
      <p style={{ marginTop: 24 }}>
        {lang === "lv"
          ? "EveryPay konts vēl nav pievienots, tāpēc maksājumu nevar apstiprināt."
          : "The EveryPay account is not connected yet, so a payment cannot be confirmed."}
      </p>
      <Link href="/galerija" className="link-u" style={{ display: "inline-block", marginTop: 28 }}>
        {lang === "lv" ? "Atpakaļ uz galeriju" : "Back to the gallery"}
      </Link>
    </section>
  );
}
