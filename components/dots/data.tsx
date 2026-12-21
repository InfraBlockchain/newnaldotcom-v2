"use client";

import { ArrowUpRight, FileText } from "lucide-react";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { NodeScrub } from "./node-scrub";
import { FadeUp, RevealWords } from "./reveal";
import { Rich } from "./rich";
import { landing, type Locale } from "@/content/landing";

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

      <div ref={track} className="shell grid grid-cols-12 gap-x-6 pt-[clamp(110px,11vw,170px)]">
        <div className="col-span-12 lg:col-span-5">
          <RevealWords text={t.title} className="t-h2 text-[clamp(2.5rem,4.2vw,4.5rem)] text-white" />
          <div className="mt-[clamp(64px,12vh,140px)] space-y-[clamp(80px,22vh,220px)] pb-[18vh]">
            <FadeUp><p className="text-[1.3125rem] leading-[1.55] text-white/72 [&_strong]:text-white"><Rich text={t.p1} strong="font-semibold text-white" /></p></FadeUp>
            <FadeUp><p className="text-[1.3125rem] leading-[1.55] text-white/72"><Rich text={t.p2} strong="font-semibold text-white" /></p></FadeUp>
            <FadeUp><p className="text-[1.3125rem] leading-[1.55] text-white/72"><Rich text={t.p3} strong="font-semibold text-white" /></p></FadeUp>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-7">
          <div className="sticky top-[10vh] h-[80vh] max-lg:relative max-lg:h-[70vw] max-lg:top-0">
            <NodeScrub serverLabel={t.serverLabel} nodeLabel={t.nodeLabel} track={track} />
          </div>
        </div>
      </div>

      <div id="data-value" className="shell border-t border-white/10 pb-[clamp(120px,12vw,180px)] pt-[clamp(80px,8vw,120px)]">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 flex gap-5 lg:col-span-9">
            <span className="mt-[0.45em] size-3.5 shrink-0 rounded-full bg-signal shadow-[0_0_0_6px_rgb(226_55_44/0.18)]" />
            <RevealWords text={t.statement} className="t-h2 text-[clamp(2.25rem,4vw,4.25rem)] text-white" />
          </div>
        </div>
        <FadeUp className="mt-14 flex flex-wrap gap-3 pl-[34px] max-sm:mt-10 max-sm:flex-col max-sm:pl-0">
          <Button asChild size="xl" variant="paper" className="max-sm:w-full max-sm:justify-center max-sm:text-center">
            <a href={docs.tech} target="_blank" rel="noopener">
              {t.doc}
              <ArrowUpRight />
            </a>
          </Button>
          <Button asChild size="xl" variant="ghost" className="text-white ring-1 ring-white/20 hover:bg-white/10 hover:text-white max-sm:w-full max-sm:justify-center max-sm:text-center">
            <a href={docs.arch} target="_blank" rel="noopener">
              <FileText />
              {t.arch}
            </a>
          </Button>
        </FadeUp>
      </div>
    </section>
  );
}
