import { Fragment } from "react";
import { cn } from "@/lib/utils";
import { FadeUp } from "./reveal";
import { KeyMark, RingMark } from "./did-key";
import type { NodeCopy } from "@/content/node";

// Who holds what, left to right: the customer's device, their node, the
// company's Service Agent Node, the company's own systems, and the ledger
// under all of them. Dots travel along each link (globals.css, .flow).
function Link({ label, delay }: { label: string; delay: number }) {
  return (
    <li className="flex items-center justify-center gap-4 py-3 lg:flex-col lg:gap-3 lg:self-center lg:px-1 lg:py-0">
      <span className="text-center text-[0.875rem] font-semibold leading-tight text-signal-ink max-lg:order-2 lg:w-min lg:text-[0.8125rem]">{label}</span>
      <span aria-hidden className="flow relative block h-14 w-2 max-lg:order-1 lg:h-2 lg:w-[clamp(48px,5vw,88px)]">
        <span style={{ animationDelay: `${delay}s` }} />
      </span>
    </li>
  );
}

export function NodeMap({ t }: { t: NodeCopy["map"] }) {
  const parts = [t.parts.device, t.parts.node, t.parts.agent, t.parts.company];
  return (
    <FadeUp>
      <ol className="grid lg:grid-cols-[1fr_auto_1.12fr_auto_1.12fr_auto_1fr] lg:items-stretch">
        {parts.map((p, i) => (
          <Fragment key={p.title}>
            {i > 0 && <Link label={t.links[i - 1]} delay={(i - 1) * 0.5} />}
            <li className={cn("rounded-[22px] p-6 lg:p-[clamp(18px,1.7vw,28px)]", i === 1 ? "bg-ink text-white shadow-[0_30px_60px_-30px_rgb(13_13_16/0.6)]" : "relief text-ink")}>
              <div className="flex h-14 items-center">
                {i === 0 && <KeyMark className="size-14" />}
                {i === 1 && <RingMark className="size-14" />}
                {i === 2 && <RingMark className="size-14 [&>circle]:text-ink/55 [&>circle:first-child]:text-signal" />}
                {i === 3 && (
                  <svg viewBox="0 0 100 100" aria-hidden className="size-14 text-ink/55">
                    {Array.from({ length: 25 }, (_, k) => <circle key={k} cx={14 + (k % 5) * 18} cy={14 + Math.floor(k / 5) * 18} r="4" fill="currentColor" />)}
                  </svg>
                )}
              </div>
              <h3 className="mt-6 text-[1.25rem] font-bold leading-tight tracking-[-0.025em]">{p.title}</h3>
              <ul className={cn("mt-4 grid gap-2.5 text-[0.9375rem] leading-[1.5]", i === 1 ? "text-white/78" : "text-ink-2")}>
                {p.items.map((it) => <li key={it}>{it}</li>)}
              </ul>
            </li>
          </Fragment>
        ))}
      </ol>
      <div className="mt-5 flex flex-wrap items-baseline gap-x-6 gap-y-1 rounded-[22px] border border-dashed border-ink/30 px-6 py-5 lg:px-[clamp(18px,1.7vw,28px)]">
        <p className="text-[1.0625rem] font-bold tracking-[-0.02em] text-ink">{t.ledger.title}</p>
        <p className="text-[0.9375rem] leading-[1.5] text-ink-2">{t.ledger.body}</p>
      </div>
    </FadeUp>
  );
}
