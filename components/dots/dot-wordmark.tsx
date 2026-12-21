"use client";

import { useEffect, useRef } from "react";

// The official Newnal wordmark, resampled into a field of dots that
// swell and scatter around the pointer. Halftone sampling: the logo is drawn
// at SS x the grid resolution and each dot is sized by how much of its cell
// the logo covers, so curves and thin diagonals stay smooth even on a phone
// grid, where one-sample-per-cell thresholding left ragged gaps.
const SS = 6;
const gridStep = (w: number) => (w < 640 ? Math.max(4, w / 72) : Math.max(7, Math.round(w / 150)));
// Blue accents, scattered by a hash rather than every nth dot. Desktop keeps
// its one in 97 solid dots; a phone's much smaller grid gave only two, so it
// gets a fixed ten.
const redCount = (w: number, solid: number) => (w < 640 ? 10 : Math.round(solid / 97));
const hash = (x: number, y: number) => (((x * 73856093) ^ (y * 19349663)) >>> 0) % 10007;
// Touch: a tap sends a ripple through the dots, and when nobody is touching,
// a slow drifting point moves through the word so it is alive on phones too.
const IDLE_MS = 2200;
export function DotWordmark({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1, raf = 0, visible = false;
    let dots: { x: number; y: number; ox: number; oy: number; cov: number; red: boolean }[] = [];
    const pointer = { x: -9999, y: -9999 };
    const ripples: { x: number; y: number; t0: number }[] = [];
    const noHover = window.matchMedia("(hover: none)").matches;
    let lastInput = -Infinity;
    const img = new Image();
    img.src = "/n/images/newnal-logo-clean.svg";

    const build = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(1.5, window.devicePixelRatio || 1);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      if (!img.complete || !img.naturalWidth) return;
      const step = gridStep(w);
      const cols = Math.ceil(w / step), rows = Math.ceil(h / step);
      const off = document.createElement("canvas");
      off.width = cols * SS;
      off.height = rows * SS;
      const o = off.getContext("2d", { willReadFrequently: true })!;
      // contain the logo with a margin so scattered edge dots never leave the canvas
      const aspect = 463 / 117, pad = 3 * SS;
      const boxW = off.width - pad * 2, boxH = off.height - pad * 2;
      const dw = Math.min(boxW, boxH * aspect), dh = dw / aspect;
      o.drawImage(img, (off.width - dw) / 2, (off.height - dh) / 2, dw, dh);
      const data = o.getImageData(0, 0, off.width, off.height).data;
      dots = [];
      const solid: { i: number; h: number }[] = [];
      for (let cy = 0; cy < rows; cy++)
        for (let cx = 0; cx < cols; cx++) {
          let sum = 0;
          for (let y = cy * SS; y < cy * SS + SS; y++)
            for (let x = cx * SS; x < cx * SS + SS; x++) sum += data[(y * off.width + x) * 4 + 3];
          const cov = sum / (255 * SS * SS);
          if (cov < 0.14) continue;
          const px = cx * step + step / 2, py = cy * step + step / 2;
          // accents only on solid dots, so they never read as a speck
          if (cov > 0.9) solid.push({ i: dots.length, h: hash(cx, cy) });
          dots.push({ x: px, y: py, ox: px, oy: py, cov, red: false });
        }
      solid.sort((a, b) => a.h - b.h).slice(0, redCount(w, solid.length)).forEach((s) => (dots[s.i].red = true));
      canvas.dataset.red = String(dots.filter((d) => d.red).length);
    };

    const frame = (t: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const step = gridStep(w);
      // reach and push scale with the grid, so a phone's word reacts in proportion
      const R = step * 16, push = step * 1.6;
      let px = pointer.x, py = pointer.y;
      if (noHover && t - lastInput > IDLE_MS && !reduce) {
        // drift: a slow figure-eight through the word
        px = w * (0.5 + 0.44 * Math.sin(t * 0.00042));
        py = h * (0.5 + 0.28 * Math.sin(t * 0.00084 + 0.6));
      }
      while (ripples.length && t - ripples[0].t0 > 1400) ripples.shift();
      const band = step * 3.5;
      for (const d of dots) {
        const dx = d.ox - px, dy = d.oy - py;
        const dist = Math.hypot(dx, dy);
        let k = dist < R ? 1 - dist / R : 0;
        let ex = (dx / (dist || 1)) * k * k * push, ey = (dy / (dist || 1)) * k * k * push;
        for (const rp of ripples) {
          const age = t - rp.t0, ring = age * (step * 0.09);
          const rx = d.ox - rp.x, ry = d.oy - rp.y, rd = Math.hypot(rx, ry);
          const q = Math.max(0, 1 - Math.abs(rd - ring) / band) * (1 - age / 1400);
          if (q > 0) {
            ex += (rx / (rd || 1)) * q * push * 0.9;
            ey += (ry / (rd || 1)) * q * push * 0.9;
            k = Math.max(k, q);
          }
        }
        const tx = d.ox + ex;
        const ty = d.oy + ey;
        d.x += (tx - d.x) * 0.16;
        d.y += (ty - d.y) * 0.16;
        const r = step * (0.3 * Math.min(1, Math.sqrt(d.cov) * 1.1) + 0.14 * k);
        ctx.fillStyle = d.red ? "rgba(10,132,255,0.95)" : `rgba(245,244,240,${0.3 + 0.6 * k})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (visible && !reduce) raf = requestAnimationFrame(frame);
    };

    const at = (x: number, y: number) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = x - r.left;
      pointer.y = y - r.top;
      lastInput = performance.now();
    };
    const onMove = (e: PointerEvent) => at(e.clientX, e.clientY);
    const onDown = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      ripples.push({ x: e.clientX - r.left, y: e.clientY - r.top, t0: performance.now() });
    };
    const draw = () => frame(performance.now());
    img.onload = () => { build(); draw(); };
    const ro = new ResizeObserver(() => { build(); draw(); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(frame);
    });
    io.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    canvas.addEventListener("pointerdown", onDown);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      window.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return <canvas ref={ref} role="img" aria-label="Newnal" className={className} />;
}
