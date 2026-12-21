"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FadeUp, RevealWords } from "./reveal";
import { WayKicker, WayRail } from "./way-marker";
import { Rich, plain } from "./rich";
import { cn } from "@/lib/utils";
import { deviceKeys, landing, mockupKeys, serviceKeys, type Locale } from "@/content/landing";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function useDesktopMotion() {
  const reduce = useReducedMotion();
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const set = () => setOk(mq.matches && !reduce);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, [reduce]);
  return ok;
}

/* ---------- intro: big heading plus a kinetic statement line ---------- */

function WaysIntro({ locale }: { locale: Locale }) {
  const t = landing[locale].ways;
  return (
    <div className="relative pt-[clamp(120px,14vw,200px)]">
      <div className="shell grid grid-cols-12 gap-6">
        <RevealWords text={t.title} className="t-h2 col-span-12 max-w-[15ch] lg:col-span-8" />
        <FadeUp className="col-span-12 self-end lg:col-span-4 lg:pb-3" delay={0.2}>
          <p className="t-body max-w-[380px]"><Rich text={t.intro} /></p>
        </FadeUp>
        {/* the section's promise, set as a readable statement (it used to be a
            ghost ticker that slid past half-read and never showed on phones) */}
        <FadeUp className="col-span-12 mt-[clamp(24px,4vw,56px)] flex items-baseline gap-4 max-md:gap-3" delay={0.3}>
          <span aria-hidden className="size-3 shrink-0 translate-y-[-0.12em] rounded-full bg-signal shadow-[0_0_0_5px_rgb(226_55_44/0.16)] max-md:size-2.5" />
          <p className="max-w-[28ch] text-[clamp(1.5rem,3vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.035em] text-ink">{t.sub}</p>
        </FadeUp>
      </div>
    </div>
  );
}

/* ---------- way 1: new AI devices on a pinned, canted horizontal track ---------- */

