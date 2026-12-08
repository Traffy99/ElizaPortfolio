"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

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
      <span aria-hidden="true"> · </span>
      <Link href="/admin">Admin</Link>
    </span>
  );
}
