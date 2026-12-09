import type { Metadata } from "next";
import Link from "next/link";
import { copy } from "@/lib/i18n";
import { getLang } from "@/lib/lang";

export const metadata: Metadata = { title: "Pasūtījums" };

export default async function SuccessPage() {
  const lang = await getLang();
  return (
    <section className="container plain">
      <p className="eyebrow">{copy[lang].order}</p>
      <h1 className="display">
        {lang === "lv" ? "Maksājums vēl nav pieslēgts" : "Payment is not connected yet"}
      </h1>
      <p style={{ marginTop: 24 }}>
        {lang === "lv"
          ? "EveryPay vēl nav pieslēgts, tāpēc maksājumu nevar apstiprināt."
          : "EveryPay isn’t connected yet, so the payment can’t be confirmed."}
      </p>
      <Link href="/galerija" className="link-u" style={{ display: "inline-block", marginTop: 28 }}>
        {lang === "lv" ? "Atpakaļ uz galeriju" : "Back to the gallery"}
      </Link>
    </section>
  );
}
