// A language switch keeps the reader's place. Before leaving, note the most
// specific block at a reading line 30% down the screen and how far through it
// the line is; the new page scrolls the same block to the same point. A
// fraction of the block, not pixels, because heights differ by language.
// restorePlace is also inlined as a script (see site-document), so it must
// stay self-contained: no imports, no module constants.

export const PLACE_KEY = "newnal:place";

export function rememberPlace() {
  try {
    const line = innerHeight * 0.3;
    const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    let best: { id: string; frac: number; h: number } | null = null;
    for (const el of document.querySelectorAll<HTMLElement>("section[id], section [id]")) {
      // ids written by hand only: React and Radix ids differ between pages
      if (!/^[a-z][a-z0-9-]*$/.test(el.id) || el.id.startsWith("radix")) continue;
      const r = el.getBoundingClientRect();
      if (r.height < 40 || r.top > line || r.bottom <= line) continue;
      if (!best || r.height < best.h) best = { id: el.id, frac: (line - r.top) / r.height, h: r.height };
    }
    sessionStorage.setItem(PLACE_KEY, JSON.stringify({ id: best?.id ?? "", frac: best?.frac ?? 0, bottom: atBottom }));
  } catch {
    /* storage unavailable: the new page opens at the top */
  }
}

export function restorePlace() {
  try {
    const raw = sessionStorage.getItem("newnal:place");
    if (!raw) return;
    const p = JSON.parse(raw) as { id: string; frac: number; bottom: boolean };
    let top = 0;
    if (p.bottom) top = document.documentElement.scrollHeight;
    else {
      const el = p.id && document.getElementById(p.id);
      if (!el) return;
      const r = el.getBoundingClientRect();
      top = scrollY + r.top + p.frac * r.height - innerHeight * 0.3;
    }
    window.scrollTo({ top, behavior: "instant" });
  } catch {
    /* nothing to restore */
  }
}
