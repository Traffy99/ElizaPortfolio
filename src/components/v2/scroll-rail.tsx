"use client";

import { useEffect, useRef, useState } from "react";

export function ScrollRail({
  children,
  count,
  backLabel,
  forwardLabel,
}: {
  children: React.ReactNode;
  count: number;
  backLabel: string;
  forwardLabel: string;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ overflow: false, start: true, end: true });

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const measure = () => {
      const max = el.scrollWidth - el.clientWidth;
      setEdge({
        overflow: max > 4,
        start: el.scrollLeft <= 2,
        end: el.scrollLeft >= max - 2,
      });
    };
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => {
      el.removeEventListener("scroll", measure);
      observer.disconnect();
    };
  }, [count]);

  function move(direction: -1 | 1) {
    const el = scroller.current;
    if (!el) return;
    const card = el.firstElementChild;
    const gap = Number.parseFloat(getComputedStyle(el).columnGap || getComputedStyle(el).gap) || 16;
    const step = card instanceof HTMLElement ? card.offsetWidth + gap : el.clientWidth * 0.8;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * step, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <div className="rail-wrap rail--contained">
      <div className="rail" ref={scroller}>
        {children}
      </div>
      {edge.overflow ? (
        <>
          <button className="rail-arrow rail-arrow--prev" type="button" aria-label={backLabel} disabled={edge.start} onClick={() => move(-1)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
          </button>
          <button className="rail-arrow rail-arrow--next" type="button" aria-label={forwardLabel} disabled={edge.end} onClick={() => move(1)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
          </button>
        </>
      ) : null}
    </div>
  );
}
