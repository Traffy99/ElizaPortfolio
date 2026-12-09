"use client";

import { useEffect, useState } from "react";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const [en, setEn] = useState(false);
  useEffect(() => setEn(document.documentElement.lang === "en"), []);
  return (
    <section className="container plain">
      <h1 className="display" style={{ fontSize: "var(--fs-h1-work)" }}>{en ? "This page couldn’t be loaded" : "Lapu neizdevās ielādēt"}</h1>
      <button type="button" className="cta-link" onClick={() => reset()}>
        <span className="round round--cta">→</span>
        {en ? "Try again" : "Mēģināt vēlreiz"}
      </button>
    </section>
  );
}
