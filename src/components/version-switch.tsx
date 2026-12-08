"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { THEMES } from "@/lib/catalog";

const THEME_IDS: string[] = THEMES.map((theme) => theme[0]);

function ThemeMenu() {
  const [current, setCurrent] = useState("blue");

  useEffect(() => {
    const theme = document.documentElement.dataset.theme ?? "blue";
    setCurrent(THEME_IDS.includes(theme) ? theme : "blue");
  }, []);

  function apply(id: string) {
    const next = THEME_IDS.includes(id) ? id : "blue";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("es-theme", JSON.stringify(next));
    setCurrent(next);
  }

  return (
    <select className="theme-menu" aria-label="Krāsu tēma" value={current} onChange={(event) => apply(event.target.value)}>
      {THEMES.map(([id, label]) => (
        <option key={id} value={id}>{label}</option>
      ))}
    </select>
  );
}

export function VersionSwitch({ className }: { className?: string }) {
  const path = usePathname() || "/";
  const onV2 = path === "/v2" || path.startsWith("/v2/");
  const rest = onV2 ? path.slice(3) || "/" : path;
  const v1Href = rest.startsWith("/") ? rest : `/${rest}`;
  const v2Href = rest === "/" ? "/v2" : `/v2${rest}`;

  return (
    <span className={className ?? "ver"}>
      <Link href={v1Href} aria-current={!onV2 ? "page" : undefined}>v1</Link>
      <span aria-hidden="true"> / </span>
      <Link href={v2Href} aria-current={onV2 ? "page" : undefined}>v2</Link>
      <ThemeMenu />
      <span className="ver-sep" aria-hidden="true"> · </span>
      <Link className="ver-admin" href="/admin">Admin</Link>
    </span>
  );
}
