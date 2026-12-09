"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function AdminLogin({ configured }: { configured: boolean }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        router.refresh();
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      setError(data.error === "wait" ? "Pārāk daudz mēģinājumu. Pamēģini pēc 15 minūtēm." : "Nepareiza parole.");
    } catch {
      setError("Neizdevās savienoties. Pamēģini vēlreiz.");
    }
    setBusy(false);
  }

  return (
    <main className="adm-login">
      <form className="adm-card" onSubmit={submit}>
        <h1><span className="logo logo--mark" aria-hidden="true" /> Administrēšana</h1>
        {configured ? (
          <>
            <label>
              Parole
              <input type="password" autoComplete="current-password" autoFocus value={password} onChange={(event) => setPassword(event.target.value)} />
            </label>
            {error ? <p className="adm-login-error" role="alert">{error}</p> : null}
            <div className="adm-actions">
              <button className="adm-save" type="submit" disabled={busy || !password}>{busy ? "Pārbauda…" : "Ieiet"}</button>
              <Link href="/">Uz vietni</Link>
            </div>
          </>
        ) : (
          <p className="adm-hint">Administrēšanas parole vēl nav iestatīta.</p>
        )}
      </form>
    </main>
  );
}
