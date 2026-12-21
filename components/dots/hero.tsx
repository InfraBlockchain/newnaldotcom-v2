import Image from "next/image";
import { ArrowDown, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DotField } from "./dot-field";
import { FadeUp, RevealWords } from "./reveal";
import { Rich } from "./rich";
import { landing, partnerLogos, type Locale } from "@/content/landing";

export function Hero({ locale }: { locale: Locale }) {
  const t = landing[locale];
  const s = t.proof.stats;
  return (
    <section id="top" data-tone="#f5f4f0" data-tone-deep="#e9e7e1" data-tone-dot="rgb(13 13 16 / 0.16)" className="relative isolate min-h-[max(100svh,820px)] overflow-hidden">
      <DotField className="absolute inset-0 -z-10 h-full w-full max-md:opacity-45" />
      {/* soft paper wash so the headline column stays calm */}
      <div aria-hidden className="absolute inset-y-0 left-0 -z-10 w-[62%] max-md:w-full max-md:opacity-80 bg-[linear-gradient(90deg,var(--tone)_0%,rgb(245_244_240/0.86)_55%,transparent_100%)]" />

      <div className="shell flex min-h-[max(100svh,820px)] flex-col pt-[clamp(140px,17vh,190px)]">
        <div className="max-w-[920px] md:max-w-[min(920px,64vw)]">
          <RevealWords
            as="h1"
            immediate
            text={t.hero.title}
            className="text-[clamp(2.6rem,6.1vw,6.4rem)] font-[820] max-sm:text-[clamp(2.3rem,10.4vw,3rem)] leading-[0.95] tracking-[-0.052em] text-ink hero-title"
            stagger={0.028}
            duration={0.7}
          />
          <FadeUp delay={0.55} className="mt-9 max-w-[560px]">
            <p className="t-lead text-ink-2"><Rich text={t.hero.lede} /></p>
          </FadeUp>
          <FadeUp delay={0.75} className="mt-10 flex flex-wrap items-center gap-3">
            <Button asChild size="xl">
              <a href="#ways">
                {t.hero.cta}
                <ArrowDown className="transition-transform duration-300 group-hover/button:translate-y-0.5" />
              </a>
            </Button>
            <Button asChild size="xl" variant="glass">
              <a href={t.docs.arch} target="_blank" rel="noopener">
                <FileText />
                {t.data.arch}
              </a>
            </Button>
          </FadeUp>
        </div>

        <FadeUp delay={1} className="mt-auto pb-10 pt-16">
          <div id="top-proof" className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8 border-t border-hair pt-7">
            <dl className="flex flex-wrap gap-x-12 gap-y-5">
              {s.map((stat) => (
                <div key={stat.label} className="min-w-[120px]">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="flex items-baseline gap-1 text-ink">
                    <span className="t-pixel text-[2rem] leading-none">{stat.value.toLocaleString("en-US")}{stat.suffix}</span>
                    {stat.unit && <span className="text-sm font-semibold text-muted">{stat.unit}</span>}
                  </dd>
                  <p className="mt-2 text-[0.8125rem] font-medium text-muted">{stat.label}</p>
                </div>
              ))}
              <div className="min-w-[120px]">
                <span className="t-pixel text-[2rem] leading-none text-ink">90+</span>
                <p className="mt-2 text-[0.8125rem] font-medium text-muted">{locale === "ko" ? "특허" : locale === "zh" ? "专利" : "patents"}</p>
              </div>
            </dl>
            <ul className="flex items-center gap-7 opacity-70 grayscale" aria-label={t.proof.partners}>
              {partnerLogos.slice(0, 5).map((p) => (
                <li key={p.key}>
                  <Image src={`/n/images/partner-${p.key}.png`} alt={p.alt} width={120} height={40} className="h-7 w-auto object-contain mix-blend-multiply" />
                </li>
              ))}
            </ul>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
