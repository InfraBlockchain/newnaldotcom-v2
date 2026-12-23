"use client";

import { Fragment, useEffect, useRef, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

// The hero headline. When a lock opens in the field behind it, the words for
// "sensitive data" turn into the very thing being unlocked, and back when it
// locks. `vault-field.tsx` sends the cue, so the two always move together.
// The server HTML and screen readers only ever get the plain sentence.

export const VAULT_CUE = "newnal:vault";
export type VaultCue = CustomEvent<number | null>; // which value is open, or none

const CIPHER = "0123456789ABCDEFKXZ#%&?";
const SPIN = 420; // ms to settle, left to right

export type HeroSwap = {
  /** the headline's lines; {braces} mark the words that change */
  lines: readonly string[];
  /** phone number, birth date, blood pressure; `tail` replaces the text right after the braces */
  values: readonly { text: string; tail?: string }[];
};

export function HeroTitle({ title, swap, className }: { title: string; swap: HeroSwap; className?: string }) {
  const word = useRef<HTMLSpanElement>(null);
  const value = useRef<HTMLSpanElement>(null);
  const tail = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const w = word.current;
    const v = value.current;
    if (!w || !v) return;
    const plainTail = tail.current?.textContent ?? "";
    let raf = 0;
    let shown = "";

    const show = (text: string, scale: number) => {
      v.textContent = text;
      v.style.fontSize = `${scale}em`;
    };
    // the size at which the value fills the words' place, never above the headline's own
    const fit = (text: string) => {
      show(text, 1);
      const room = "free" in v.dataset ? Infinity : w.offsetWidth;
      return Math.min(1, room / v.offsetWidth);
    };
    const spin = (to: string, scale: number, out: boolean, done?: () => void) => {
      cancelAnimationFrame(raf);
      const from = performance.now();
      let last = 0;
      const step = (now: number) => {
        const k = Math.min(1, (now - from) / SPIN);
        if (now - last > 45 || k === 1) {
          last = now;
          const kept = Math.floor((out ? 1 - k : k) * to.length);
          show([...to].map((c, i) => (i < kept || c === " " ? c : CIPHER[Math.floor(Math.random() * CIPHER.length)])).join(""), scale);
        }
        if (k < 1) raf = requestAnimationFrame(step);
        else done?.();
      };
      raf = requestAnimationFrame(step);
    };

    const onCue = (e: Event) => {
      const i = (e as VaultCue).detail;
      const next = i === null ? undefined : swap.values[i];
      if (next) {
        shown = next.text;
        const scale = fit(shown);
        w.style.opacity = "0";
        v.style.opacity = "1";
        if (tail.current) tail.current.textContent = next.tail ?? plainTail;
        spin(shown, scale, false);
      } else if (shown) {
        const scale = parseFloat(v.style.fontSize) || 1;
        spin(shown, scale, true, () => {
          v.style.opacity = "0";
          w.style.opacity = "";
          if (tail.current) tail.current.textContent = plainTail;
        });
        shown = "";
      }
    };
    window.addEventListener(VAULT_CUE, onCue);
    return () => {
      window.removeEventListener(VAULT_CUE, onCue);
      cancelAnimationFrame(raf);
    };
  }, [swap]);

  // words rise one after another in plain CSS, before any JavaScript runs
  const lines = swap.lines.map((line) => line.split(/(\{[^}]+\}\S?|\s+)/).filter((p) => p && p.trim()));
  const starts = lines.map((_, i) => lines.slice(0, i).reduce((n, l) => n + l.length, 0));
  return (
    <h1 className={className} aria-label={title}>
      <span aria-hidden="true">
        {lines.map((parts, l) => (
          <Fragment key={l}>
            {l > 0 && <br />}
            {parts.map((part, k) => {
              const slot = part.match(/^\{([^}]+)\}(\S?)$/);
              const glued = !swap.lines[l].includes(` ${part}`); // no space before it in the copy
              return (
                <Fragment key={k}>
                  {k > 0 && !glued ? " " : null}
                  <span className={cn("inline-block overflow-x-visible overflow-y-clip pb-[0.16em] -mb-[0.16em] align-bottom", slot && "whitespace-nowrap")}>
                    <span className="reveal-word inline-block" style={{ "--d": `${(starts[l] + k) * 28}ms`, "--t": "700ms" } as CSSProperties}>
                      {slot ? (
                        <>
                          <span className="relative inline-block">
                            <span ref={word}>{slot[1]}</span>
                            <span className="absolute inset-y-0 left-0 flex items-center">
                              <span ref={value} data-free={l === lines.length - 1 && k === parts.length - 1 ? "" : undefined} className="font-pixel whitespace-nowrap font-medium leading-none tracking-[-0.02em] text-signal opacity-0 [-webkit-text-stroke:0.028em_currentColor]" />
                            </span>
                          </span>
                          {slot[2] && <span ref={tail}>{slot[2]}</span>}
                        </>
                      ) : (
                        part
                      )}
                    </span>
                  </span>
                </Fragment>
              );
            })}
          </Fragment>
        ))}
      </span>
    </h1>
  );
}
