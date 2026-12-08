"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function ScrollReveal() {
  const path = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const supportsView = CSS.supports("animation-timeline: view()");
    if (supportsView || reduce) {
      document.documentElement.classList.remove("no-view");
      return;
    }
    document.documentElement.classList.add("no-view");
    const root = document.querySelector("main");
    if (!root) return;

    const seen = new WeakSet<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
    );

    const watch = (node: Element) => {
      if (seen.has(node) || !node.classList.contains("reveal")) return;
      seen.add(node);
      io.observe(node);
    };

    root.querySelectorAll(".reveal").forEach(watch);
    const changes = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          if (node.classList.contains("reveal")) watch(node);
          node.querySelectorAll(".reveal").forEach(watch);
        });
      }
    });
    changes.observe(root, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      changes.disconnect();
    };
  }, [path]);

  return null;
}
