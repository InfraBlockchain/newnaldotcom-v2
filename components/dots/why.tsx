import { ArrowUpRight } from "lucide-react";
import { FadeUp, RevealWords } from "./reveal";
import { landing, type Locale } from "@/content/landing";

// Why companies ask about customer data now: the law and the leak figures,
// each traceable to a linked source.
export function Why({ locale }: { locale: Locale }) {
  const t = landing[locale].why;
  return (
    <section id="why" data-tone="#f5f4f0" data-tone-deep="#e9e7e1" data-tone-dot="rgb(13 13 16 / 0.16)" className="relative scroll-mt-16 pb-[calc(clamp(72px,7vw,110px)+7vw)] pt-[clamp(90px,9vw,140px)]">
      <div className="shell">
        <div className="grid grid-cols-12 items-end gap-x-6 gap-y-5">
          <RevealWords text={t.title} className="t-h2 col-span-12 text-[clamp(2.125rem,3.6vw,3.75rem)] lg:col-span-7" />
          <FadeUp className="col-span-12 lg:col-span-4 lg:col-start-9" delay={0.1}>
            <p className="t-lead text-ink-2">{t.lede}</p>
          </FadeUp>
        </div>
        <ul id="why-figures" className="mt-[clamp(44px,5vw,76px)] grid gap-x-6 gap-y-10 md:grid-cols-3">
          {t.items.map((it, i) => (
            <FadeUp as="li" key={it.figure} delay={i * 0.08} className="border-t border-ink/15 pt-6">
              <p className="t-pixel text-[clamp(3rem,5.6vw,5.5rem)] leading-[0.9] text-ink">{it.figure}</p>
              <p className="t-body mt-5 max-w-[38ch]">{it.text}</p>
            </FadeUp>
          ))}
        </ul>
        <p className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 text-[0.875rem] text-muted">
          <span className="font-semibold">{t.sources}</span>
          {t.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener" className="hit inline-flex items-center gap-1 underline decoration-ink/25 underline-offset-4 hover:text-ink hover:decoration-ink">
              {l.label}
              <ArrowUpRight className="size-3.5" />
            </a>
          ))}
        </p>
      </div>
    </section>
  );
}
