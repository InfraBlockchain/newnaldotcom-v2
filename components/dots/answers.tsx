type Row = { key: string; ask: string; get: string; stay: string };
type Copy = { asks: string; gets: string; stays: string; rows: readonly Row[]; note: string };

// What a service asks, what the node sends, what never leaves. A table on
// wide screens; on phones each row becomes a card with its own labels.
export function Answers({ t }: { t: Copy }) {
  const cell = "align-top py-5 pr-6 max-md:block max-md:py-0 max-md:pr-0";
  const lab = "mb-1 mt-4 block text-[0.8125rem] font-medium text-white/55 md:hidden";
  return (
    <div>
      <table className="w-full border-collapse text-left max-md:block">
        <thead className="max-md:sr-only">
          <tr className="text-[0.875rem] font-semibold text-white/60">
            <td className="w-[17%] pb-4" />
            <th scope="col" className="w-[33%] pb-4 pr-6 font-semibold">{t.asks}</th>
            <th scope="col" className="w-[25%] pb-4 pr-6 font-semibold text-[#6cb6ff]">{t.gets}</th>
            <th scope="col" className="w-[25%] pb-4 font-semibold">{t.stays}</th>
          </tr>
        </thead>
        <tbody className="max-md:block max-md:space-y-3">
          {t.rows.map((r) => (
            <tr key={r.key} className="border-t border-white/12 text-[1.0625rem] leading-[1.5] max-md:block max-md:rounded-[18px] max-md:border max-md:bg-white/[0.04] max-md:p-5">
              <th scope="row" className={`${cell} font-semibold text-white`}>{r.key}</th>
              <td className={`${cell} text-white/72`}><span className={lab}>{t.asks}</span>{r.ask}</td>
              <td className={`${cell} font-semibold text-white`}>
                <span className={lab}>{t.gets}</span>
                <span className="flex items-baseline gap-2.5"><span aria-hidden className="size-2 shrink-0 -translate-y-px rounded-full bg-signal" />{r.get}</span>
              </td>
              <td className={`${cell} text-white/72 md:pr-0`}>
                <span className={lab}>{t.stays}</span>
                <span className="flex items-baseline gap-2.5"><span aria-hidden className="size-2 shrink-0 -translate-y-px rounded-full ring-[1.5px] ring-inset ring-white/55" />{r.stay}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-6 text-[0.875rem] text-white/55">{t.note}</p>
    </div>
  );
}
