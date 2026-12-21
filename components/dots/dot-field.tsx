"use client";

import { useEffect, useRef } from "react";

// The hero field: every dot is one person's Personal Data Node.
// A slow wave moves through the field, the pointer lenses it, and a few
// nodes glow signal blue. The nearest blue node draws a dotted line to the
// pointer, the way a service calls only the node it was permitted.
// On scroll the plane tilts back into perspective.

const INK = [13, 13, 16];
const ACCENT = [10, 132, 255];
const BUCKETS = 10;

function smoothstep(a: number, b: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

export function DotField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1, spacing = 24;
    let cols = 0, rows = 0;
    let nodes: { i: number; j: number; phase: number }[] = [];
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false };
    let visible = true;
    let raf = 0;
    const start = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = rect.width; h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      spacing = w < 700 ? 20 : 24;
      cols = Math.ceil((w * 1.5) / spacing);
      rows = Math.ceil((h * 2.2) / spacing);
      // Seeded node placement, weighted to the right side of the field.
      let seed = 7;
      const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      nodes = Array.from({ length: w < 700 ? 9 : 16 }, () => ({
        i: Math.floor(cols * (0.5 + rnd() * 0.42)),
        j: Math.floor(rows * (0.3 + rnd() * 0.32)),
        phase: rnd() * Math.PI * 2,
      }));
    };

    const project = (px: number, py: number, tilt: number) => {
      const f = 1100;
      const y = py * Math.cos(tilt);
      const z = -py * Math.sin(tilt);
      const s = f / (f + z);
      return { x: w / 2 + px * s, y: h * 0.56 + y * s, s };
    };

    const progress = () => {
      const r = canvas.parentElement!.getBoundingClientRect();
      return Math.min(1, Math.max(0, -r.top / Math.max(1, r.height)));
    };

    const frame = (now: number) => {
      const t = reduce ? 0 : (now - start) / 1000;
      const p = progress();
      const tilt = 0.12 + smoothstep(0, 1, p) * 0.95;
      pointer.x += (pointer.tx - pointer.x) * 0.14;
      pointer.y += (pointer.ty - pointer.y) * 0.14;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const buckets: Path2D[] = Array.from({ length: BUCKETS }, () => new Path2D());
      const R = 180;
      const base = spacing * 0.068;
      const ox = -(cols * spacing) / 2;
      const oy = -(rows * spacing) * 0.62;

      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const px = ox + i * spacing;
          const py = oy + j * spacing;
          const q = project(px, py, tilt);
          if (q.x < -10 || q.x > w + 10 || q.y < -10 || q.y > h + 10) continue;
          const wave =
            Math.sin(px * 0.0105 + t * 0.55) * Math.cos(py * 0.0125 - t * 0.42) +
            0.55 * Math.sin((px + py) * 0.0052 + t * 0.28);
          let r = base * (0.8 + 0.42 * wave) * q.s;
          let a = 0.08 + 0.34 * smoothstep(0.08, 0.72, q.x / w);
          a *= 0.55 + 0.45 * (0.5 + 0.5 * wave);
          a *= 1 - smoothstep(0.86, 1.0, q.y / h) * 0.6;
          let x = q.x, y = q.y;
          if (pointer.active) {
            const dx = x - pointer.x, dy = y - pointer.y;
            const d = Math.hypot(dx, dy);
            if (d < R) {
              const k = 1 - d / R;
              const push = k * k * 16;
              x += (dx / (d || 1)) * push;
              y += (dy / (d || 1)) * push;
              r *= 1 + 1.3 * k;
              a = Math.min(0.9, a + 0.45 * k);
            }
          }
          if (r < 0.25) continue;
          const b = Math.min(BUCKETS - 1, Math.floor(a * BUCKETS * 1.1));
          buckets[b].moveTo(x + r, y);
          buckets[b].arc(x, y, r, 0, Math.PI * 2);
        }
      }
      for (let b = 0; b < BUCKETS; b++) {
        ctx.fillStyle = `rgba(${INK[0]},${INK[1]},${INK[2]},${((b + 0.5) / BUCKETS).toFixed(3)})`;
        ctx.fill(buckets[b]);
      }

      // Blue nodes with ripples.
      let nearest: { x: number; y: number; d: number } | null = null;
      for (const n of nodes) {
        const q = project(ox + n.i * spacing, oy + n.j * spacing, tilt);
        if (q.y < 150 || q.y > h - 140) continue;
        const cycle = ((t * 0.32 + n.phase / (Math.PI * 2)) % 1 + 1) % 1;
        const fade = 1 - smoothstep(0.55, 0.95, p);
        ctx.fillStyle = `rgba(${ACCENT.join(",")},${0.95 * fade})`;
        ctx.beginPath();
        ctx.arc(q.x, q.y, 3.4 * q.s, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = `rgba(${ACCENT.join(",")},${0.55 * fade})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(q.x, q.y, 7.5 * q.s, 0, Math.PI * 2);
        ctx.stroke();
        if (!reduce) {
          ctx.strokeStyle = `rgba(${ACCENT.join(",")},${(1 - cycle) * 0.35 * fade})`;
          ctx.beginPath();
          ctx.arc(q.x, q.y, (8 + cycle * 34) * q.s, 0, Math.PI * 2);
          ctx.stroke();
        }
        if (pointer.active) {
          const d = Math.hypot(q.x - pointer.x, q.y - pointer.y);
          if (d < 260 && (!nearest || d < nearest.d)) nearest = { x: q.x, y: q.y, d };
        }
      }
      // The permitted call: a dotted line from the nearest node to the pointer.
      if (nearest) {
        const steps = Math.max(2, Math.floor(nearest.d / 9));
        const k = 1 - nearest.d / 260;
        ctx.fillStyle = `rgba(${ACCENT.join(",")},${0.85 * k})`;
        for (let s = 1; s < steps; s++) {
          const u = s / steps;
          const flow = (u + t * 0.8) % 1;
          const rr = 1.1 + 0.9 * Math.sin(flow * Math.PI);
          ctx.beginPath();
          ctx.arc(nearest.x + (pointer.x - nearest.x) * u, nearest.y + (pointer.y - nearest.y) * u, rr, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!reduce && visible) raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = e.clientX - rect.left;
      pointer.ty = e.clientY - rect.top;
      if (!pointer.active) { pointer.x = pointer.tx; pointer.y = pointer.ty; }
      pointer.active = pointer.ty > 0 && pointer.ty < rect.height;
    };
    const onLeave = () => { pointer.active = false; };

    resize();
    const ro = new ResizeObserver(() => { resize(); if (reduce) frame(performance.now()); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(frame);
    });
    io.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    const onScroll = () => { if (reduce) frame(performance.now()); };
    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
