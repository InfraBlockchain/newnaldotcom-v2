"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

// The three ways to build with aios share one marker: three dots, the
// current one filled red. It sits above each way's heading, and a pinned copy
// follows the reader through all three (left edge on desktop, a strip under
// the header on phones), so three different layouts read as one group.

export const WAY_IDS = ["devices", "existing", "services"] as const;

export function WayDots({ index, className }: { index: number; className?: string }) {
  return (
    <span aria-hidden className={cn("flex items-center gap-1.5", className)}>
      {WAY_IDS.map((id, i) => (
        <span
          key={id}
          className={cn(
            "size-2 rounded-full transition-all duration-500 ease-(--ease-out)",
            i === index ? "bg-signal shadow-[0_0_0_4px_rgb(10_132_255/0.16)]" : "ring-[1.5px] ring-ink/25 ring-inset",
          )}
        />
      ))}
    </span>
  );
}

/** Above each way's heading. */
export function WayKicker({ index }: { index: number }) {
  return <span data-way-kicker={index} className="block"><WayDots index={index} className="mb-6" /></span>;
}

/** Pinned while any of the three ways is on screen; tap a dot to jump. */
export function WayRail({ titles, label }: { titles: readonly string[]; label: string }) {
  const [active, setActive] = useState(-1);
  // phones: the strip waits until the way's own heading (same dots) has
  // scrolled up under the header, so it never repeats or covers it
  const [headingInView, setHeadingInView] = useState(false);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const line = innerHeight * 0.5;
      const els = WAY_IDS.map((id) => document.getElementById(id));
      if (els.some((e) => !e)) return;
      const first = els[0]!.getBoundingClientRect();
      const last = els[2]!.getBoundingClientRect();
      if (first.top > line || last.bottom < line) return setActive(-1);
      let i = 0;
      els.forEach((e, n) => { if (e!.getBoundingClientRect().top <= line) i = n; });
      setActive(i);
      const kicker = document.querySelector(`[data-way-kicker="${i}"]`);
      setHeadingInView(!!kicker && kicker.getBoundingClientRect().bottom > 96);
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(measure); };
    schedule();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", schedule); removeEventListener("resize", schedule); };
  }, []);

  const shown = active >= 0;
  const phoneHidden = !shown || headingInView;
  return (
    <nav
      aria-label={label}
      className={cn(
        "fixed z-40 transition-[opacity,translate] duration-500 ease-(--ease-out)",
        // phones: a strip under the header, as wide as the page margins allow;
        // desktop: a column on the left edge
        "max-lg:inset-x-4 max-lg:top-[84px] max-lg:flex max-lg:justify-center lg:left-[clamp(10px,1.4vw,24px)] lg:top-1/2 lg:-translate-y-1/2",
        phoneHidden ? "max-lg:pointer-events-none max-lg:-translate-y-2 max-lg:opacity-0" : "max-lg:opacity-100",
        shown ? "lg:opacity-100" : "lg:pointer-events-none lg:opacity-0",
      )}
    >
      <ol className="liquid-glass flex max-w-full items-center gap-3 rounded-full py-2.5 pl-3.5 pr-5 lg:flex-col lg:gap-2.5 lg:px-2 lg:py-3">
        {WAY_IDS.map((id, i) => (
          <li key={id} className={cn("min-w-0", i !== active && "max-lg:hidden", "lg:block")}>
            <a
              href={`#${id}`}
              title={titles[i]}
              aria-current={i === active ? "true" : undefined}
              className="group/way flex items-center gap-2.5 lg:block lg:p-1"
            >
              <span className="flex items-center gap-1.5 lg:hidden"><WayDots index={active} /></span>
              <span
                className={cn(
                  "hidden size-2 rounded-full transition-all duration-500 ease-(--ease-out) lg:block",
                  i === active ? "h-6 bg-signal" : "ring-[1.5px] ring-ink/30 ring-inset group-hover/way:bg-ink/30",
                )}
              />
              <span className="min-w-0 text-balance text-[0.8125rem] font-semibold leading-tight tracking-[-0.01em] text-ink lg:sr-only">{titles[i]}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
