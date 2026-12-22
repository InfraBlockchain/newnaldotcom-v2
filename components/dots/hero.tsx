import type { CSSProperties } from "react";
import { statEms } from "@/lib/stat-ems";
import Image from "next/image";
import { ArrowDown, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DotField } from "./dot-field";
import { FadeUp, RevealWords } from "./reveal";
import { TypeLede } from "./type-lede";
import { WatchVideo } from "./watch-video";
import { landing, partnerLogos, type Locale } from "@/content/landing";

export function Hero({ locale }: { locale: Locale }) {
  const t = landing[locale];
  const s = t.proof.stats;
  return (
    <section id="top" data-tone="#f5f4f0" data-tone-deep="#e9e7e1" data-tone-dot="rgb(13 13 16 / 0.16)" className="relative isolate min-h-[max(100svh,820px)] overflow-hidden">
      <DotField className="absolute inset-0 -z-10 h-full w-full max-md:opacity-80" />
      {/* soft paper wash so the headline column stays calm */}
      <div aria-hidden className="absolute inset-y-0 left-0 -z-10 w-[62%] max-md:w-full max-md:opacity-50 bg-[linear-gradient(90deg,var(--tone)_0%,rgb(245_244_240/0.86)_55%,transparent_100%)]" />

      <div className="shell flex min-h-[max(100svh,820px)] flex-col pt-[clamp(140px,17vh,190px)] md:pt-[clamp(190px,25vh,270px)]">
        {/* the keynote film, centred above the headline */}
        <FadeUp delay={0.2} className="mb-[clamp(28px,6vh,64px)] flex justify-center max-md:mt-auto max-md:mb-7">
          <WatchVideo label={t.hero.video} title={t.hero.videoTitle} />
        </FadeUp>
        {/* on phones the block sits low, under open dot field */}
        <div className="max-w-[1000px] md:max-w-[min(1000px,72vw)]">
          <RevealWords
            as="h1"
            immediate
            text={t.hero.title}
            className="text-[clamp(1.95rem,3.45vw,3.75rem)] font-[560] max-sm:text-[clamp(1.4rem,6.45vw,1.8rem)] max-sm:leading-[1.08] leading-[1.02] tracking-[-0.042em] text-ink hero-title"
            stagger={0.028}
            duration={0.7}
          />
          <div className="mt-8 max-w-[700px] max-sm:mt-5">
            <TypeLede text={t.hero.lede} className="t-lead text-ink-2 md:text-[clamp(1.125rem,1.35vw,1.375rem)] max-sm:text-[1rem] max-sm:leading-[1.5]" />
          </div>
          <FadeUp delay={0.75} className="mt-10 flex flex-wrap items-center gap-3 max-sm:mt-6 max-sm:flex-nowrap max-sm:gap-2">
            <Button asChild size="xl" className="max-sm:min-h-11 max-sm:shrink-0 max-sm:gap-2 max-sm:px-4 max-sm:text-[0.875rem]">
              <a href="#ways">
                {t.hero.cta}
                <ArrowDown className="transition-transform duration-300 group-hover/button:translate-y-0.5" />
              </a>
            </Button>
            <Button asChild size="xl" variant="glass" className="max-sm:min-h-11 max-sm:min-w-0 max-sm:shrink max-sm:gap-2 max-sm:px-3.5 max-sm:py-1.5 max-sm:text-[0.75rem] max-sm:leading-tight">
              <a href={t.docs.arch} target="_blank" rel="noopener">
                <FileText />
                {t.data.arch}
              </a>
            </Button>
          </FadeUp>
        </div>

        <FadeUp delay={1} className="mt-auto pb-10 pt-16 max-md:mt-0 max-md:pb-6 max-md:pt-10">
          {/* the stats sit still in one row (on phones the four key ones, each
              figure sized to fit its column); the partner logos loop below */}
          <div id="top-proof" className="border-t border-hair pt-7 max-md:pt-5">
            <dl className="flex flex-wrap gap-x-12 gap-y-5 max-md:grid max-md:grid-cols-4 max-md:gap-x-3 max-[359px]:grid-cols-2! max-[359px]:gap-y-4">
              {s.map((stat) => (
                <div key={stat.label} className="min-w-[120px] max-md:@container max-md:min-w-0">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="flex items-baseline gap-1 text-ink max-md:flex-wrap max-md:gap-x-0.5">
                    <span className="t-pixel whitespace-nowrap text-[2rem] leading-none max-md:text-[min(1.25rem,calc(100cqi/var(--ems)))]" style={{ "--ems": statEms(stat.value, stat.suffix) } as CSSProperties}>{stat.value.toLocaleString("en-US")}{stat.suffix}</span>
                    {stat.unit && <span className="whitespace-nowrap text-sm font-semibold text-muted max-md:text-[0.6875rem] max-md:leading-tight">{stat.unit}</span>}
                  </dd>
                  <p className="mt-2 whitespace-nowrap text-[0.8125rem] font-medium text-muted max-md:mt-0.5 max-md:whitespace-normal max-md:text-[0.6875rem] max-md:leading-tight">{stat.label}</p>
                </div>
              ))}
              {/* phones show the patents in the Proof section instead */}
              <div className="min-w-[120px] max-md:hidden">
                <span className="t-pixel text-[2rem] leading-none text-ink max-md:text-[1.375rem]">90+</span>
                <p className="mt-2 whitespace-nowrap text-[0.8125rem] font-medium text-muted max-md:mt-1 max-md:text-[0.6875rem]">{locale === "ko" ? "특허" : locale === "zh" ? "专利" : "patents"}</p>
              </div>
            </dl>
            <div className="mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_48px,black_calc(100%-48px),transparent)] motion-reduce:overflow-x-auto motion-reduce:no-scrollbar max-md:-mx-(--shell-pad) max-md:mt-6 max-md:[mask-image:linear-gradient(90deg,transparent,black_24px,black_calc(100%-24px),transparent)]">
              <ul className="marquee flex w-max items-center gap-14 pr-14 opacity-70 grayscale max-md:gap-7 max-md:pr-7" aria-label={t.proof.partners}>
                {/* four copies, so the loop never runs short on a wide screen;
                    only the first is announced, and reduced motion shows only it */}
                {[0, 1, 2, 3].flatMap((copy) =>
                  partnerLogos.map((p) => (
                    <li key={`${copy}-${p.key}`} aria-hidden={copy > 0 || undefined} className={copy > 0 ? "motion-reduce:hidden" : undefined}>
                      <Image src={`/n/images/partner-${p.key}.png`} alt={copy > 0 ? "" : p.alt} width={120} height={40} className="h-7 w-auto object-contain mix-blend-multiply max-md:h-6" />
                    </li>
                  )),
                )}
              </ul>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
