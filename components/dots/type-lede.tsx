"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

// The hero subheading types itself out, as on the live newnal.com: 700 ms
// after load, one character every 70 ms, with a blinking caret. The untyped
// rest stays in place as transparent text, so lines wrap exactly as in the
// final copy (no reflow) and the whole sentence is in the server HTML.
// Copy markup: {aios} is the dot wordmark, **text** is emphasis.
const START = 700;
const STEP = 70;

type Seg = { t: string; kind: "text" | "aios" | "strong" };

function segments(text: string): Seg[] {
  return text
    .split(/(\{aios\}|\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((p) => (p === "{aios}" ? { t: "aios", kind: "aios" } : p.startsWith("**") ? { t: p.slice(2, -2), kind: "strong" } : { t: p, kind: "text" }));
}

export function TypeLede({ text, className }: { text: string; className?: string }) {
  const segs = segments(text);
  const total = segs.reduce((a, s) => a + [...s.t].length, 0);
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (reduce) return;
    let i: ReturnType<typeof setInterval> | undefined;
    const d = setTimeout(() => {
      i = setInterval(() => setN((v) => {
        if (v + 1 >= total) clearInterval(i);
        return Math.min(total, v + 1);
      }), STEP);
    }, START);
    return () => { clearTimeout(d); clearInterval(i); };
  }, [reduce, total]);

  const shownCount = reduce ? total : n;
  // start offset of each segment, so render needs no running counter
  const starts = segs.map((_, k) => segs.slice(0, k).reduce((a, s) => a + [...s.t].length, 0));
  const caretSeg = shownCount < total ? segs.findIndex((s, k) => starts[k] + [...s.t].length > shownCount) : -1;
  return (
    <p className={className}>
      {segs.map((s, k) => {
        const chars = [...s.t];
        const take = Math.max(0, Math.min(chars.length, shownCount - starts[k]));
        const shown = chars.slice(0, take).join("");
        const hidden = chars.slice(take).join("");
        const withCaret = k === caretSeg;
        const cls = cn(s.kind === "aios" && "aios", s.kind === "strong" && "font-semibold text-ink");
        return (
          <span key={k} className={cls || undefined}>
            {shown}
            {withCaret && <span aria-hidden className="type-caret" />}
            {hidden && <span className="text-transparent">{hidden}</span>}
          </span>
        );
      })}
    </p>
  );
}
