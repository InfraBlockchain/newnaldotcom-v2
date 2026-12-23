"use client";

import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";

// Review mode: a scroll-spy rail of every section and sub-block, plus a
// labelled outline on each block, so feedback can name an exact anchor
// ("#proof-stats: more space above"). On by default in development; in a
// build, add ?review to the URL. Press R to toggle labels, Shift+R to hide all.
const MAP: [string, string, [string, string][]][] = [
  ["top", "Hero", [["top-proof", "Proof bar"]]],
  ["why", "Why now", [["why-figures", "Figures"]]],
  ["data", "Data Node", [["data-swap", "Placeholder"], ["data-did", "DID and key"], ["data-answers", "Answers"], ["data-value", "Statement"]]],
  ["ways", "Build", [["services", "Existing services"], ["existing", "Existing devices"], ["devices", "New AI devices"]]],
  ["aios", "aios", [["aios-components", "Components"]]],
  ["proof", "Proof", [["proof-stats", "Stats"], ["proof-partners", "Partners"], ["proof-patents", "Patents"]]],
  ["conference", "Conference", [["conference-sessions", "Sessions"]]],
  ["roles", "Partners", [["roles-panel", "Roles"], ["roles-note", "Note"]]],
  // the node page (/personal-data-node/)
  ["map", "How it connects", []],
  ["steps", "Five steps", []],
  ["keys", "DID and keys", []],
  ["attacks", "Attacks", [["attacks-remain", "What remains"]]],
  ["adopt", "Adoption", []],
  ["faq", "Questions", []],
  ["contact", "Contact", [["contact-links", "Links"], ["footer", "Footer"]]],
];

type Box = { id: string; top: number; left: number; width: number; height: number };

