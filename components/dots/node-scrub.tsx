"use client";

import { useEffect, useRef, useState } from "react";

// Scroll-scrubbed: every customer's data packed into one company server,
// then separated into Personal Data Nodes. A breach early in the scrub
// lights the whole block; the same breach at the end reaches one node.

const N = 12;
const RED = "226,55,44";

const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const clamp = (x: number) => Math.min(1, Math.max(0, x));

export function NodeScrub({ serverLabel, nodeLabel, track }: { serverLabel: string; nodeLabel: string; track: React.RefObject<HTMLElement | null> }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1, raf = 0, smooth = reduce ? 1 : 0, visible = true;
    const t0 = performance.now();

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(1.5, window.devicePixelRatio || 1);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    };

    const target = () => {
      if (reduce) return 1;
      const el = track.current;
      if (!el) return 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      return clamp((vh * 0.55 - r.top) / Math.max(1, r.height - vh * 0.6));
    };

    const frame = (now: number) => {
      const t = (now - t0) / 1000;
      smooth += (target() - smooth) * 0.09;
      const p = smooth;
      setPhase((prev) => (Math.abs(prev - p) > 0.01 ? p : prev));

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2, cy = h / 2;
      const tight = Math.min(w, h) * 0.028;
      const loose = Math.min(w * 0.82, h * 0.86) / N;
      const morph = ease(clamp((p - 0.3) / 0.42));

      // the server box fades as the block comes apart
      const boxA = 1 - clamp(morph * 2.2);
      if (boxA > 0) {
        const s = tight * N + 34;
        ctx.strokeStyle = `rgba(255,255,255,${0.32 * boxA})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(cx - s / 2, cy - s / 2, s, s, 14);
        ctx.stroke();
        ctx.fillStyle = `rgba(255,255,255,${0.04 * boxA})`;
        ctx.fill();
      }

      const breachAll = p > 0.08 && p < 0.3 ? Math.sin(((p - 0.08) / 0.22) * Math.PI) : 0;
      const breachOne = p > 0.8 ? Math.sin(clamp((p - 0.8) / 0.18) * Math.PI * 0.5 + 0.0001) : 0;
      const one = { i: 8, j: 4 };

      for (let j = 0; j < N; j++) {
        for (let i = 0; i < N; i++) {
          const gx = i - (N - 1) / 2, gy = j - (N - 1) / 2;
          const d = Math.hypot(gx, gy) / (N * 0.72);
          const m = ease(clamp((morph - d * 0.35) / 0.65));
          const x = cx + gx * (tight + (loose - tight) * m);
          const y = cy + gy * (tight + (loose - tight) * m);
          const wobble = reduce ? 0 : Math.sin(t * 1.4 + i * 0.7 + j * 0.9) * 0.35 * m;

          // cell for each node
          if (m > 0.05) {
            const c = loose * 0.78 * m;
            ctx.strokeStyle = `rgba(255,255,255,${0.1 * m})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.roundRect(x - c / 2, y - c / 2, c, c, 6 * m);
            ctx.stroke();
          }

          const isOne = i === one.i && j === one.j;
          let col = "245,244,240";
          let a = 0.85;
          if (breachAll > 0) { col = RED; a = 0.35 + 0.65 * breachAll; }
          if (isOne && breachOne > 0) { col = RED; a = 1; }
          const r = (1.6 + 1.3 * m + wobble) * (isOne && breachOne > 0 ? 1.5 : 1);
          ctx.fillStyle = `rgba(${col},${a})`;
          ctx.beginPath();
          ctx.arc(x, y, Math.max(0.6, r), 0, Math.PI * 2);
          ctx.fill();

          // each node's key ring
          if (m > 0.6) {
            ctx.strokeStyle = `rgba(255,255,255,${0.22 * (m - 0.6) * 2.5})`;
            ctx.beginPath();
            ctx.arc(x, y, r + 4.5, 0, Math.PI * 2);
            ctx.stroke();
          }
          if (isOne && breachOne > 0) {
            const k = (t * 0.9) % 1;
            ctx.strokeStyle = `rgba(${RED},${(1 - k) * 0.8 * breachOne})`;
            ctx.beginPath();
            ctx.arc(x, y, r + 6 + k * 26, 0, Math.PI * 2);
            ctx.stroke();
          }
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
        className="absolute left-1/2 top-[6%] -translate-x-1/2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-[0.875rem] font-semibold text-white/85 backdrop-blur-md transition-opacity duration-500"
        style={{ opacity: 1 - Math.min(1, phase * 2.6) }}
      >
        {serverLabel}
      </span>
      <span
        className="absolute left-1/2 top-[3%] -translate-x-1/2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-[0.875rem] font-semibold text-white/85 backdrop-blur-md transition-opacity duration-500"
        style={{ opacity: Math.max(0, (phase - 0.62) * 3) }}
      >
        {nodeLabel}
      </span>
    </div>
  );
}
