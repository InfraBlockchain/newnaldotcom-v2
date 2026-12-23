"use client";

import { motion } from "motion/react";
import { Fragment, type CSSProperties, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useReduce } from "@/lib/use-reduce";

const ease = [0.22, 1, 0.36, 1] as const;

type Part = { text: string; aios?: boolean; strong?: boolean };
// A unit never breaks inside. Between units: a space, or (Chinese) a plain
// line-break opportunity with no space.
type Unit = { parts: Part[]; before: "space" | "break" | "none" };

const HAN = /[\u3400-\u9fff\uf900-\ufaff]/;
const HANGUL = /[\uac00-\ud7a3]/;
// kinsoku: never start a line with these, never end a line with those
const CLOSING = /^[，。、；：！？）」』》〉】…—·,.;:!?)\]}%]+$/;
const OPENING = /^[（「『《〈【(\[{]+$/;

// Chinese words, via the platform word segmenter (both server and browser);
// two-character chunks where it is missing.
function segmentHan(text: string): string[] {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const seg = new Intl.Segmenter("zh-Hans", { granularity: "word" });
    return Array.from(seg.segment(text), (s) => s.segment);
  }
  return text.match(/.{1,2}/gu) ?? [text];
}

// Splits copy (with {aios} and **bold** markup) into unbreakable units that
// rise and unblur in sequence. Text with no space between it ("aios." or
// "**bold**는") stays in one unit; Chinese breaks only between words, never
// before closing punctuation or after an opening bracket.
function tokenize(text: string): Unit[] {
  const units: Unit[] = [];
  let open = false; // can the next part join the last unit (no space since)?
  let gap: Unit["before"] = "none";
  const push = (part: Part, join: boolean) => {
    const last = units[units.length - 1];
    if (last && join && open) { last.parts.push(part); return; }
    units.push({ parts: [part], before: units.length ? gap : "none" });
    gap = "none";
    open = true;
  };
  for (const run of text.split(/(\{aios\}|\*\*[^*]+\*\*)/g).filter(Boolean)) {
    if (run === "{aios}") { push({ text: "aios", aios: true }, true); continue; }
    const strong = run.startsWith("**");
    const body = strong ? run.slice(2, -2) : run;
    for (const piece of body.split(/(\s+)/)) {
      if (!piece) continue;
      if (/^\s+$/.test(piece)) { open = false; gap = "space"; continue; }
      if (!HAN.test(piece) || HANGUL.test(piece)) { push({ text: piece, strong }, true); continue; }
      let afterOpening = false;
      segmentHan(piece).forEach((seg, k) => {
        const join = k === 0 || afterOpening || CLOSING.test(seg);
        if (!join) { open = false; gap = "break"; }
        push({ text: seg, strong }, join);
        afterOpening = OPENING.test(seg);
      });
    }
  }
  return units;
}

export function RevealWords({
  text,
  as: Tag = "h2",
  className,
  delay = 0,
  stagger = 0.045,
  duration = 0.9,
  immediate = false,
  commaBreak = false,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  immediate?: boolean;
  /** start a new line after each comma (two-part Korean and Chinese headlines) */
  commaBreak?: boolean;
}) {
  const reduce = useReduce();
  const units = tokenize(text);
  return (
    // One copy of the words, so crawlers and copy-paste read the heading once.
    // Screen readers get the plain sentence from aria-label rather than a
    // word-by-word walk through the animated spans.
    <Tag className={className} aria-label={text.replace(/\{aios\}/g, "aios").replace(/\*\*/g, "")}>
      <span aria-hidden="true">
        {units.map((u, n) => {
          const word = u.parts.map((p, k) => (
            <span key={k} className={cn(p.aios && "aios", p.strong && "text-ink")}>{p.text}</span>
          ));
          const prev = units[n - 1]?.parts.at(-1)?.text ?? "";
          const gap = commaBreak && /[,，]$/.test(prev) ? <br /> : u.before === "space" ? " " : null;
          if (reduce) return <Fragment key={n}>{gap}<span className="inline-block">{word}</span></Fragment>;
          // the hero: plain CSS keyframes, so it does not wait for the
          // JavaScript bundle to load and hydrate
          if (immediate)
            return (
              <Fragment key={n}>
                {gap}
                <span className="inline-block overflow-x-visible overflow-y-clip pb-[0.16em] -mb-[0.16em] align-bottom">
                  <span className="reveal-word inline-block" style={{ "--d": `${(delay + n * stagger) * 1000}ms`, "--t": `${duration * 1000}ms` } as CSSProperties}>{word}</span>
                </span>
              </Fragment>
            );
          return (
            <Fragment key={n}>
              {gap}
              {/* clips only vertically (the rise), with room for descenders; tight
                  tracking pushes glyph ink past the box sides, so those stay open */}
              <span className="inline-block overflow-x-visible overflow-y-clip pb-[0.16em] -mb-[0.16em] align-bottom">
                <motion.span
                  className="inline-block will-change-transform"
                  initial={{ y: "105%", opacity: 0, filter: "blur(8px)" }}
                  whileInView={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                  viewport={{ once: true, margin: "0px 0px -12% 0px" }}
                  transition={{ duration, ease, delay: delay + n * stagger }}
                >
                  {word}
                </motion.span>
              </span>
            </Fragment>
          );
        })}
      </span>
    </Tag>
  );
}

export function FadeUp({ children, className, delay = 0, y = 28, as = "div" }: { children: ReactNode; className?: string; delay?: number; y?: number; as?: "div" | "li" }) {
  const reduce = useReduce();
  const Tag = as;
  if (reduce) return <Tag className={className}>{children}</Tag>;
  const Motion = as === "li" ? motion.li : motion.div;
  return (
    <Motion
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1, ease, delay }}
    >
      {children}
    </Motion>
  );
}