function DeviceCard({ k, label, index }: { k: string; label: string; index: number }) {
  const video = useRef<HTMLVideoElement>(null);
  const play = () => { const v = video.current; if (v) { v.preload = "auto"; v.play().catch(() => {}); } };
  const stop = () => { const v = video.current; if (v) { v.pause(); } };
  return (
    <figure
      onPointerEnter={play}
      onPointerLeave={stop}
      onFocus={play}
      onBlur={stop}
      tabIndex={0}
      className={cn(
        "group/card relative w-[clamp(300px,31vw,500px)] shrink-0 outline-none",
        index % 2 ? "lg:translate-y-14" : "lg:-translate-y-4",
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-tone-deep shadow-[0_30px_60px_-30px_rgb(60_40_20/0.45)] ring-1 ring-inset ring-white/25 transition-transform duration-500 ease-(--ease-out) group-hover/card:-translate-y-1.5">
        <Image src={`/n/images/device-${k}.jpg`} alt="" fill sizes="(min-width: 1024px) 34vw, 80vw" className="object-cover transition-transform duration-[1.2s] ease-(--ease-out) group-hover/card:scale-[1.04]" />
        <video
          ref={video}
          src={`/n/videos/device-${k}.mp4`}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700 group-hover/card:opacity-100 group-focus/card:opacity-100"
        />
      </div>
      <figcaption className="absolute bottom-4 left-4 flex items-center gap-2.5 rounded-full bg-[rgb(245_244_240/0.88)] py-2 pl-3 pr-4 text-[0.9375rem] font-semibold tracking-[-0.01em] text-ink shadow-[0_8px_24px_-10px_rgb(0_0_0/0.35)] ring-1 ring-white/70 backdrop-blur-xl">
        <span className="size-2 rounded-full bg-signal" />
        {label}
      </figcaption>
    </figure>
  );
}

function NewDevices({ locale }: { locale: Locale }) {
  const t = landing[locale].ways.devices;
  const desktop = useDesktopMotion();
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  useIsoLayoutEffect(() => {
    const measure = () => {
      const el = track.current;
      if (!el) return;
      setDistance(Math.max(0, el.scrollWidth - window.innerWidth + 96));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [desktop]);
  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  const raw = useTransform(scrollYProgress, [0.04, 0.96], [0, -distance]);
  const x = useSpring(raw, { stiffness: 120, damping: 26, mass: 0.4 });

  const copy = (
    <div className="w-[min(380px,80vw)] shrink-0 pr-6">
      <WayKicker index={0} />
      <RevealWords text={t.title} as="h3" className="t-h3 text-[clamp(2rem,2.8vw,2.75rem)]" />
      <p className="t-lead mt-5 text-ink-2"><Rich text={t.lede} /></p>
      <p className="t-small mt-8 max-w-[34ch]">{t.note}</p>
      <p className="mt-3 text-[0.9375rem] font-semibold text-ink">{t.note2}</p>
    </div>
  );
  const cards = deviceKeys.map((k, i) => <DeviceCard key={k} k={k} index={i} label={t.items[k]} />);

  if (!desktop) {
    return (
      <div id="devices" ref={outer} className="scroll-mt-24 py-16">
        <div className="shell">{copy}</div>
        <div className="no-scrollbar mt-10 flex snap-x gap-5 overflow-x-auto px-[clamp(20px,4vw,64px)] pb-8">{cards}</div>
        <p className="shell t-small">{t.more}</p>
      </div>
    );
  }

  return (
    <div id="devices" ref={outer} className="relative scroll-mt-0" style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div ref={track} style={{ x }} className="flex items-center gap-8 pl-[max(64px,calc((100vw-1440px)/2+64px))] will-change-transform">
          {copy}
          <div className="flex origin-left -rotate-[1.5deg] items-center gap-8">{cards}</div>
          <div className="flex w-[300px] shrink-0 items-center gap-4 pl-8">
            <span className="flex gap-1.5">
              {[0, 1, 2].map((i) => <span key={i} className="size-2 rounded-full bg-ink/25" />)}
            </span>
            <p className="t-body font-medium text-ink">{t.more}</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ---------- way 2: existing devices on a stage with a tactile selector ---------- */

function ExistingDevices({ locale }: { locale: Locale }) {
  const t = landing[locale].ways.existing;
  const [value, setValue] = useState<string>(mockupKeys[0]);
  const [touched, setTouched] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (touched || reduce) return;
    const id = setInterval(() => {
      setValue((v) => mockupKeys[(mockupKeys.indexOf(v as (typeof mockupKeys)[number]) + 1) % mockupKeys.length]);
    }, 3600);
    return () => clearInterval(id);
  }, [touched, reduce]);

  return (
    <section id="existing" data-tone="#efe3d3" data-tone-deep="#e3d3be" data-tone-dot="rgb(60 40 20 / 0.16)" className="relative scroll-mt-20 py-[clamp(100px,12vw,180px)]">
      <Tabs
        value={value}
        onValueChange={(v) => { setValue(v); setTouched(true); }}
        orientation="vertical"
        className="shell grid grid-cols-12 gap-x-6 lg:grid-rows-[1fr_auto_auto_auto_1fr]"
      >
        {/* Desktop: the device image on the left, the text centred beside
            it. Phones: title, chips, then the image right under the chips,
            so a tap and the image it changes stay on one screen. */}
        <div className="col-span-12 lg:col-span-5 lg:col-start-8 lg:row-start-2 lg:pl-10">
          <WayKicker index={1} />
          <RevealWords text={t.title} as="h3" className="t-h3 text-[clamp(2rem,2.8vw,2.75rem)]" />
          <p className="t-lead mt-5 text-ink-2"><Rich text={t.lede} /></p>
        </div>
        <TabsList className="col-span-12 mt-10 grid h-auto w-full grid-cols-2 gap-2.5 bg-transparent p-0 max-lg:mt-8 lg:col-span-5 lg:col-start-8 lg:row-start-3 lg:pl-10">
          {mockupKeys.map((k) => (
            <TabsTrigger
              key={k}
              value={k}
              className="relief h-auto justify-start gap-2.5 rounded-2xl px-4 py-3.5 text-[0.9375rem] font-semibold text-ink-2 transition-all duration-300 data-[state=active]:text-ink data-[state=active]:shadow-[inset_3px_3px_8px_rgb(40_36_30/0.14),inset_-3px_-3px_8px_rgb(255_255_255/0.9)]"
            >
              <span className={cn("size-2 rounded-full transition-colors", value === k ? "bg-signal" : "bg-ink/20")} />
              {t.items[k]}
            </TabsTrigger>
          ))}
        </TabsList>
        <div className="relative col-span-12 mt-8 lg:col-span-7 lg:row-span-5 lg:row-start-1 lg:mt-0 lg:self-center">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] bg-ink p-2 shadow-[0_50px_100px_-40px_rgb(13_13_16/0.55),inset_0_1px_0_rgb(255_255_255/0.12)]">
            <div className="relative h-full w-full overflow-hidden rounded-[20px]">
              {mockupKeys.map((k) => (
                <TabsContent key={k} value={k} forceMount className="absolute inset-0 m-0 transition-[opacity,transform] duration-700 ease-(--ease-out) data-[state=inactive]:pointer-events-none data-[state=inactive]:scale-[1.03] data-[state=inactive]:opacity-0">
                  <Image src={`/n/images/mockup-${k}.jpg`} alt={t.items[k]} fill sizes="(min-width: 1024px) 56vw, 92vw" className="object-cover" />
                </TabsContent>
              ))}
            </div>
          </div>
          <div aria-hidden className="absolute -bottom-6 left-10 right-10 h-10 rounded-[50%] bg-ink/20 blur-2xl" />
        </div>

        <p className="t-body col-span-12 mt-8 lg:col-span-5 lg:col-start-8 lg:row-start-4 lg:pl-10"><Rich text={t.note} /></p>
      </Tabs>
    </section>
  );
}

/* ---------- way 3: existing services as a slanted, expanding fan ---------- */

function Services({ locale }: { locale: Locale }) {
  const t = landing[locale].ways.services;
  const [active, setActive] = useState(0);
  return (
    <section id="services" data-tone="#f2e1d8" data-tone-deep="#e6cdc1" data-tone-dot="rgb(70 35 25 / 0.16)" className="relative scroll-mt-20 pb-[clamp(110px,12vw,180px)]">
      <div className="shell grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-6">
          <WayKicker index={2} />
          <RevealWords text={t.title} as="h3" className="t-h3 text-[clamp(2rem,2.8vw,2.75rem)]" />
        </div>
        <p className="t-lead col-span-12 text-ink-2 lg:col-span-6"><Rich text={t.lede} /></p>
      </div>
      <div className="shell mt-14">
        {/* desktop: a fan of cards leaning at one angle (skew, so every corner
            stays round; the contents are straightened back). Phones: plain
            stacked cards. */}
        <div className="flex h-[clamp(420px,40vw,580px)] gap-2.5 lg:px-4 max-lg:h-auto max-lg:flex-col" role="list">
          {serviceKeys.map((k, i) => {
            const on = i === active;
            const item = t.items[k];
            return (
              <div
                key={k}
                role="listitem"
                onPointerEnter={() => setActive(i)}
                className={cn(
                  "relative min-w-0 overflow-hidden rounded-[22px] transition-[flex-grow] duration-[900ms] ease-(--ease-out) lg:-skew-x-3 max-lg:h-[340px] max-lg:shrink-0 max-lg:grow-0 max-lg:basis-auto",
                  on ? "grow-[5.2]" : "grow",
                  "basis-0",
                )}
              >
                <button type="button" aria-pressed={on} onClick={() => setActive(i)} onFocus={() => setActive(i)} className="absolute inset-0 z-10 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-signal">
                  <span className="sr-only">{item.title}</span>
                </button>
                {/* straightened back and widened so the skew leaves no gaps */}
                <div className="absolute inset-0 lg:-inset-x-8 lg:skew-x-3">
                  <Image src={`/n/images/service-${k}.jpg`} alt="" fill sizes="(min-width: 1024px) 60vw, 92vw" className={cn("object-cover transition-[transform,filter] duration-[1.1s] ease-(--ease-out)", on ? "scale-100" : "scale-110 saturate-[0.6] max-lg:scale-100 max-lg:saturate-100")} />
                  <div className={cn("absolute inset-0 transition-opacity duration-700", on ? "bg-gradient-to-t from-ink/55 via-ink/0 to-ink/0" : "bg-ink/45", "max-lg:bg-none max-lg:bg-transparent")} />
                </div>
                <span
                  aria-hidden
                  className={cn(
                    "absolute bottom-8 left-1/2 origin-center -translate-x-1/2 whitespace-nowrap text-[1.125rem] font-bold tracking-[-0.02em] text-white transition-opacity duration-500 [writing-mode:vertical-rl] rotate-180 lg:skew-y-3 max-lg:hidden",
                    on ? "opacity-0" : "opacity-100 delay-300",
                  )}
                >
                  {item.title}
                </span>
                <div
                  className={cn(
                    "absolute bottom-6 left-8 right-8 max-w-[440px] rounded-[18px] lg:skew-x-3 bg-[rgb(245_244_240/0.9)] p-6 shadow-[0_20px_40px_-20px_rgb(0_0_0/0.45)] ring-1 ring-white/70 backdrop-blur-xl max-lg:rounded-[14px] max-lg:bg-[rgb(245_244_240/0.58)] max-lg:shadow-[0_20px_40px_-20px_rgb(0_0_0/0.45),inset_0_1px_0_rgb(255_255_255/0.7)] max-lg:ring-white/60 max-lg:backdrop-blur-2xl max-lg:backdrop-saturate-150 transition-[opacity,transform] duration-700 ease-(--ease-out) max-lg:bottom-4 max-lg:left-6 max-lg:right-4 max-lg:p-3.5",
                    on ? "translate-y-0 opacity-100 delay-200" : "pointer-events-none translate-y-6 opacity-0 max-lg:translate-y-0 max-lg:opacity-100",
                  )}
                >
                  <p className="text-[1.375rem] font-bold tracking-[-0.025em] text-ink max-lg:text-[0.9375rem] max-lg:tracking-[-0.015em]">{item.title}</p>
                  <p className="mt-2 text-[0.9875rem] leading-relaxed text-ink-2 max-lg:mt-0.5 max-lg:text-[0.75rem] max-lg:leading-snug max-lg:text-ink">{item.body}</p>
                </div>
              </div>
            );
          })}
        </div>
        <p className="t-small mt-6">{t.more}</p>
      </div>
    </section>
  );
}

export function Ways({ locale }: { locale: Locale }) {
  return (
    <>
      <section id="ways" data-tone="#f1ebe2" data-tone-deep="#e6ddd0" data-tone-dot="rgb(60 40 20 / 0.16)" className="relative scroll-mt-16">
        <WaysIntro locale={locale} />
        <NewDevices locale={locale} />
      </section>
      <ExistingDevices locale={locale} />
      <Services locale={locale} />
      <WayRail
        label={landing[locale].nav.ways}
        titles={[landing[locale].ways.devices.title, landing[locale].ways.existing.title, landing[locale].ways.services.title].map(plain)}
      />
    </>
  );
}
