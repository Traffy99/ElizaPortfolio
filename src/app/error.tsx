"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="container plain">
      <h1 className="display" style={{ fontSize: "var(--fs-h1-work)" }}>Lapa neatvērās</h1>
      <button type="button" className="cta-link" onClick={() => reset()}>
        <span className="round round--cta">→</span>
        Vēlreiz
      </button>
    </section>
  );
}
