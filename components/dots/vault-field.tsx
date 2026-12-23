"use client";

import { useEffect, useRef } from "react";
import { VAULT_CUE } from "./hero-title";

// The hero field: one person's data on a dot matrix, scrambled and locked.
// A request comes in from the right. An authorised one opens a single lock and
// only that row decrypts, in signal blue; then it scrambles and locks again.
// An unauthorised one reaches the lock and nothing changes. The age request
// never gets the birth date, only "19+".
//
// No words are drawn here, so it needs no translation. The phone number starts
// 010-1 on purpose (docs/content.md). Hovering or tapping
// a row sends it a request.

const INK = "13,13,16";
const BLUE = "10,132,255";
const TAU = Math.PI * 2;
const COLS = 73; // a value
const ROWS = 9;
const GAP = 5; // between the value and its lock
const LOCK = 9;
const WIDE = COLS + GAP + LOCK;
const LOCK_UP = 3; // rows above the value that an open shackle needs

// 5 x 7 dot glyphs, one row per number, the leftmost dot in the highest bit
const G: Record<string, number[]> = {
  "0": [14, 17, 19, 21, 25, 17, 14], "1": [4, 12, 4, 4, 4, 4, 14], "2": [14, 17, 1, 2, 4, 8, 31], "3": [31, 2, 4, 2, 1, 17, 14],
  "4": [2, 6, 10, 18, 31, 2, 2], "5": [31, 16, 30, 1, 1, 17, 14], "6": [6, 8, 16, 30, 17, 17, 14], "7": [31, 1, 2, 4, 8, 8, 8],
  "8": [14, 17, 17, 14, 17, 17, 14], "9": [14, 17, 17, 15, 1, 2, 12], A: [14, 17, 17, 31, 17, 17, 17], B: [30, 17, 17, 30, 17, 17, 30],
  C: [14, 17, 16, 16, 16, 17, 14], D: [28, 18, 17, 17, 17, 18, 28], E: [31, 16, 16, 30, 16, 16, 31], F: [31, 16, 16, 30, 16, 16, 16],
  K: [17, 18, 20, 24, 20, 18, 17], X: [17, 17, 10, 4, 10, 17, 17], Z: [31, 1, 2, 4, 8, 16, 31], "#": [10, 10, 31, 10, 31, 10, 10],
  "%": [24, 25, 2, 4, 8, 19, 3], "&": [12, 18, 20, 8, 21, 18, 13], "?": [14, 17, 1, 2, 4, 0, 4], "+": [0, 4, 4, 31, 4, 4, 0], "-": [0, 0, 0, 31, 0, 0, 0],
};
const CIPHER = "0123456789ABCDEFKXZ#%&?";
const HEART = ["011000110", "111101111", "111111111", "111111111", "011111110", "001111100", "000111000", "000010000"];
const CHECK = ["000000001", "000000011", "000000110", "100001100", "110011000", "011110000", "001100000"];

type Bits = Uint8Array; // COLS x ROWS
const bits = () => new Uint8Array(COLS * ROWS);
const stamp = (to: Bits, x0: number, y0: number, rows: string[]) =>
  rows.forEach((row, y) => [...row].forEach((c, x) => c === "1" && x0 + x < COLS && (to[(y0 + y) * COLS + x0 + x] = 1)));
const glyph = (to: Bits, x0: number, ch: string) => stamp(to, x0, 1, (G[ch] ?? []).map((n) => n.toString(2).padStart(5, "0")));

const phoneBits = () => {
  const to = bits();
  let x = 0;
  for (const ch of "010-1234-5678") {
    if (ch === "-") {
      stamp(to, x, 4, ["111"]);
      x += 4;
    } else {
      glyph(to, x, ch);
      x += 6;
    }
  }
  return to;
};
const birthBits = () => {
  const to = bits();
  [..."1994"].forEach((ch, i) => glyph(to, i * 6, ch));
  stamp(to, 27, 4, ["111"]);
  [..."03"].forEach((ch, i) => glyph(to, 34 + i * 6, ch));
  stamp(to, 49, 4, ["111"]);
  [..."21"].forEach((ch, i) => glyph(to, 56 + i * 6, ch));
  return to;
};
const ageBits = () => {
  const to = bits();
  [..."19+"].forEach((ch, i) => glyph(to, i * 6, ch));
  stamp(to, 22, 1, CHECK);
  return to;
};
// a heart, then a heartbeat that keeps moving
const heartBits = (t: number) => {
  const to = bits();
  stamp(to, 0, 1, HEART);
  const beat = (c: number) => {
    const p = ((c % 21) + 21) % 21;
    if (p >= 3 && p <= 5) return 4;
    if (p === 8) return 6;
    if (p === 9) return 0;
    if (p === 10) return 8;
    if (p >= 13 && p <= 16) return p === 13 || p === 16 ? 4 : 3;
    return 5;
  };
  let was = beat(12 + t);
  for (let x = 12; x < COLS; x++) {
    const y = beat(x + t);
    for (let k = Math.min(y, was + Math.sign(y - was)); k <= Math.max(y, was + Math.sign(y - was)); k++) to[k * COLS + x] = 1;
    was = y;
  }
  return to;
};

