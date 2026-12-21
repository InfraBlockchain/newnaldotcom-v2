"use client";

import dynamic from "next/dynamic";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { InView } from "./in-view";
import { FadeUp, RevealWords } from "./reveal";
import { Rich } from "./rich";
import { cn } from "@/lib/utils";
import { landing, type Locale } from "@/content/landing";

// The WebGL dot shader is loaded only when the orb nears the viewport.
const DotOrbit = dynamic(() => import("@paper-design/shaders-react").then((m) => m.DotOrbit), { ssr: false });

// Small dot glyphs, one per component, drawn in CSS so they animate cheaply.
function Glyph({ kind }: { kind: number }) {
  const cell = "size-[7px] rounded-full";
  if (kind === 0)
    return (
      <div className="grid grid-cols-4 gap-[5px]">
        {Array.from({ length: 16 }, (_, i) => (
          <span key={i} className={cn(cell, i === 5 ? "bg-signal" : "bg-ink/25", "animate-[gather_3.2s_ease-in-out_infinite]")} style={{ animationDelay: `${(i % 4) * 90 + Math.floor(i / 4) * 60}ms` }} />
        ))}
      </div>
    );
  if (kind === 1)
    return (
      <div className="relative grid size-[43px] place-items-center">
        <span className="absolute inset-0 rounded-full border-[1.5px] border-signal/60 animate-[ripple_2.6s_ease-out_infinite]" />
        <span className="absolute inset-[9px] rounded-full border-[1.5px] border-signal" />
        <span className="size-2.5 rounded-full bg-signal" />
      </div>
    );
  if (kind === 2)
    return (
      <div className="grid grid-cols-4 gap-[5px]">
        {Array.from({ length: 16 }, (_, i) => (
          <span key={i} className={cn(cell, "bg-ink/20 animate-[blink_2.4s_steps(1)_infinite]")} style={{ animationDelay: `${(i * 7) % 16 * 150}ms` }} />
        ))}
      </div>
    );
  return (
    <div className="flex items-center gap-[5px]">
      {Array.from({ length: 6 }, (_, i) => (
        <span key={i} className="flex items-center gap-[5px]">
          <span className={cn(cell, "bg-ink/70 animate-[chain_2.8s_ease-in-out_infinite]")} style={{ animationDelay: `${i * 180}ms` }} />
          {i < 5 && <span className="h-px w-1.5 bg-ink/25" />}
        </span>
      ))}
    </div>
  );
}

export function OS({ locale }: { locale: Locale }) {
  const t = landing[locale].os;
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-14, 10]);
  const lift = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const counter = useTransform(rotate, (r) => -r);

  return (
    <section id="aios" data-tone="#e8ecf1" data-tone-deep="#d8dee7" data-tone-dot="rgb(13 13 16 / 0.15)" className="relative scroll-mt-20 overflow-x-clip py-[clamp(120px,13vw,200px)]">
      <div ref={ref} className="shell grid grid-cols-12 items-center gap-x-6 gap-y-16">
        {/* the ring: aios set in dots over an orbiting dot shader */}
        <motion.div style={reduce ? undefined : { rotate, y: lift }} className="relative col-span-12 mx-auto aspect-square w-[min(520px,86vw)] lg:col-span-5">
          <div className="absolute inset-0 overflow-hidden rounded-full bg-[#e3e8ef] shadow-[inset_0_2px_0_rgb(255_255_255/0.9),inset_0_-30px_60px_rgb(13_13_16/0.06),0_60px_120px_-50px_rgb(13_13_16/0.35)]">
            <InView className="absolute inset-0" fallback={<div className="dot-bg absolute inset-0 opacity-60" />}>
              <DotOrbit
                className="absolute inset-0"
                colorBack="#e3e8ef"
                colors={["#0d0d10", "#5d5d66", "#b8bcc4", "#e2372c"]}
                stepsPerColor={2}
                size={0.42}
                sizeRange={0.5}
                spreading={0.55}
                speed={0.55}
                scale={0.42}
                maxPixelCount={1400 * 1400}
                minPixelRatio={1}
              />
            </InView>
          </div>
          <div className="absolute inset-[-14px] rounded-full border-[1.5px] border-signal/70" />
          <div className="absolute inset-[-36px] rounded-full border border-ink/10" />
          <motion.div style={reduce ? undefined : { rotate: counter }} className="absolute inset-0 grid place-items-center">
            <span className="glass-strong rounded-[32px] px-9 py-5">
              <span className="aios block text-[clamp(4.5rem,9vw,8.5rem)] leading-[0.85] text-ink">aios</span>
            </span>
          </motion.div>
        </motion.div>

        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <p className="text-[0.9375rem] font-semibold text-muted">{t.label}</p>
          <RevealWords text={t.lead} className="t-h2 mt-5 text-[clamp(2.25rem,3.9vw,4.25rem)]" />
          <FadeUp className="mt-10 space-y-5" delay={0.15}>
            <p className="t-body text-[1.1875rem]"><Rich text={t.p1} /></p>
            <p className="t-body text-[1.1875rem]"><Rich text={t.p2} /></p>
          </FadeUp>
          <FadeUp className="mt-10 flex items-start gap-4 border-t border-hair pt-8" delay={0.25}>
            <span className="mt-2 size-2.5 shrink-0 rounded-full bg-signal" />
            <p className="t-lead font-semibold text-ink"><Rich text={t.runs} /></p>
          </FadeUp>
        </div>
      </div>

      <div id="aios-components" className="shell mt-[clamp(100px,10vw,160px)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <RevealWords text={t.componentsTitle} as="h3" className="t-h3 text-[clamp(2rem,2.8vw,2.75rem)]" />
          <Button asChild variant="glass" size="xl">
            <a href={landing[locale].docs.intro} target="_blank" rel="noopener">
              {t.doc}
              <ArrowUpRight />
            </a>
          </Button>
        </div>
        <ol className="relative mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {/* the data path running through all four parts */}
          <li aria-hidden className="absolute left-0 right-0 top-[86px] hidden h-px bg-[repeating-linear-gradient(90deg,var(--ink)_0_2px,transparent_2px_10px)] opacity-25 lg:block" />
          {t.components.map((c, i) => (
            <FadeUp as="li" key={c.title} delay={i * 0.08} className={cn(i % 2 === 1 && "lg:translate-y-10")}>
              <div className="relief group/comp relative flex min-h-[300px] flex-col rounded-[22px] p-7 transition-transform duration-500 ease-(--ease-out) hover:-translate-y-1.5">
                <div className="flex h-[60px] items-center">
                  <Glyph kind={i} />
                </div>
                <h4 className="mt-auto pt-10 text-[1.375rem] font-bold tracking-[-0.025em] text-ink">{c.title}</h4>
                <p className="mt-3 text-[0.96875rem] leading-relaxed text-ink-2">{c.body}</p>
              </div>
            </FadeUp>
          ))}
        </ol>
      </div>
    </section>
  );
}
