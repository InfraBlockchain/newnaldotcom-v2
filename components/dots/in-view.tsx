"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Mounts its children only while near the viewport, so at most one or two
// WebGL contexts are alive at any time. Reduced motion shows the fallback.
export function InView({ children, fallback = null, className, margin = "200px" }: { children: ReactNode; fallback?: ReactNode; className?: string; margin?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting && !reduce), { rootMargin: margin });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [margin]);
  return <div ref={ref} className={className}>{on ? children : fallback}</div>;
}
