"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

type Step = { href: string; label: string };

export function WorkStage({ children, prev, next, className }: { children: React.ReactNode; prev: Step | null; next: Step | null; className: string }) {
  const router = useRouter();
  const touch = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable=true]")) return;
      if (event.key === "ArrowLeft" && prev) router.push(prev.href, { scroll: false });
      if (event.key === "ArrowRight" && next) router.push(next.href, { scroll: false });
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next, router]);

  return (
    <div
      className={`${className} has-steps`}
      onTouchStart={(event) => {
        const point = event.touches[0];
        touch.current = point ? { x: point.clientX, y: point.clientY } : null;
      }}
      onTouchEnd={(event) => {
        const start = touch.current;
        const point = event.changedTouches[0];
        touch.current = null;
        if (!start || !point) return;
        const dx = point.clientX - start.x;
        const dy = point.clientY - start.y;
        if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
        const step = dx > 0 ? prev : next;
        if (step) router.push(step.href, { scroll: false });
      }}
    >
      {children}
      {prev ? (
        <Link className="step-btn step-btn--prev" href={prev.href} scroll={false} aria-label={prev.label} title={prev.label}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
        </Link>
      ) : null}
      {next ? (
        <Link className="step-btn step-btn--next" href={next.href} scroll={false} aria-label={next.label} title={next.label}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
        </Link>
      ) : null}
    </div>
  );
}
