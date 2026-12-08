"use client";

import { useEffect, useId, useRef, useState } from "react";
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
      <label>
        {t.yourName}
        <input name="name" required maxLength={80} autoComplete="name" />
      </label>
      <label>
        {t.yourEmail}
        <input name="email" type="email" required maxLength={120} autoComplete="email" />
      </label>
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

export function ContactButton({
  lang,
  className,
  children,
}: {
  lang: Lang;
  className?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>{children}</button>
      {open ? <ContactModal lang={lang} onClose={() => setOpen(false)} /> : null}
    </>
  );
}

function ContactModal({ lang, onClose }: { lang: Lang; onClose: () => void }) {
  const t = copy[lang];
  const titleId = useId();
  const ref = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeRef.current();
    };
    document.addEventListener("keydown", onKey);
    const field = ref.current?.querySelector("input");
    if (field instanceof HTMLElement) field.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="modal-back" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        ref={ref}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-head">
          <h2 id={titleId}>{t.writeMe}</h2>
          <button type="button" className="modal-x" onClick={onClose}>{t.close}</button>
        </div>
        <ContactForm lang={lang} />
      </div>
    </div>
  );
}
