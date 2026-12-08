"use client";

import { useState } from "react";
import { copy, type Lang } from "@/lib/i18n";

export function ContactForm({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "fail">("idle");
  const [note, setNote] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (String(data.get("company") || "").trim()) return;
    setStatus("sending");
    setNote("");
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: String(data.get("name") || ""),
        email: String(data.get("email") || ""),
        message: String(data.get("message") || ""),
        company: String(data.get("company") || ""),
      }),
    });
    const body = (await res.json().catch(() => null)) as { ok?: boolean; code?: string } | null;
    if (res.ok && body?.ok) {
      setStatus("sent");
      event.currentTarget.reset();
      return;
    }
    setStatus("fail");
    setNote(body?.code === "unconfigured" ? t.mailOff : t.sendFail);
  }

  if (status === "sent") return <p className="mail-note" role="status">{t.sent}</p>;

  return (
    <form className="mail-form" onSubmit={onSubmit}>
      <div className="mail-row">
        <label>
          {t.yourName}
          <input name="name" required maxLength={80} autoComplete="name" />
        </label>
        <label>
          {t.yourEmail}
          <input name="email" type="email" required maxLength={120} autoComplete="email" />
        </label>
      </div>
      <label>
        {t.yourMessage}
        <textarea name="message" required maxLength={4000} rows={5} />
      </label>
      <div className="mail-trap" aria-hidden="true">
        <input name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="mail-send" type="submit" disabled={status === "sending"}>{t.send}</button>
      {status === "fail" ? <p className="mail-note" role="alert">{note}</p> : null}
    </form>
  );
}
