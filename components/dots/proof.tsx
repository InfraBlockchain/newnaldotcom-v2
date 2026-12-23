import { statEms } from "@/lib/stat-ems";
import Image from "next/image";
import type { CSSProperties } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CountUp } from "./count-up";
import { FadeUp, RevealWords } from "./reveal";
import { cn } from "@/lib/utils";
import { landing, partnerLogos, type Locale } from "@/content/landing";

export function Proof({ locale }: { locale: Locale }) {
  const t = landing[locale].proof;
  return (
    <section id="proof" data-tone="#f4f3ef" data-tone-deep="#e8e6e0" data-tone-dot="rgb(13 13 16 / 0.16)" className="relative scroll-mt-16 py-[clamp(130px,13vw,200px)]">
      <div className="shell grid grid-cols-12 gap-x-6 gap-y-12">
        <RevealWords text={t.title} className="t-h2 col-span-12 max-w-[13ch] lg:col-span-7" />
        <FadeUp className="col-span-12 lg:col-span-4 lg:col-start-9 lg:pt-3" delay={0.15}>
          <div className="flex items-center gap-3">
            <Image src="/n/images/coov-logo.png" alt="COOV" width={184} height={44} className="h-8 w-auto" />
            <span className="text-[0.875rem] font-medium text-muted">{t.coovNote}</span>
          </div>
          <p className="mt-6 text-[1.375rem] font-bold leading-tight tracking-[-0.025em] text-ink">{t.coovTitle}</p>
          <p className="t-body mt-4">{t.coovBody}</p>
          <p className="t-body mt-4 border-l-2 border-signal pl-4 font-medium text-ink">{t.coovNode}</p>
        </FadeUp>
      </div>

      {/* the numbers, stepped down the page like a staircase */}
      <div id="proof-stats" className="relative mt-[clamp(80px,8vw,130px)]">
        <div aria-hidden className="dot-bg absolute inset-x-0 -inset-y-16 [mask-image:linear-gradient(180deg,transparent,black_30%,black_70%,transparent)]" />
        <dl className="shell relative grid grid-cols-2 gap-x-6 gap-y-14 lg:grid-cols-4">
          {t.stats.map((s, i) => (
            <div key={s.label} className={cn("@container flex flex-col border-t border-ink/15 pt-6", ["lg:mt-0", "lg:mt-7", "lg:mt-14", "lg:mt-21"][i])}>
              <dt className="order-2 mt-4 text-[0.9375rem] font-semibold text-ink-2">{s.label}</dt>
              <dd className="flex flex-wrap items-baseline gap-x-1.5 text-ink">
                {/* never split the number from its suffix (4,300만+); shrink it
                    to the column instead. 만/万/억/亿 are about twice as wide
                    as a pixel digit, so they count double. */}
                <span
                  className="t-pixel whitespace-nowrap text-[min(clamp(2.75rem,6.6vw,6.5rem),calc(100cqi/var(--ems)))] leading-[0.9]"
                  style={{ "--ems": statEms(s.value, s.suffix) } as CSSProperties}
                >
                  <CountUp value={s.value} />
                  {s.suffix}
                </span>
                {s.unit && <span className="whitespace-nowrap text-[1.125rem] font-semibold text-muted">{s.unit}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div id="proof-partners" className="shell mt-[clamp(90px,9vw,140px)]">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-6 border-y border-hair py-8">
          <p className="mr-6 text-[0.9375rem] font-semibold text-ink max-md:w-full">{t.partners}</p>
          <ul className="flex flex-1 flex-wrap items-center justify-between gap-x-10 gap-y-6 max-md:grid max-md:grid-cols-3 max-md:gap-x-6 max-md:gap-y-7">
            {partnerLogos.map((p) => (
              <li key={p.key} className="opacity-70 grayscale transition-[opacity,filter] duration-300 hover:opacity-100 hover:grayscale-0">
                <Image src={`/n/images/partner-${p.key}.png`} alt={p.alt} width={200} height={80} className="h-10 w-auto object-contain mix-blend-multiply max-md:h-8" />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div id="proof-patents" className="shell mt-[clamp(90px,9vw,140px)] grid grid-cols-12 gap-x-6 gap-y-10">
        <div className="col-span-12 lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <p className="t-pixel text-[clamp(6rem,12vw,11rem)] leading-[0.82] text-ink">90+</p>
            <p className="mt-6 max-w-[22ch] text-[1.375rem] font-bold leading-tight tracking-[-0.025em] text-ink">{t.patentsTitle}</p>
          </div>
        </div>
        {/* all closed; each opens on click. forceMount keeps the closed panels
            in the server HTML (hidden), so crawlers still read every patent */}
        <Accordion type="multiple" className="col-span-12 lg:col-span-8">
          {t.groups.map((g, gi) => (
            <AccordionItem key={g.title} value={`g${gi}`} className="border-hair">
              <AccordionTrigger className="group items-center gap-6 max-[360px]:gap-3 rounded-none py-7 hover:no-underline **:data-[slot=accordion-trigger-icon]:size-5 **:data-[slot=accordion-trigger-icon]:text-ink">
                <span className="flex flex-1 items-start gap-5 max-[360px]:gap-3">
                  <span className="mt-1.5 flex w-9 shrink-0 flex-wrap gap-1" aria-hidden>
                    {g.items.map((_, i) => <span key={i} className="size-1.5 rounded-full bg-ink/25 transition-colors group-hover:bg-signal" />)}
                  </span>
                  <span>
                    <span className="block text-[1.375rem] max-[360px]:text-[1.25rem] font-bold leading-tight tracking-[-0.025em] text-ink">{g.title}</span>
                    <span className="mt-1.5 block text-[0.9375rem] font-normal leading-snug text-muted">{g.body}</span>
                  </span>
                </span>
              </AccordionTrigger>
              <AccordionContent forceMount className="h-auto pb-8">
                <ul className="ml-[42px] grid gap-3 md:grid-cols-2">
                  {g.items.map((p) => (
                    <li key={p.title} className="relief rounded-2xl p-5">
                      <p className="text-[1.0625rem] font-bold leading-snug tracking-[-0.015em] text-ink">{p.title}</p>
                      <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-2">{p.body}</p>
                      <p className="mt-4 text-[0.78rem] font-medium tabular-nums tracking-[0.01em] text-muted">{p.ids}</p>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

// Width of a stat in em: pixel digits and signs are about 0.62em, CJK about 1.1em.
