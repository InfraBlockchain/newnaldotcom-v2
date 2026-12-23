/** Width of a stat's figure in em, so CSS can size it to fit its column:
    Latin digits ~0.62em, CJK characters ~1.1em. */
export function statEms(value: number, suffix: string) {
  const text = value.toLocaleString("en-US", { maximumFractionDigits: 1 }) + suffix;
  let ems = 0;
  for (const ch of text) ems += /[\u3400-\u9fff\uac00-\ud7a3]/.test(ch) ? 1.1 : 0.62;
  return ems.toFixed(2);
}
