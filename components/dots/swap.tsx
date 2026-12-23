"use client";

import { useState, type CSSProperties } from "react";
import { Button } from "@/components/ui/button";
import type { landing } from "@/content/landing";
import { cn } from "@/lib/utils";

type Copy = (typeof landing)["en"]["data"]["swap"];

// 010-1xxx numbers are never given to subscribers, so no sample can be a real person's phone.
const ROWS = [
  ["010-1357-2468", "010-DCAB-BBCA"],
  ["010-1234-5678", "010-ABCD-AABC"],
  ["010-1470-2580", "010-CABD-ACDB"],
] as const;
const HERO = 1;
const NUMBER = ROWS[HERO][0];

/** Each character flips from the digit to the letter in turn, left to right.
    font-pixel sits on the innermost spans because :lang(ko) and :lang(zh) set a font on every element. */
function Flip({ from, to, on, delay = 0, className }: { from: string; to: string; on: boolean; delay?: number; className?: string }) {
  return (
    <span className={cn("inline-flex whitespace-nowrap", className)}>
      <span className="sr-only">{on ? to : from}</span>
      {[...from].map((ch, i) => {
        const same = ch === to[i];
        return (
          <span key={i} aria-hidden className="relative inline-block w-[0.68em] text-center" style={{ "--fd": `${delay + i * 45}ms` } as CSSProperties}>
            <span className={cn("inline-block font-pixel font-medium transition-[transform,opacity,color] duration-300 [transition-delay:var(--fd)]", same ? (on ? "text-white/60" : "text-white") : on ? "-translate-y-[45%] text-white opacity-0" : "text-white")}>{ch}</span>
            {!same && <span className={cn("absolute inset-0 font-pixel font-medium transition-[transform,opacity] duration-300 [transition-delay:var(--fd)]", on ? "text-white/80" : "translate-y-[45%] text-white/80 opacity-0")}>{to[i]}</span>}
          </span>
        );
      })}
    </span>
  );
}

const panel = "rounded-[24px] border p-[clamp(20px,2.2vw,32px)] transition-colors duration-500";
const tag = "text-[0.875rem] font-semibold leading-[1.5]";

// One phone number, three moments: what the database holds today, what it holds
// with a node (and how a job gets the real number), and what a break-in gets.
export function Swap({ t }: { t: Copy }) {
  const [node, setNode] = useState(false);
  const [access, setAccess] = useState<"waiting" | "open" | "ended">("waiting");
  const [breach, setBreach] = useState(false);
  const pick = (next: boolean) => { setNode(next); setBreach(false); setAccess("waiting"); };
  const reset = () => pick(false);

  return (
    <div>
      <div role="group" aria-label={t.view} className="mb-5 inline-flex rounded-full border border-white/15 bg-white/[0.04] p-1">
        {[t.today, t.node].map((name, k) => (
          <button
            key={name}
            type="button"
            aria-pressed={node === (k === 1)}
            onClick={() => pick(k === 1)}
            className={cn("min-h-11 rounded-full px-5 text-[1rem] font-semibold transition-colors duration-300 focus-visible:outline-white", node === (k === 1) ? "bg-[#f5f4f0] text-ink" : "text-white/72 hover:text-white")}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* the company's side */}
        <div className={cn(panel, "flex flex-col border-white/12 bg-white/[0.04]", breach && "border-white/60")}>
          <p className={cn(tag, "text-white/60")}>{t.db}</p>
          <ul className={cn("mt-5 divide-y divide-white/12 border-y border-white/12 text-[clamp(1.75rem,3.3vw,3.25rem)] leading-none max-sm:text-[clamp(1.5rem,8.2vw,2.25rem)]", breach && "breach")}>
            {ROWS.map(([real, stand], k) => (
              <li key={real} className="py-[0.5em]"><Flip from={real} to={stand} on={node} delay={k * 90} /></li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-4 pt-6">
            <Button type="button" size="nav" variant={breach ? "ghost" : "paper"} className={cn("min-h-11 focus-visible:outline-white", breach && "text-white ring-1 ring-white/25 hover:bg-white/10 hover:text-white")} onClick={() => (breach ? reset() : setBreach(true))}>
              {breach ? t.again : t.breach}
            </Button>
            <p aria-live="polite" className="min-h-[3em] flex-1 basis-[13rem] text-[1.0625rem] leading-[1.5]">
              {breach && (
                <>
                  <span className={cn(tag, "block text-white/60")}>{t.loot}</span>
                  <span className="font-semibold text-white">{node ? t.lootNode : t.lootToday}</span>
                </>
              )}
            </p>
          </div>
        </div>

        {/* the customer's side */}
        <div className={cn(panel, "flex flex-col", !node && "lg:justify-center", node ? "border-signal/45 bg-signal/[0.08]" : "border-white/12 bg-transparent")}>
          <div className={cn("flex items-center gap-5", !node && "lg:flex-col lg:text-center")}>
            <svg viewBox="0 0 100 100" aria-hidden className={cn("size-[clamp(64px,6vw,88px)] shrink-0 transition-colors duration-500", node ? "text-signal" : "text-white/25")}>
              <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="4.4" strokeDasharray="0 7.68" />
              <circle cx="50" cy="50" r="9" fill="currentColor" className={cn("transition-opacity duration-500 [transition-delay:500ms]", !node && "opacity-0")} />
            </svg>
            <div className="min-w-0">
              <p className={cn(tag, "text-white/60")}>{t.home}</p>
              <p className={cn("mt-1.5 leading-[1.2]", node ? "font-pixel text-[clamp(1.75rem,2.5vw,2.375rem)] font-medium text-white max-sm:text-[clamp(1.2rem,6.4vw,1.75rem)]" : "text-[clamp(1.25rem,1.7vw,1.5rem)] text-white/60")}>{node ? NUMBER : t.empty}</p>
            </div>
          </div>
          <div className={cn("mt-6 border-t border-white/12 pt-5", !node && "hidden")}>
            <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
              <p>
                <span className={cn(tag, "block text-white/60")}>{t.ask}</span>
                <span className="mt-1 block text-[1.25rem] font-semibold leading-[1.35] text-white">{t.item}</span>
                <span className="block text-[1.0625rem] leading-[1.5] text-white/72">{t.scope}</span>
              </p>
              <Button type="button" size="nav" variant={access === "open" ? "ghost" : "signal"} className={cn("min-h-11 min-w-[6.5rem] focus-visible:outline-white", access === "open" && "text-white ring-1 ring-white/25 hover:bg-white/10 hover:text-white")} onClick={() => setAccess(access === "open" ? "ended" : "open")}>
                {access === "open" ? t.stop : t.allow}
              </Button>
            </div>
            <p aria-live="polite" className="mt-5 flex min-h-[4.5rem] flex-col justify-center rounded-[16px] bg-black/30 px-5 py-3">
              <span className={cn(tag, "text-white/60")}>{t.sees}</span>
              <span className={cn("leading-[1.4]", access === "open" ? "font-pixel text-[1.625rem] font-medium text-white max-sm:text-[1.375rem]" : "text-[1.125rem] text-white/72")}>
                {access === "open" ? NUMBER : access === "ended" ? t.ended : t.waiting}
              </span>
            </p>
          </div>
        </div>
      </div>

      <p className="mt-8 text-[clamp(1.25rem,1.7vw,1.625rem)] font-semibold leading-[1.35] text-white">{t.line}</p>
    </div>
  );
}
