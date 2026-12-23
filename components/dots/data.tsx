"use client";

import { ArrowRight, FileText } from "lucide-react";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Answers } from "./answers";
import { DidKey } from "./did-key";
import { NodeScrub } from "./node-scrub";
import { FadeUp, RevealWords } from "./reveal";
import { Rich } from "./rich";
import { Swap } from "./swap";
import { landing, type Locale } from "@/content/landing";
import { nodePath } from "@/content/node";

export function Data({ locale }: { locale: Locale }) {
  const t = landing[locale].data;
  const docs = landing[locale].docs;
  const track = useRef<HTMLDivElement>(null);
  return (
    <section
      id="data"
      data-tone="#f4f3ef"
      data-tone-deep="#e8e6e0"
      data-tone-dot="rgb(13 13 16 / 0.16)"
      className="dark-section relative scroll-mt-16 bg-[#0e0e11] text-[#f5f4f0]"
    >
      {/* angled entry: the dark plane cuts in on a slant */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-[7vw] h-[7vw] bg-[#0e0e11] [clip-path:polygon(0_100%,100%_0,100%_100%)]" />

      <div className="shell grid grid-cols-12 gap-x-6 pt-[clamp(110px,11vw,170px)]">
        <div className="col-span-12 lg:col-span-5">
          <RevealWords text={t.title} className="t-h2 text-[clamp(2.5rem,4.2vw,4.5rem)] text-white" />
          {/* the three paragraphs drive the animation: one beat each */}
          <div ref={track} className="mt-[clamp(64px,12vh,140px)] space-y-[clamp(64px,14vh,140px)] pb-[30vh] max-lg:mt-10 max-lg:space-y-6 max-lg:pb-0">
            <FadeUp><p className="text-[1.3125rem] leading-[1.55] text-white/72 [&_strong]:text-white"><Rich text={t.p1} strong="font-semibold text-white" /></p></FadeUp>
            <FadeUp><p className="text-[1.3125rem] leading-[1.55] text-white/72"><Rich text={t.p2} strong="font-semibold text-white" /></p></FadeUp>
            <FadeUp><p className="text-[1.3125rem] leading-[1.55] text-white/72"><Rich text={t.p3} strong="font-semibold text-white" /></p></FadeUp>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-7">
          <div className="sticky top-[12vh] h-[70vh] max-lg:relative max-lg:mt-12 max-lg:h-[min(108vw,560px)] max-lg:top-0">
            <NodeScrub serverLabel={t.serverLabel} nodeLabel={t.nodeLabel} track={track} />
          </div>
        </div>
      </div>

      {/* the placeholder: what the database holds, and what a break-in gets */}
      <div id="data-swap" className="shell scroll-mt-24 border-t border-white/10 pb-[clamp(96px,10vw,160px)] pt-[clamp(80px,8vw,120px)]">
        <div className="mb-[clamp(36px,4vw,60px)] grid grid-cols-12 items-end gap-x-6 gap-y-5">
          <RevealWords text={t.swap.title} commaBreak={locale !== "en"} className="t-h2 col-span-12 text-[clamp(2rem,3.4vw,3.5rem)] text-white lg:col-span-7" />
          <FadeUp className="col-span-12 lg:col-span-4 lg:col-start-9" delay={0.1}><p className="text-[1.0625rem] leading-[1.6] text-white/72">{t.swap.body}</p></FadeUp>
        </div>
        <Swap t={t.swap} />
      </div>

      {/* the DID and the key, side by side: the page's one explanation of both */}
      <div id="data-did" className="shell scroll-mt-24 border-t border-white/10 pt-[clamp(80px,8vw,120px)]">
        <div className="mb-[clamp(36px,4vw,60px)] grid grid-cols-12 items-end gap-x-6 gap-y-5">
          <RevealWords text={t.did.title} className="t-h2 col-span-12 text-[clamp(2rem,3.4vw,3.5rem)] text-white lg:col-span-7" />
          <FadeUp className="col-span-12 lg:col-span-4 lg:col-start-9" delay={0.1}><p className="text-[1.0625rem] leading-[1.6] text-white/72">{t.did.body}</p></FadeUp>
        </div>
        <DidKey t={t.did} />
      </div>

      <div id="data-answers" className="shell scroll-mt-24 pt-[clamp(96px,10vw,160px)]">
        <div className="mb-[clamp(36px,4vw,60px)] grid grid-cols-12 items-end gap-x-6 gap-y-5">
          <RevealWords text={t.answers.title} className="t-h2 col-span-12 text-[clamp(2rem,3.4vw,3.5rem)] text-white lg:col-span-7" />
          <FadeUp className="col-span-12 lg:col-span-4 lg:col-start-9" delay={0.1}><p className="text-[1.0625rem] leading-[1.6] text-white/72">{t.answers.body}</p></FadeUp>
        </div>
        <Answers t={t.answers} />
      </div>

      <div id="data-value" className="shell mt-[clamp(80px,8vw,120px)] border-t border-white/10 pb-[clamp(120px,12vw,180px)] pt-[clamp(80px,8vw,120px)]">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-9">
            <RevealWords text={t.statement} className="t-h2 text-[clamp(2.25rem,4vw,4.25rem)] text-white" />
          </div>
        </div>
        <FadeUp className="mt-14 flex flex-wrap gap-3 max-sm:mt-10 max-sm:flex-col">
          <Button asChild size="xl" variant="paper" className="max-sm:w-full max-sm:justify-center max-sm:text-center">
            <a href={nodePath[locale]}>
              {t.page}
              <ArrowRight />
            </a>
          </Button>
          <Button asChild size="xl" variant="ghost" className="text-white ring-1 ring-white/20 hover:bg-white/10 hover:text-white max-sm:w-full max-sm:justify-center max-sm:text-center">
            <a href={docs.tech} target="_blank" rel="noopener">
              <FileText />
              {t.docShort}
            </a>
          </Button>
        </FadeUp>
      </div>
    </section>
  );
}
