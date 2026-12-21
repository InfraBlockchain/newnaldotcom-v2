"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FadeUp, RevealWords } from "./reveal";
import { Rich } from "./rich";
import { landing, type Locale } from "@/content/landing";

export function Roles({ locale }: { locale: Locale }) {
  const t = landing[locale].roles;
  return (
    <section id="roles" data-tone="#e7ece8" data-tone-deep="#d8e0da" data-tone-dot="rgb(20 40 30 / 0.15)" className="relative scroll-mt-16 py-[clamp(120px,12vw,190px)]">
      <div className="shell grid grid-cols-12 gap-x-6 gap-y-8">
        <RevealWords text={t.title} className="t-h2 col-span-12 max-w-[14ch] lg:col-span-7" />
        <FadeUp className="col-span-12 lg:col-span-4 lg:col-start-9 lg:self-end" delay={0.1}>
          <p className="t-lead text-ink">{t.lede}</p>
        </FadeUp>
      </div>

      <Tabs id="roles-panel" defaultValue="0" className="shell mt-16 flex-col gap-0">
        <TabsList className="relief !bg-white/60 !h-auto w-fit max-w-full !flex-row flex-wrap justify-start gap-1 rounded-[28px] p-1.5">
          {t.approaches.map((a, i) => (
            <TabsTrigger
              key={a.name}
              value={String(i)}
              className="!h-12 flex-none rounded-full !border-0 px-6 text-[0.9375rem] font-semibold !text-ink-2 transition-all duration-300 data-[state=active]:!bg-ink data-[state=active]:!text-white data-[state=active]:shadow-[0_10px_24px_-12px_rgb(13_13_16/0.6)]"
            >
              {a.name}
            </TabsTrigger>
          ))}
        </TabsList>

        {t.approaches.map((a, i) => (
          <TabsContent key={a.name} value={String(i)} className="mt-8 data-[state=active]:animate-in data-[state=active]:fade-in-0 data-[state=active]:slide-in-from-bottom-3 data-[state=active]:duration-500">
            <div className="relative grid min-h-[380px] overflow-hidden rounded-[28px] lg:grid-cols-[1.15fr_1fr]">
              {/* partner plane: their brand, their customers */}
              <div className="relative bg-white/70 p-[clamp(28px,4vw,56px)] shadow-[inset_0_1px_0_rgb(255_255_255/0.95)]">
                <p className="text-[0.9375rem] font-semibold text-muted">{t.partner}</p>
                <ul className="mt-8 space-y-4">
                  {a.partner.map((x) => (
                    <li key={x} className="flex items-start gap-4 text-[clamp(1.5rem,2.3vw,2.25rem)] font-bold leading-[1.1] tracking-[-0.035em] text-ink">
                      <span className="mt-[0.4em] size-2.5 shrink-0 rounded-full bg-ink" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              {/* Newnal plane: the layer underneath */}
              <div className="relative bg-ink p-[clamp(28px,4vw,56px)] text-white lg:pl-[clamp(48px,6vw,88px)]">
                <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle,rgb(255_255_255/0.12)_1px,transparent_1.4px)] [background-size:16px_16px]" />
                <p className="relative text-[0.9375rem] font-semibold text-white/60">{t.newnal}</p>
                <ul className="relative mt-8 space-y-4">
                  {a.newnal.map((x) => (
                    <li key={x} className="flex items-start gap-4 text-[clamp(1.25rem,1.8vw,1.75rem)] font-semibold leading-[1.2] tracking-[-0.025em]">
                      <span className="mt-[0.45em] size-2.5 shrink-0 rounded-full border-2 border-signal" />
                      <span><Rich text={x} /></span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </TabsContent>
        ))}
      </Tabs>

      <div id="roles-note" className="shell mt-16 grid grid-cols-12 gap-6">
        <FadeUp className="col-span-12 lg:col-span-7">
          <p className="t-lead text-ink">{t.p1}</p>
        </FadeUp>
        <FadeUp className="col-span-12 lg:col-span-4 lg:col-start-9" delay={0.1}>
          <p className="t-body flex gap-3"><span className="mt-2.5 size-2 shrink-0 rounded-full bg-signal" /><span><Rich text={t.p2} /></span></p>
        </FadeUp>
      </div>
    </section>
  );
}
