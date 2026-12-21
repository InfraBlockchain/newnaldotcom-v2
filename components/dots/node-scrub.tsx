"use client";

import { useEffect, useRef, useState } from "react";

// Scroll-scrubbed, one beat per paragraph. Twelve people sit on a ring around
// the company; each one's data is a single dot.
// 1. Today: the dots stream into the company server, which fills up and
//    strains once (a hard bright outline): the company now carries the risk.
// 2. Personal Data Nodes: the dots go home and each person gets a node ring.
//    The company's box stays empty. When it needs to personalize, it asks one
//    node; the node lights (permission), an answer travels in and fades out on
//    arrival (nothing is kept), and the grant leaves a tick on a ledger line.
// 3. Portability: the nodes drift around the ring through three faint cloud
//    arcs while the requests keep working.
// Blue, newnal.com's accent, marks only what Newnal adds: the permission
// handshake and the node it lights. The risk beat stays neutral.

const N = 12;
const ACCENT = "10,132,255";
const PAPER = "245,244,240";
const CYCLE = 1.7; // seconds per permission request
const LEDGER_MAX = 28;

const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const clamp = (x: number) => Math.min(1, Math.max(0, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

export function NodeScrub({ serverLabel, nodeLabel, track }: { serverLabel: string; nodeLabel: string; track: React.RefObject<HTMLElement | null> }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1, raf = 0, smooth = reduce ? 1 : 0, visible = true;
    let grants = 0, lastCycle = -1;
    const t0 = performance.now();

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    };

    const target = () => {
      if (reduce) return 1;
      const vh = window.innerHeight;
      // phones: the canvas sits below the text, so the story plays while the
      // canvas itself crosses the screen; desktop scrubs with the paragraphs
      if (window.innerWidth < 1024) {
        const r = canvas.getBoundingClientRect();
        return clamp((vh * 0.95 - r.top) / (vh * 0.8));
      }
      // desktop: track is the paragraph list, so each third of it is one beat
      const el = track.current;
      if (!el) return 0;
      const r = el.getBoundingClientRect();
      return clamp((vh * 0.75 - r.top) / Math.max(1, r.height - vh * 0.2));
    };

    const frame = (now: number) => {
      const t = reduce ? CYCLE * 0.62 : (now - t0) / 1000;
      smooth += (target() - smooth) * 0.09;
      const p = smooth;
      setPhase((prev) => (Math.abs(prev - p) > 0.01 ? p : prev));

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      // keep a band at the top for the label pill, and one below for the ledger
      const top = 46, bottom = 30;
      const m = Math.min(w, h - top - bottom);
      const cx = w / 2, cy = top + (h - top - bottom) / 2;
      const ringR = m * 0.36;
      const box = m * 0.22;
      const unit = Math.max(1, m / 420); // scales strokes and dots with the canvas

      // beat timings
      const drift = ease(clamp((p - 0.72) / 0.26)); // beat 3
      const live = clamp((p - 0.5) / 0.08); // requests run from here on
      const rot = drift * 0.9 + (reduce ? 0 : drift * t * 0.04);
      const held = (i: number) => {
        const fin = ease(clamp((p - 0.04 - i * 0.012) / 0.2));
        const fout = ease(clamp((p - 0.36 - i * 0.01) / 0.18));
        return { k: fin * (1 - fout), home: fout };
      };
      let inside = 0;
      for (let i = 0; i < N; i++) inside += held(i).k;
      const fill = inside / N;
      const liability = p > 0.2 && p < 0.36 ? Math.sin(((p - 0.2) / 0.16) * Math.PI) : 0;
      const value = clamp((p - 0.86) / 0.12);

      const person = (i: number) => {
        const a = -Math.PI / 2 + (i * Math.PI * 2) / N + rot;
        return { x: cx + Math.cos(a) * ringR, y: cy + Math.sin(a) * ringR };
      };

      // cloud arcs (beat 3): three faint segments the nodes drift through
      if (drift > 0) {
        ctx.lineWidth = 1 * unit;
        ctx.strokeStyle = `rgba(${PAPER},${0.13 * drift})`;
        for (let c = 0; c < 3; c++) {
          const a0 = -Math.PI / 2 + (c * Math.PI * 2) / 3 + 0.3;
          ctx.beginPath();
          ctx.arc(cx, cy, ringR + 22 * unit, a0, a0 + (Math.PI * 2) / 3 - 0.6);
          ctx.stroke();
        }
      }

      // the company: a box that fills with everyone's data, then stays empty
      const bx = cx - box / 2, by = cy - box / 2;
      ctx.lineWidth = 1 * unit;
      ctx.beginPath();
      ctx.roundRect(bx, by, box, box, 12 * unit);
      ctx.fillStyle = `rgba(${PAPER},${0.035 + 0.06 * fill + 0.05 * value})`;
      ctx.fill();
      ctx.strokeStyle = `rgba(${PAPER},${0.3 + 0.25 * value + 0.6 * liability})`;
      ctx.lineWidth = (1 + 1.5 * liability) * unit;
      ctx.stroke();
      ctx.lineWidth = 1 * unit;
      if (value > 0) {
        // personalization value, with no data inside
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, box * 0.9);
        g.addColorStop(0, `rgba(${PAPER},${0.16 * value})`);
        g.addColorStop(1, `rgba(${PAPER},0)`);
        ctx.fillStyle = g;
        ctx.fillRect(bx - box * 0.4, by - box * 0.4, box * 1.8, box * 1.8);
      }

      // permission requests (beat 2 onward)
      const cycle = Math.floor(t / CYCLE);
      const u = (t / CYCLE) % 1;
      const asked = (cycle * 5) % N;
      if (p < 0.45) { grants = 0; lastCycle = -1; }
      if (live > 0.5 && cycle !== lastCycle && u > 0.55) { lastCycle = cycle; grants = Math.min(LEDGER_MAX, grants + 1); }
      let lit = -1, litK = 0;
      if (live > 0) {
        const q = person(asked);
        const ang = Math.atan2(q.y - cy, q.x - cx);
        // leave the box from its edge, stop short of the node ring
        const sx = cx + Math.cos(ang) * box * 0.62, sy = cy + Math.sin(ang) * box * 0.62;
        const ex = q.x - Math.cos(ang) * 14 * unit, ey = q.y - Math.sin(ang) * 14 * unit;
        const reach = ease(clamp(u / 0.32));
        const lineA = (u < 0.85 ? 1 : 1 - (u - 0.85) / 0.15) * 0.7 * live;
        ctx.strokeStyle = `rgba(${ACCENT},${lineA})`;
        ctx.lineWidth = 1 * unit;
        ctx.setLineDash([3 * unit, 4 * unit]);
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(lerp(sx, ex, reach), lerp(sy, ey, reach));
        ctx.stroke();
        ctx.setLineDash([]);
        lit = asked;
        litK = clamp((u - 0.3) / 0.12) * (1 - clamp((u - 0.8) / 0.2)) * live;
        // the answer travels in and is gone on arrival
        if (u > 0.45 && u < 0.92) {
          const k = ease(clamp((u - 0.45) / 0.4));
          const fade = 1 - clamp((u - 0.82) / 0.1);
          ctx.fillStyle = `rgba(${ACCENT},${fade * live})`;
          ctx.beginPath();
          ctx.arc(lerp(ex, sx, k), lerp(ey, sy, k), 2.4 * unit, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // people, their data, their nodes
      for (let i = 0; i < N; i++) {
        const q = person(i);
        const { k, home } = held(i);
        const sx = cx + ((i % 4) - 1.5) * box * 0.2;
        const sy = cy + (Math.floor(i / 4) - 1) * box * 0.24;
        // the person: a quiet hollow mark that never moves away
        ctx.strokeStyle = `rgba(${PAPER},${0.26 + 0.1 * home})`;
        ctx.lineWidth = 1 * unit;
        ctx.beginPath();
        ctx.arc(q.x, q.y, 6 * unit, 0, Math.PI * 2);
        ctx.stroke();
        // the node ring: data kept with the person
        if (home > 0) {
          const on = i === lit ? litK : 0;
          ctx.strokeStyle = on > 0.05 ? `rgba(${ACCENT},${(0.4 + 0.6 * on) * home})` : `rgba(${PAPER},${0.3 * home})`;
          ctx.lineWidth = (1 + on) * unit;
          ctx.beginPath();
          ctx.arc(q.x, q.y, (11 + 2 * on) * unit, 0, Math.PI * 2);
          ctx.stroke();
        }
        // the data dot
        const x = lerp(q.x, sx, k), y = lerp(q.y, sy, k);
        ctx.fillStyle = `rgba(${PAPER},0.92)`;
        ctx.beginPath();
        ctx.arc(x, y, 3 * unit, 0, Math.PI * 2);
        ctx.fill();
      }

      // the ledger: one tick per permission, verifiable by anyone
      const ledgerA = clamp((p - 0.48) / 0.08);
      if (ledgerA > 0) {
        const ly = Math.min(h - 12, cy + ringR + 40 * unit);
        const lw = ringR * 1.4;
        ctx.strokeStyle = `rgba(${PAPER},${0.14 * ledgerA})`;
        ctx.lineWidth = 1 * unit;
        ctx.beginPath();
        ctx.moveTo(cx - lw / 2, ly);
        ctx.lineTo(cx + lw / 2, ly);
        ctx.stroke();
        const shown = reduce ? 9 : grants;
        const gap = lw / LEDGER_MAX;
        ctx.strokeStyle = `rgba(${PAPER},${0.55 * ledgerA})`;
        for (let g = 0; g < shown; g++) {
          const x = cx - lw / 2 + gap * (g + 0.5);
          ctx.beginPath();
          ctx.moveTo(x, ly - 4 * unit);
          ctx.lineTo(x, ly + 4 * unit);
          ctx.stroke();
        }
      }

      if (visible && !reduce) raf = requestAnimationFrame(frame);
    };

    resize();
    const ro = new ResizeObserver(() => { resize(); frame(performance.now()); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(frame);
    });
    io.observe(canvas);
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, [track]);

  return (
    <div className="relative h-full w-full">
      <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full" />
      <span
        className="absolute left-1/2 top-[3%] -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-[0.875rem] font-semibold text-white/85 backdrop-blur-md transition-opacity duration-500"
        style={{ opacity: 1 - clamp((phase - 0.3) * 6) }}
      >
        {serverLabel}
      </span>
      <span
        className="absolute left-1/2 top-[3%] -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-[0.875rem] font-semibold text-white/85 backdrop-blur-md transition-opacity duration-500"
        style={{ opacity: clamp((phase - 0.42) * 6) }}
      >
        {nodeLabel}
      </span>
    </div>
  );
}
