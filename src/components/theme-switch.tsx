"use client";

import { useEffect, useState } from "react";
import { THEMES } from "@/lib/catalog";

const IDS = THEMES.map((theme) => theme[0]);

export function ThemeSwitch() {
  const [show, setShow] = useState(false);
  const [current, setCurrent] = useState("blue");

  useEffect(() => {
    setShow(new URLSearchParams(window.location.search).get("preview") === "1");
    setCurrent(document.documentElement.dataset.theme ?? "blue");
  }, []);

  if (!show) return null;

  function apply(id: string) {
    document.documentElement.dataset.theme = id;
    localStorage.setItem("es-theme", JSON.stringify(id));
    setCurrent(id);
  }

  return (
    <div className="theme-switch" role="group" aria-label="Krāsu tēma">
      <span>Krāsa</span>
      {THEMES.map(([id, label, bg, btn]) => (
        <button
          key={id}
          className="swatch"
          type="button"
          title={label}
          aria-label={label}
          aria-pressed={current === id}
          style={{ background: bg, ["--sw-btn" as string]: btn }}
          onClick={() => apply(IDS.includes(id) ? id : "blue")}
        />
      ))}
    </div>
  );
}
