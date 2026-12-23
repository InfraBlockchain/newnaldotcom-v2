import { ArrowDown, ArrowLeft, FileText } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Contact } from "./contact";
import { Header } from "./header";
import { KeepPlace } from "./locale-link";
import { NodeMap } from "./node-map";
import { RingMark } from "./did-key";
import { FadeUp, RevealWords } from "./reveal";
import { Review } from "./review";
import { ToneController } from "./tone-controller";
import { landing, localePath, type Locale } from "@/content/landing";
import { NODE_SLUG, node } from "@/content/node";
import { nodeGraph, toJsonLd } from "@/lib/structured-data";

const LIGHT = { "data-tone": "#f5f4f0", "data-tone-deep": "#e9e7e1", "data-tone-dot": "rgb(13 13 16 / 0.16)" };
const WARM = { "data-tone": "#f1ebe2", "data-tone-deep": "#e6ddd0", "data-tone-dot": "rgb(60 40 20 / 0.16)" };
const PAD = "relative scroll-mt-16 py-[clamp(84px,9vw,150px)]";
const H2 = "t-h2 text-[clamp(2.125rem,3.6vw,3.75rem)]";

/** The Personal Data Node, explained for the people who approve it. */
export function NodePage({ locale }: { locale: Locale }) {
  const t = node[locale];
  const home = landing[locale];
  return (
    <TooltipProvider delayDuration={150}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(nodeGraph(locale)) }} />
      <ToneController />
      <KeepPlace locale={locale} />
      <Review />
      <a href="#map" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <Header locale={locale} page={NODE_SLUG} />
      <main>
        <section id="top" {...LIGHT} className="relative overflow-hidden pb-[clamp(64px,7vw,110px)] pt-[clamp(132px,19vh,210px)]">
          <div className="shell grid grid-cols-12 items-center gap-x-6 gap-y-12">
            <div className="col-span-12 lg:col-span-8">
              <p className="text-[1.0625rem] font-semibold text-signal-ink">{home.data.nodeLabel}</p>
              <RevealWords as="h1" immediate stagger={0.028} duration={0.7} text={t.hero.title} className="mt-5 max-w-[20ch] text-[clamp(2.125rem,4.3vw,4.5rem)] font-[600] leading-[1.04] tracking-[-0.042em] text-ink [:lang(ko)_&]:max-w-[17em] [:lang(ko)_&]:leading-[1.16] [:lang(ko)_&]:tracking-[-0.03em] [:lang(zh)_&]:max-w-[17em] [:lang(zh)_&]:leading-[1.16] [:lang(zh)_&]:tracking-[-0.02em]" />
              <p className="t-lead mt-7 max-w-[44rem] text-ink-2">{t.hero.lede}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button asChild size="xl"><a href="#map">{t.hero.cta}<ArrowDown /></a></Button>
                <Button asChild size="xl" variant="glass"><a href={home.docs.tech} target="_blank" rel="noopener"><FileText />{home.data.docShort}</a></Button>
              </div>
            </div>
            <figure className="col-span-12 flex flex-col items-center lg:col-span-4">
              <RingMark className="w-[clamp(180px,24vw,360px)] text-ink [&>circle:first-child]:origin-center motion-safe:[&>circle:first-child]:animate-[spin_90s_linear_infinite]" />
              <figcaption className="mt-5 font-pixel text-[clamp(1.0625rem,1.4vw,1.375rem)] text-ink">did:infra:7f3a…</figcaption>
            </figure>
          </div>
        </section>

        <section id="map" {...LIGHT} className={`${PAD} pt-[clamp(40px,4vw,64px)]`}>
          <div className="shell">
            <RevealWords text={t.map.title} className={H2} />
            <div className="mt-[clamp(36px,4vw,60px)]"><NodeMap t={t.map} /></div>
          </div>
        </section>

        <section id="steps" {...WARM} className={PAD}>
          <div className="shell">
            <RevealWords text={t.steps.title} className={H2} />
            <ol className="mt-[clamp(40px,4.4vw,68px)] grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-5">
              {t.steps.items.map((s, i) => (
                <FadeUp as="li" key={s.title} delay={i * 0.06} className="border-t border-ink/20 pt-5">
                  <p className="t-pixel text-[2.25rem] leading-none text-ink">{i + 1}</p>
                  <h3 className="mt-5 text-[1.25rem] font-bold tracking-[-0.025em] text-ink">{s.title}</h3>
                  <p className="mt-2.5 text-[1rem] leading-[1.6] text-ink-2">{s.body}</p>
                </FadeUp>
              ))}
            </ol>
            <p className="t-lead mt-[clamp(40px,4vw,60px)] max-w-[52rem] font-semibold text-ink">{t.steps.withdraw}</p>
          </div>
        </section>

        <section id="keys" {...LIGHT} className={PAD}>
          <div className="shell grid grid-cols-12 gap-x-6 gap-y-10">
            <div className="col-span-12 lg:col-span-4">
              <RevealWords text={t.keys.title} className={H2} />
              <p className="t-body mt-6 max-w-[42ch]">{t.keys.body}</p>
            </div>
            <ul className="col-span-12 lg:col-span-7 lg:col-start-6">
              {t.keys.rows.map((k) => (
                <li key={k.name} className="grid gap-x-8 gap-y-3 border-t border-ink/15 py-7 last:border-b md:grid-cols-[11rem_1fr]">
                  <h3 className="text-[1.375rem] font-bold tracking-[-0.025em] text-ink">{k.name}</h3>
                  <dl className="grid gap-3 text-[1.0625rem] leading-[1.55]">
                    <div><dt className="text-[0.8125rem] font-medium text-muted">{t.keys.where}</dt><dd className="font-semibold text-ink">{k.place}</dd></div>
                    <div><dt className="text-[0.8125rem] font-medium text-muted">{t.keys.job}</dt><dd className="text-ink-2">{k.job}</dd></div>
                  </dl>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="attacks" {...LIGHT} className={`dark-section ${PAD} bg-[#0e0e11] text-[#f5f4f0]`}>
          <div className="shell">
            <div className="grid grid-cols-12 items-end gap-x-6 gap-y-5">
              <RevealWords text={t.attacks.title} className={`${H2} col-span-12 text-white lg:col-span-7`} />
              <p className="col-span-12 text-[1.125rem] leading-[1.6] text-white/72 lg:col-span-4 lg:col-start-9">{t.attacks.body}</p>
            </div>
            <table className="mt-[clamp(40px,4vw,64px)] w-full border-collapse text-left max-md:block">
              <thead className="max-md:sr-only">
                <tr className="text-[0.9375rem]">
                  <td className="w-[26%] pb-4" />
                  <th scope="col" className="w-[34%] pb-4 pr-8 font-semibold text-white/60">{t.attacks.cols[1]}</th>
                  <th scope="col" className="w-[40%] pb-4 font-semibold text-[#6cb6ff]">{t.attacks.cols[2]}</th>
                </tr>
              </thead>
              <tbody className="max-md:block max-md:space-y-3">
                {t.attacks.rows.map(([what, server, withNode]) => (
                  <tr key={what} className="border-t border-white/14 text-[1.0625rem] leading-[1.55] max-md:block max-md:rounded-[18px] max-md:border max-md:bg-white/[0.04] max-md:p-5">
                    <th scope="row" className="py-6 pr-8 align-top font-bold text-white max-md:block max-md:p-0">{what}</th>
                    <td className="py-6 pr-8 align-top text-white/72 max-md:block max-md:p-0">
                      <span className="mb-1 mt-4 block text-[0.8125rem] font-medium text-white/55 md:hidden">{t.attacks.cols[1]}</span>{server}
                    </td>
                    <td className="py-6 align-top font-medium text-white max-md:block max-md:p-0">
                      <span className="mb-1 mt-4 block text-[0.8125rem] font-medium text-[#6cb6ff] md:hidden">{t.attacks.cols[2]}</span>{withNode}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div id="attacks-remain" className="mt-[clamp(48px,5vw,80px)] grid grid-cols-12 gap-x-6 gap-y-6 rounded-[24px] border border-white/14 p-[clamp(22px,2.6vw,40px)]">
              <h3 className="col-span-12 text-[1.5rem] font-bold tracking-[-0.025em] text-white lg:col-span-3">{t.attacks.remainTitle}</h3>
              <ul className="col-span-12 grid gap-x-10 gap-y-5 text-[1rem] leading-[1.6] text-white/78 md:grid-cols-2 lg:col-span-9">
                {t.attacks.remains.map((r) => (
                  <li key={r} className="flex gap-3"><span aria-hidden className="mt-[0.55em] size-2 shrink-0 rounded-full ring-[1.5px] ring-inset ring-white/60" />{r}</li>
                ))}
              </ul>
            </div>
            <p className="mt-6 text-[0.875rem] text-white/55">{t.attacks.source}</p>
          </div>
        </section>

        <section id="adopt" {...WARM} className={PAD}>
          <div className="shell">
            <RevealWords text={t.adopt.title} className={H2} />
            <ol className="mt-[clamp(40px,4.4vw,68px)] grid gap-4 lg:grid-cols-3">
              {t.adopt.items.map((s, i) => (
                <FadeUp as="li" key={s.title} delay={i * 0.08} className="relief rounded-[22px] p-[clamp(22px,2.2vw,34px)]">
                  <p className="t-pixel text-[2.25rem] leading-none text-ink">{i + 1}</p>
                  <h3 className="mt-8 text-[1.375rem] font-bold leading-tight tracking-[-0.025em] text-ink">{s.title}</h3>
                  <p className="mt-3 text-[1.0625rem] leading-[1.6] text-ink-2">{s.body}</p>
                </FadeUp>
              ))}
            </ol>
            <div className="mt-10 grid grid-cols-12 gap-x-6 gap-y-6">
              <div className="col-span-12 flex flex-wrap items-center gap-x-6 gap-y-3 lg:col-span-6">
                <p className="text-[1.0625rem] font-semibold text-ink">{t.adopt.sameTitle}</p>
                {t.adopt.same.map((s) => (
                  <span key={s} className="flex items-center gap-2.5 text-[1.0625rem] text-ink-2"><span aria-hidden className="size-2 rounded-full bg-signal" />{s}</span>
                ))}
              </div>
              <p className="t-body col-span-12 lg:col-span-6">{t.adopt.choice}</p>
            </div>
          </div>
        </section>

        <section id="faq" {...LIGHT} className={`${PAD} pb-[calc(clamp(84px,9vw,150px)+6vw)]`}>
          <div className="shell grid grid-cols-12 gap-x-6 gap-y-10">
            <RevealWords text={t.faq.title} className={`${H2} col-span-12 max-w-[14ch] lg:col-span-5 [:lang(ko)_&]:max-w-none [:lang(zh)_&]:max-w-none`} />
            {/* closed panels stay in the server HTML, as in the patents list */}
            <Accordion type="multiple" className="col-span-12 lg:col-span-7">
              {t.faq.items.map((f, i) => (
                <AccordionItem key={f.q} value={`q${i}`} className="border-hair">
                  <AccordionTrigger className="items-center gap-6 rounded-none py-6 text-[1.1875rem] font-bold leading-snug tracking-[-0.02em] text-ink hover:no-underline **:data-[slot=accordion-trigger-icon]:size-5 **:data-[slot=accordion-trigger-icon]:text-ink">{f.q}</AccordionTrigger>
                  <AccordionContent forceMount className="h-auto pb-7"><p className="t-body max-w-[62ch]">{f.a}</p></AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <p className="col-span-12 lg:col-span-7 lg:col-start-6">
              <a href={localePath[locale]} className="hit inline-flex items-center gap-2 text-[1rem] font-semibold text-signal-ink hover:underline underline-offset-4"><ArrowLeft className="size-4" />{t.end.home}</a>
            </p>
          </div>
        </section>
      </main>
      <footer>
        <Contact locale={locale} page={NODE_SLUG} title={t.end.title} />
      </footer>
    </TooltipProvider>
  );
}
