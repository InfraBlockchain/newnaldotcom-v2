"use client";

import { useEffect } from "react";

// Shifts the page tone as sections cross the middle of the viewport.
// Each section declares data-tone, data-tone-deep and data-tone-dot.
export function ToneController() {
  useEffect(() => {
    const root = document.documentElement;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-tone]"));
    const apply = (el: HTMLElement) => {
      root.style.setProperty("--tone", el.dataset.tone!);
      if (el.dataset.toneDeep) root.style.setProperty("--tone-deep", el.dataset.toneDeep);
      if (el.dataset.toneDot) root.style.setProperty("--tone-dot", el.dataset.toneDot);
      const meta = document.querySelector('meta[name="theme-color"]');
      meta?.setAttribute("content", el.dataset.tone!);
      window.dispatchEvent(new CustomEvent("tone", { detail: el.id }));
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) apply(e.target as HTMLElement);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  return null;
}