type Row = {
  code: string[]; // the scrambled glyphs
  flip: number[]; // when each one changes next
  level: Float32Array; // 0..1 per dot, eased
  lock: Float32Array;
  y: number; // px, top of the value
};
// what a request is for: 0 phone number, 1 age, 2 heartbeat, 3 not authorised
type Ask = { row: number; kind: number; at: number };

const MAX_ROWS = 4;
const REFUSED = 3;
const TURNS = [0, 1, REFUSED, 2];
const WALK = [1, 2, 0, 3]; // which row is asked next
const CYCLE = 4.6;

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const easeOut = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);

const lockOn = (x: number, y: number, up: number) => {
  // body, with a keyhole
  if (y >= 5 && y <= 11) return x >= 0 && x <= 8 && !(x === 4 && (y === 7 || y === 8)) && !((x === 0 || x === 8) && (y === 5 || y === 11));
  // shackle: it lifts by `up` rows and its right leg comes free
  const top = 1 - up;
  if (y === top) return x >= 3 && x <= 5;
  if (y === top + 1) return x === 2 || x === 6;
  if (y > top + 1 && y < 5) return x === 2 || (x === 6 && (up === 0 || y < top + 3));
  return false;
};

export function VaultField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phone = phoneBits();
    const birth = birthBits();
    const age = ageBits();
    const paper = document.createElement("canvas"); // the unlit matrix, drawn once
    let w = 0;
    let h = 0;
    let dpr = 1;
    let P = 7; // px between dots
    let x0 = 0;
    let raf = 0;
    let visible = true;
    let turn = 0;
    const born = performance.now();
    let ask: Ask = { row: 1, kind: 0, at: 1.1 };
    let count = MAX_ROWS;
    let grid: number[] = []; // x, y, presence of every unlit dot
    let hovered = -1;
    let cued: number | null = null; // the value the headline is showing
    let seed = 7;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const rows: Row[] = Array.from({ length: MAX_ROWS }).map(() => ({
      code: Array.from({ length: 12 }, () => CIPHER[Math.floor(rand() * CIPHER.length)]),
      flip: Array.from({ length: 12 }, () => rand() * 2),
      level: new Float32Array(COLS * ROWS),
      lock: new Float32Array(LOCK * (12 + LOCK_UP)),
      y: 0,
    }));

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width) return;
      w = rect.width;
      h = rect.height;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = paper.width = Math.round(w * dpr);
      canvas.height = paper.height = Math.round(h * dpr);
      const hero = canvas.parentElement;
      // laid-out positions, not getBoundingClientRect: these elements slide in on load
      const place = (el: HTMLElement) => {
        let x = 0;
        let y = 0;
        for (let e: HTMLElement | null = el; e && e !== hero; e = e.offsetParent as HTMLElement | null) {
          x += e.offsetLeft;
          y += e.offsetTop;
        }
        return { top: y, bottom: y + el.offsetHeight, right: x + el.offsetWidth };
      };
      const box = (q: string) => {
        const el = hero?.querySelector<HTMLElement>(q);
        return el ? place(el) : undefined;
      };
      const small = w < 768;
      const title = box("h1")?.top ?? h * 0.4;
      const video = box("button") ?? { top: title - 80, bottom: title - 30, right: 0 };
      let top: number;
      let bottom: number;
      if (small) {
        P = (w - 40) / WIDE;
        x0 = 20;
        top = 78;
        bottom = Math.min(video.top, title) - 14;
      } else {
        let edge = 0; // where the headline ends
        hero?.querySelectorAll<HTMLElement>("h1 span").forEach((s) => (edge = Math.max(edge, place(s).right)));
        const right = box("#top-proof")?.right ?? w - 58;
        hero?.querySelectorAll<HTMLElement>("a").forEach((a) => {
          const at = place(a);
          if (w >= 1000 && at.right < w * 0.7) edge = Math.max(edge, at.right - 24);
        });
        const left = Math.min(Math.max(w * 0.55, edge + 48), right - WIDE * 3);
        P = Math.min(10, (right - left) / WIDE);
        x0 = right - WIDE * P;
        top = w < 1000 ? video.bottom + 6 : 112;
        // tablets have no room beside the buttons, so the rows end above them
        bottom = ((w < 1000 && box('a[href="#data"]')?.top) || box("#top-proof")?.top || h * 0.78) - 30;
      }
      // as many rows as fit with room for an open lock, first and last on the edges
      count = Math.max(1, Math.min(MAX_ROWS, Math.floor((bottom - top) / ((small ? 15 : 17.5) * P))));
      const first = top + 4 * P;
      const last = bottom - (ROWS + 1) * P;
      const share = (i: number) => (count > 1 ? i / (count - 1) : 0.5);
      rows.forEach((row, i) => (row.y = first + share(i) * (last - first)));
      if (!small && x0 < video.right + 32 && rows.some((row, i) => i < count && row.y - 3 * P < video.bottom + 12 && row.y + ROWS * P > video.top - 12)) {
        const shift = video.bottom + 16 + 3 * P - first; // start below the video button instead
        if (shift < (last - first) / count) rows.forEach((row, i) => (row.y = first + shift + share(i) * (last - first - shift)));
      }
      if (ask.row >= count) ask.row = 0;

      const c = paper.getContext("2d")!;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.clearRect(0, 0, w, h);
      const from = small ? 0 : x0 - 14 * P;
      grid = [];
      for (let y = rows[0].y - Math.ceil((rows[0].y - (small ? 60 : 84)) / P) * P; y < bottom; y += P) {
        for (let x = x0 - Math.ceil((x0 - from) / P) * P; x < w + P; x += P) {
          const a = (small ? 1 : smooth(from, x0 + 6 * P, x)) * smooth(small ? 56 : 80, small ? 90 : 170, y) * (1 - smooth(bottom - 50, bottom, y));
          if (a < 0.03) continue;
          grid.push(x + P / 2, y + P / 2, a);
          c.fillStyle = `rgba(${INK},${(0.17 * a).toFixed(3)})`;
          c.beginPath();
          c.arc(x + P / 2, y + P / 2, Math.max(0.55, P * 0.11), 0, TAU);
          c.fill();
        }
      }
    };

    const clear = (kind: number, u: number) => (kind === 0 ? phone : kind === 1 ? (u < 2.6 ? birth : age) : heartBits(Math.floor(u * 9)));

    const next = (t: number, row = -1) => {
      turn += 1;
      if (row >= 0 && TURNS[turn % TURNS.length] === REFUSED) turn += 1; // a visitor's own request is always allowed
      ask = { row: row >= 0 ? row : WALK.filter((r) => r < count)[turn % count], kind: TURNS[turn % TURNS.length], at: t };
    };

    const draw = (now: number) => {
      const t = reduce ? 0 : (now - born) / 1000;
      const u = reduce ? 2 : t - ask.at;
      const ok = ask.kind !== REFUSED;
      const ease = reduce ? 1 : 0.3;
      const cue = !reduce && ok && u > 0.85 && u < 3.4 ? ask.kind : null;
      if (cue !== cued) {
        cued = cue;
        window.dispatchEvent(new CustomEvent(VAULT_CUE, { detail: cue }));
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(paper, 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const inks = new Path2D();
      const blues = new Path2D();
      const locks = new Path2D();
      const put = (path: Path2D, x: number, y: number, r: number) => {
        path.moveTo(x + r, y);
        path.arc(x, y, r, 0, TAU);
      };

      const lockX = x0 + WIDE * P + P;
      const lockY = rows[ask.row].y + (ROWS / 2) * P;

      // opening a lock sends one wave through the unlit dots
      const wave = (u - 0.8) / 1.15;
      if (!reduce && ok && wave > 0 && wave < 1) {
        const R = 70 + easeOut(wave) * (x0 > 100 ? 700 : 360);
        const band = [new Path2D(), new Path2D(), new Path2D()];
        for (let i = 0; i < grid.length; i += 3) {
          const d = Math.hypot(grid[i] - (lockX - 5 * P), (grid[i + 1] - lockY) * 1.15);
          const v = (1 - Math.abs(d - R) / 80) * grid[i + 2] * (1 - wave) * smooth(0, 0.22, wave);
          if (v > 0.04) put(band[Math.min(2, Math.floor(v * 3.6))], grid[i], grid[i + 1], P * (0.12 + 0.3 * v));
        }
        band.forEach((path, i) => {
          ctx.fillStyle = `rgba(${BLUE},${0.22 + i * 0.26})`;
          ctx.fill(path);
        });
      }

      rows.slice(0, count).forEach((row, n) => {
        const mine = ask.row === n && u > 0;
        const open = mine && ok && u > 0.75 && u < 4.15;
        // the decrypted part grows from the lock to the left, then shrinks back
        const front = mine && ok ? COLS * (u < 3.4 ? smooth(0.85, 1.75, u) : 1 - smooth(3.4, 4.1, u)) : 0;
        for (let i = 0; i < row.code.length; i++) {
          if (!reduce && t > row.flip[i]) {
            row.code[i] = CIPHER[Math.floor(rand() * CIPHER.length)];
            row.flip[i] = t + 0.25 + rand() * 2.2;
          }
        }
        const shown = front > 0 ? clear(ask.kind, u) : null;
        const code = bits();
        row.code.forEach((ch, i) => glyph(code, 1 + i * 6, ch));
        for (let y = 0; y < ROWS; y++) {
          for (let x = 0; x < COLS; x++) {
            const i = y * COLS + x;
            const into = front - (COLS - 1 - x); // > 0: this column is decrypted
            const edge = front > 0 && front < COLS && into > -1 && into < 7;
            const goal = edge ? (rand() < 0.45 ? 1 : 0) : into > 0 && shown ? shown[i] : code[i];
            row.level[i] += (goal - row.level[i]) * (into > 7 && ask.kind === 2 && !reduce ? 0.6 : ease);
            const v = row.level[i];
            if (v < 0.05) continue;
            const blue = into > 0;
            put(blue ? blues : inks, x0 + (x + 0.5) * P, row.y + (y + 0.5) * P, P * (blue ? 0.14 + 0.35 * v : 0.12 + 0.3 * v));
          }
        }
        const up = open ? 2 : 0;
        const jolt = mine && !ok && u > 0.75 ? Math.sin((u - 0.75) * 46) * Math.exp(-(u - 0.75) * 6) * P * 0.9 : 0;
        for (let y = -LOCK_UP; y < 12; y++) {
          for (let x = 0; x < LOCK; x++) {
            const i = (y + LOCK_UP) * LOCK + x;
            row.lock[i] += ((lockOn(x, y, up) ? 1 : 0) - row.lock[i]) * ease;
            const v = row.lock[i];
            if (v < 0.05) continue;
            put(open ? blues : locks, x0 + (COLS + GAP + x + 0.5) * P + jolt, row.y + (y - 1.5 + 0.5) * P, P * (0.12 + 0.34 * v));
          }
        }
      });
      ctx.fillStyle = `rgba(${INK},0.46)`;
      ctx.fill(inks);
      ctx.fillStyle = `rgba(${INK},0.86)`;
      ctx.fill(locks);
      ctx.fillStyle = `rgb(${BLUE})`;
      ctx.fill(blues);

      // the request on its way in, and the one answer on its way out
      const out = w + 30;
      const color = ok ? BLUE : INK;
      const trail = (at: (k: number) => number, alpha: number) => {
        for (let j = 0; j < 7; j++) {
          ctx.fillStyle = `rgba(${color},${(alpha * (1 - j * 0.14)).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(at(j), lockY, P * 0.75 * (1 - j * 0.1), 0, TAU);
          ctx.fill();
        }
      };
      if (!reduce && u > 0 && u < 0.8) trail((j) => out + (lockX - out) * easeOut((u - j * 0.03) / 0.75), 1);
      if (!reduce && !ok && u >= 0.8 && u < 1.5) trail((j) => lockX + (out - lockX) * 0.7 * easeOut((u - 0.8 - j * 0.03) / 0.7), 1 - smooth(0.8, 1.45, u));
      if (!reduce && ok && u > 2.75 && u < 3.5) trail((j) => lockX + (out - lockX) * clamp01((u - 2.75 - j * 0.03) / 0.65) ** 2, 1);

      if (!reduce && u > (ok ? CYCLE : 2.4)) next(t);
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      draw(now);
    };
    const run = () => {
      cancelAnimationFrame(raf);
      if (reduce) draw(0);
      else if (visible && !document.hidden) raf = requestAnimationFrame(loop);
    };

    const rowAt = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < x0 - 10 || (e.target as Element | null)?.closest?.("a,button")) return -1;
      return rows.slice(0, count).findIndex((r) => y > r.y - 3 * P && y < r.y + (ROWS + 3) * P);
    };
    const send = (row: number) => {
      const t = (performance.now() - born) / 1000;
      if (reduce || row < 0 || (ask.row === row && ask.kind !== REFUSED && t - ask.at < CYCLE - 0.8)) return;
      next(t - 0.35, row);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const row = rowAt(e);
      if (row !== hovered) {
        hovered = row;
        send(row);
      }
    };
    const onDown = (e: PointerEvent) => send(rowAt(e));

    build();
    const ro = new ResizeObserver(() => {
      build();
      if (reduce) draw(0);
    });
    ro.observe(canvas);
    document.fonts?.ready.then(() => {
      build();
      if (reduce) draw(0);
    });
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    });
    io.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("visibilitychange", run);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.removeEventListener("visibilitychange", run);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