export function Review() {
  const [on, setOn] = useState(false);
  const [labels, setLabels] = useState(true);
  const [active, setActive] = useState("top");
  const [boxes, setBoxes] = useState<Box[]>([]);
  const [copied, setCopied] = useState("");
  const ids = useMemo(() => MAP.flatMap(([id, , kids]) => [id, ...kids.map(([k]) => k)]), []);
  // only the sections of the page being reviewed
  const [present, setPresent] = useState<Set<string>>(new Set());

  useEffect(() => {
    const dev = process.env.NODE_ENV === "development";
    const wanted = new URLSearchParams(location.search).has("review");
    const stored = localStorage.getItem("review");
    const start = stored ? stored === "1" : dev || wanted;
    const frame = requestAnimationFrame(() => setOn(start));
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "r" || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement;
      if (t.closest("input, textarea, [contenteditable]")) return;
      if (e.shiftKey) setOn((v) => { localStorage.setItem("review", v ? "0" : "1"); return !v; });
      else setLabels((v) => !v);
    };
    window.addEventListener("keydown", onKey);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("keydown", onKey); };
  }, []);

  useEffect(() => {
    if (!on) return;
    let raf = 0;
    let shown = location.hash.slice(1);
    const measure = () => {
      raf = 0;
      const line = innerHeight * 0.32;
      let current = ids[0];
      const next: Box[] = [];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el || !el.offsetParent && el.tagName !== "SECTION") continue;
        const r = el.getBoundingClientRect();
        if (r.height === 0) continue;
        if (r.top <= line) current = id;
        if (r.bottom > 0 && r.top < innerHeight) next.push({ id, top: r.top, left: r.left, width: r.width, height: r.height });
      }
      // at the very bottom the last blocks never reach the line: take the last one on screen
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4 && next.length) current = next[next.length - 1].id;
      setActive(current);
      setBoxes(next);
      // keep the address bar on the block in view, so a copied URL names it
      if (current !== shown) {
        shown = current;
        const url = current === "top" ? location.pathname + location.search : `${location.pathname}${location.search}#${current}`;
        history.replaceState(history.state, "", url);
      }
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(measure); };
    const found = requestAnimationFrame(() => setPresent(new Set(ids.filter((id) => document.getElementById(id)))));
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => { cancelAnimationFrame(raf); cancelAnimationFrame(found); window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); };
  }, [on, ids]);

  if (!on) return null;

  const parentOf = (id: string) => MAP.find(([p, , kids]) => p === id || kids.some(([k]) => k === id))?.[0];
  const copy = (id: string) => {
    const url = `${location.origin}${location.pathname}#${id}`;
    navigator.clipboard?.writeText(`#${id}`).catch(() => {});
    history.replaceState(null, "", url);
    setCopied(id);
    setTimeout(() => setCopied((c) => (c === id ? "" : c)), 1200);
  };

  return (
    <>
      {labels && (
        <div aria-hidden className="pointer-events-none fixed inset-0 z-[60]">
          {boxes.map((b) => {
            const top = MAP.some(([p]) => p === b.id);
            return (
              <div
                key={b.id}
                className={cn("absolute border border-dashed", top ? "border-ink/40" : "border-sky-500/50")}
                style={{ top: b.top, left: b.left, width: b.width, height: b.height }}
              >
                <button
                  type="button"
                  onClick={() => copy(b.id)}
                  className={cn(
                    "pointer-events-auto absolute left-1 top-1 rounded-md px-1.5 py-0.5 font-mono text-[11px] font-medium text-white shadow",
                    top ? "bg-ink ring-1 ring-white/40" : "bg-sky-600",
                  )}
                  style={{ top: Math.max(4, 76 - b.top) }}
                >
                  {copied === b.id ? "copied" : `#${b.id}`}
                </button>
              </div>
            );
          })}
        </div>
      )}

      <nav
        aria-label="Sections (review)"
        className="group/rail fixed right-3 top-1/2 z-[61] hidden -translate-y-1/2 rounded-2xl bg-white/85 p-2 text-ink shadow-[0_20px_50px_-20px_rgb(13_13_16/0.45)] ring-1 ring-black/8 backdrop-blur-xl lg:block"
      >
        <ol className="grid gap-0.5">
          {MAP.filter(([id]) => present.has(id)).map(([id, label, kids]) => (
            <li key={id}>
              <RailLink id={id} label={label} level={0} active={active === id} within={parentOf(active) === id} onCopy={copy} />
              <ol className="grid">
                {kids.map(([k, l]) => (
                  <li key={k}><RailLink id={k} label={l} level={1} active={active === k} within={false} onCopy={copy} /></li>
                ))}
              </ol>
            </li>
          ))}
        </ol>
        <p className="mt-2 hidden border-t border-hair px-2 pt-2 text-[10px] leading-snug text-muted group-hover/rail:block">
          R labels · Shift+R hide · click a label to copy
        </p>
      </nav>
    </>
  );
}

function RailLink({ id, label, level, active, within, onCopy }: { id: string; label: string; level: 0 | 1; active: boolean; within: boolean; onCopy: (id: string) => void }) {
  return (
    <a
      href={`#${id}`}
      onClick={() => onCopy(id)}
      className={cn(
        "flex items-center gap-2 rounded-lg px-2 transition-colors hover:bg-ink/5",
        level === 0 ? "h-7 text-[12px] font-semibold" : "h-6 pl-5 text-[11px]",
        active || within ? "text-ink" : "text-muted",
      )}
    >
      <span
        className={cn(
          "shrink-0 rounded-full transition-all",
          level === 0 ? "size-2" : "size-1.5",
          active ? "bg-signal ring-4 ring-signal/15" : within ? "bg-ink" : "bg-ink/25",
        )}
      />
      <span className="max-w-0 overflow-hidden whitespace-nowrap transition-[max-width] duration-300 group-hover/rail:max-w-[180px]">
        {label} <span className="font-mono text-[10px] text-muted">#{id}</span>
      </span>
    </a>
  );
}
