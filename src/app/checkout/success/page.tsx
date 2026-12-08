import Link from "next/link";
import { confirmCheckoutSession } from "@/lib/checkout";
import { getLang } from "@/lib/lang";

type Props = { searchParams: Promise<{ session_id?: string }> };

export default async function SuccessPage({ searchParams }: Props) {
  const lang = await getLang();
  const sessionId = (await searchParams).session_id;
  const result = sessionId ? await confirmCheckoutSession(sessionId) : { state: "missing" as const };
  const paid = result.state === "paid";

  return (
    <section className="container plain">
      <h1 className="display" style={{ fontSize: "var(--fs-h1-work)" }}>
        {paid
          ? lang === "lv" ? "Maksājums saņemts" : "Payment received"
          : lang === "lv" ? "Maksājumu neizdevās apstiprināt" : "The payment could not be confirmed"}
      </h1>
      {paid ? <p style={{ marginTop: 24 }}>{result.summary}</p> : null}
      <Link href="/galerija" className="link-u" style={{ display: "inline-block", marginTop: 28 }}>
        {lang === "lv" ? "Atpakaļ uz galeriju" : "Back to the gallery"}
      </Link>
    </section>
  );
}
