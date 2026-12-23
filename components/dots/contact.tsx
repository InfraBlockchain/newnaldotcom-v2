import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DotWordmark } from "./dot-wordmark";
import { LocaleLink } from "./locale-link";
import { FadeUp, RevealWords } from "./reveal";
import { Rich } from "./rich";
import { cn } from "@/lib/utils";
import { htmlLang, landing, localeLabel, localePath, locales, type Locale } from "@/content/landing";

export function Contact({ locale, page = "", title }: { locale: Locale; page?: string; title?: string }) {
  const t = landing[locale];
  const c = t.contact;
  return (
    <section id="contact" data-tone="#0d0d10" data-tone-deep="#18181d" data-tone-dot="rgb(255 255 255 / 0.14)" className="relative scroll-mt-16 bg-[#0d0d10] text-[#f5f4f0]">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-[6vw] h-[6vw] bg-[#0d0d10] [clip-path:polygon(0_0,100%_100%,0_100%)]" />

      <div className="shell grid grid-cols-12 gap-x-6 gap-y-16 pt-[clamp(110px,11vw,170px)]">
        <div className="col-span-12 lg:col-span-8">
          <RevealWords text={title ?? c.title} className="t-h2 text-[clamp(2.5rem,4.6vw,5rem)] text-white" />
          <FadeUp className="mt-12 flex flex-wrap items-center gap-4" delay={0.15}>
            <Button asChild size="xl" variant="signal" className="h-16 px-8 text-[1.125rem]">
              <a href={`mailto:${c.email}`}>
                <Mail />
                {c.email}
              </a>
            </Button>
            <span className="text-[0.9375rem] font-medium text-white/55">{c.label}</span>
          </FadeUp>
        </div>

        <FadeUp className="col-span-12 lg:col-span-4 lg:self-end" delay={0.2}>
          <div className="rounded-[24px] border border-white/12 bg-white/[0.05] p-7 shadow-[inset_0_1px_0_rgb(255_255_255/0.08)] backdrop-blur-xl">
            <p className="flex items-center gap-2 text-[0.875rem] font-semibold text-white/55"><MapPin className="size-4" />{c.officeLabel}</p>
            <address className="mt-4 not-italic">
              {c.address.map((line, i) => (
                <span key={line} className={cn("block", i === 0 ? "text-[1.375rem] font-bold tracking-[-0.02em] text-white" : "mt-1 text-[1.0625rem] text-white/80")}>{line}</span>
              ))}
              {locale !== "ko" && <span lang="ko" className="mt-3 block text-[0.9375rem] text-white/55">{c.addressKo}</span>}
            </address>
            <a href={c.mapUrl} target="_blank" rel="noopener" className="hit group/m mt-6 inline-flex items-center gap-1.5 border-b border-white/25 pb-1 text-[0.9375rem] font-semibold text-white hover:border-white">
              {c.map}
              <ArrowUpRight className="size-4 transition-transform group-hover/m:-translate-y-0.5 group-hover/m:translate-x-0.5" />
            </a>
          </div>
        </FadeUp>
      </div>

      <div id="contact-links" className="shell mt-[clamp(80px,8vw,120px)] grid grid-cols-12 gap-6 border-t border-white/10 pt-10">
        <p className="col-span-12 text-[0.9375rem] leading-relaxed text-white/60 max-md:text-[0.875rem] lg:col-span-5"><Rich text={t.footer.about} strong="font-semibold text-white" /></p>
        <div className="col-span-12 sm:col-span-6 sm:col-start-7 lg:col-span-3 lg:col-start-10">
          <p className="text-[0.8125rem] font-semibold text-white/45">{t.nav.language}</p>
          {/* a three-way switch on one line, the same on every size (and in the phone menu) */}
          <ul className="mt-3 grid max-w-[340px] grid-cols-3 gap-1 rounded-full bg-white/[0.04] p-1 ring-1 ring-white/10">
            {locales.map((l) => (
              <li key={l}>
                <LocaleLink href={`${localePath[l]}${page}`} hrefLang={l} aria-current={l === locale ? "true" : undefined} className={cn("flex min-h-11 items-center justify-center whitespace-nowrap rounded-full px-2 text-[0.875rem] font-medium transition-colors", l === locale ? "bg-white text-ink" : "text-white/60 hover:bg-white/[0.06] hover:text-white")}>
                  <span lang={htmlLang[l]}>{localeLabel[l]}</span>
                </LocaleLink>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div id="footer" className="shell pb-8 pt-[clamp(60px,6vw,100px)] max-md:pt-12">
        <DotWordmark className="h-[clamp(110px,24vw,380px)] w-full" />
        <div className="mt-6 flex items-center justify-between text-[0.8125rem] text-white/45">
          <span>{t.footer.copyright}</span>
          <a href="#top" className="hit font-medium hover:text-white">↑ Newnal</a>
        </div>
      </div>
    </section>
  );
}
