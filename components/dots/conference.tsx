import Image from "next/image";
import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeUp, RevealWords } from "./reveal";
import { landing, type Locale } from "@/content/landing";

export function Conference({ locale }: { locale: Locale }) {
  const t = landing[locale].conference;
  return (
    // Stanford Cardinal Red (#8C1515, identity.stanford.edu primary colors):
    // the band is about a Stanford event. White text on it is 9.4:1. The Block
    // S is Stanford's 3-color version for Cardinal backgrounds, taken unaltered
    // from their institutional logo art sheet; keep >= 1/4 its height clear.
    <section
      id="conference"
      data-tone="#eef0ec"
      data-tone-deep="#e0e4df"
      data-tone-dot="rgb(13 13 16 / 0.15)"
      className="relative scroll-mt-16 bg-[#8c1515] py-[clamp(150px,15vw,230px)] text-white [clip-path:polygon(0_5vw,100%_0,100%_calc(100%-5vw),0_100%)]"
    >
      {/* white dot field on the red plane */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgb(255_255_255/0.16)_1.1px,transparent_1.4px)] bg-[size:18px_18px] [mask-image:linear-gradient(115deg,black_10%,transparent_75%)]" />

      <div className="shell relative grid grid-cols-12 gap-x-6 gap-y-14">
        <div className="col-span-12 lg:col-span-6">
          <Image src="/n/images/stanford-block-s.svg" alt="Stanford University" width={48} height={71} unoptimized className="mb-8 h-[clamp(56px,5vw,72px)] w-auto" />
          <p className="flex items-center gap-2.5 text-[0.9375rem] font-semibold">
            <span className="size-2 rounded-full bg-white" />
            {t.label}
          </p>
          <p aria-hidden className="t-pixel mt-8 text-[clamp(5rem,11vw,10.5rem)] leading-[0.8] text-white">05.18</p>
          <RevealWords text={t.title} className="t-h2 mt-10 max-w-[16ch] text-[clamp(2.25rem,3.6vw,3.75rem)] text-white" />
          <p className="mt-4 text-[1.25rem] font-semibold tracking-[-0.015em]">{t.sub}</p>
          <FadeUp className="mt-8 max-w-[46ch]" delay={0.1}>
            <p className="t-body !text-white">{t.body}</p>
            <div className="mt-8 grid gap-3 text-[0.9375rem] font-medium">
              <p className="flex items-start gap-3"><CalendarDays className="mt-0.5 size-4.5 shrink-0" />{t.when}</p>
              <p className="flex items-start gap-3"><MapPin className="mt-0.5 size-4.5 shrink-0" />{t.where}</p>
            </div>
            {/* Stanford's own pages: the event first, then the hackathon */}
            <div className="mt-9 flex flex-wrap gap-3">
              {t.links.map((l, n) => (
                <Button key={l.href} asChild size="xl" variant={n === 0 ? "paper" : "ghost"} className={n === 0 ? "text-ink" : "text-white ring-1 ring-white/60 hover:bg-white/12 hover:text-white"}>
                  <a href={l.href} target="_blank" rel="noopener">
                    {l.label}
                    <ArrowUpRight className="transition-transform duration-300 group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5" />
                  </a>
                </Button>
              ))}
            </div>
          </FadeUp>
        </div>

        <ol id="conference-sessions" className="relative col-span-12 lg:col-span-5 lg:col-start-8 lg:pt-24">
          <li aria-hidden className="absolute bottom-6 left-[5px] top-[calc(6rem+10px)] w-px bg-[repeating-linear-gradient(180deg,white_0_2px,transparent_2px_8px)] opacity-60 max-lg:top-2.5" />
          {t.sessions.map((s, i) => (
            <FadeUp as="li" key={s.title} delay={i * 0.12} className="relative pb-14 pl-10 last:pb-0">
                <span className="absolute left-0 top-1.5 size-[11px] rounded-full border-2 border-white bg-[#8c1515]" />
                <p className="text-[0.875rem] font-semibold tabular-nums">{s.time}</p>
                <h3 className="mt-2 text-[1.625rem] font-bold leading-tight tracking-[-0.03em]">{s.title}</h3>
                <p className="mt-3 text-[1rem] leading-relaxed">{s.body}</p>
                <div className="mt-6 rounded-[18px] bg-[#fbfaf8] p-5 text-ink shadow-[0_24px_50px_-24px_rgb(90_10_5/0.55)]">
                  <p className="text-[0.8125rem] font-semibold text-muted">{t.speakerLabel}</p>
                  <ul className="mt-3 grid gap-3">
                    {s.speakers.map((p) => (
                      <li key={p.name}><Person {...p} /></li>
                    ))}
                  </ul>
                  {s.moderator && (
                    <div className="mt-4 border-t border-hair pt-4">
                      <p className="text-[0.8125rem] font-semibold text-muted">{t.moderatorLabel}</p>
                      <div className="mt-3"><Person {...s.moderator} /></div>
                    </div>
                  )}
                </div>
            </FadeUp>
          ))}
        </ol>
      </div>
    </section>
  );
}

// a speaker: cut-out portrait on a warm disc, ringed like a node
function Person({ name, role, photo }: { name: string; role: string; photo: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="relative size-14 shrink-0 overflow-hidden rounded-full bg-[radial-gradient(circle_at_50%_35%,#f3eee9,#e2d9d1)] ring-2 ring-[#8c1515]/80 ring-offset-2 ring-offset-[#fbfaf8]">
        <Image src={photo} alt="" fill sizes="56px" className="object-cover object-[50%_0%] scale-[1.12] origin-top" />
      </span>
      <span className="flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-4">
        <span className="text-[1.0625rem] font-bold tracking-[-0.015em] text-ink">{name}</span>
        <span className="text-[0.875rem] text-muted">{role}</span>
      </span>
    </div>
  );
}
