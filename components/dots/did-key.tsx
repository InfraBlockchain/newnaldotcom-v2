import { cn } from "@/lib/utils";
import { FadeUp } from "./reveal";

// Dotted marks: round caps on a zero-length dash draw a ring of dots.
const dotted = { fill: "none", stroke: "currentColor", strokeLinecap: "round" } as const;

/** The node ring: one person's dots inside, their DID on the tag. */
export function RingMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={className}>
      <circle cx="50" cy="50" r="44" {...dotted} strokeWidth="4" strokeDasharray="0 7.68" className="text-signal" />
      {Array.from({ length: 21 }, (_, k) => {
        const a = 2.399963 * k;
        const q = 29 * Math.sqrt((k + 0.5) / 21);
        return <circle key={k} cx={(50 + q * Math.cos(a)).toFixed(2)} cy={(50 + q * Math.sin(a)).toFixed(2)} r="2.2" fill="currentColor" />;
      })}
    </svg>
  );
}

/** A fingerprint in dots: the proof that stays with the person. */
export function KeyMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={className}>
      {[
        "M50 52v8",
        "M41 66V51a9 9 0 0 1 18 0v14",
        "M32 72V50a18 18 0 0 1 36 0v18",
        "M23 74V49a27 27 0 0 1 54 0v20",
        "M14 70V48a36 36 0 0 1 72 0v16",
        "M50 70v14M59 75v8M41 76v8M68 77v4M32 82v2",
      ].map((d) => (
        <path key={d} d={d} {...dotted} strokeWidth="3.6" strokeDasharray="0 5.6" />
      ))}
    </svg>
  );
}

type Did = { title: string; body: string; cols: readonly string[]; rows: readonly (readonly string[])[] };

// The DID and the key side by side: the one place both words are explained.
export function DidKey({ t }: { t: Did }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {t.cols.map((name, c) => {
        const Mark = c === 0 ? RingMark : KeyMark;
        return (
          <FadeUp key={name} delay={c * 0.1} className={cn("rounded-[24px] border p-[clamp(22px,2.4vw,36px)]", c === 0 ? "border-signal/45 bg-signal/[0.08]" : "border-white/12 bg-white/[0.04]")}>
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="t-pixel text-[clamp(2.75rem,4.4vw,4.25rem)] leading-none text-white">{name}</p>
                {c === 0 && <p className="mt-3 font-pixel text-[1.0625rem] font-medium text-white">did:infra:7f3a…</p>}
              </div>
              <Mark className="size-[clamp(72px,7vw,104px)] shrink-0 text-white/90" />
            </div>
            <dl className="mt-8 divide-y divide-white/12 border-t border-white/12">
              {t.rows.map((row) => (
                <div key={row[0]} className="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[9.5rem_1fr]">
                  <dt className="text-[0.875rem] font-medium leading-[1.6] text-white/60">{row[0]}</dt>
                  <dd className="text-[1.0625rem] font-medium leading-[1.5] text-white">{row[c + 1]}</dd>
                </div>
              ))}
            </dl>
          </FadeUp>
        );
      })}
    </div>
  );
}
