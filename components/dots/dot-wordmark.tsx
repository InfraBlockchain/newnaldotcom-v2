"use client";

import { useEffect, useRef } from "react";

// The official Newnal wordmark, resampled into a field of dots that
// swell and scatter around the pointer. Halftone sampling: the logo is drawn
// at SS x the grid resolution and each dot is sized by how much of its cell
// the logo covers, so curves and thin diagonals stay smooth even on a phone
// grid, where one-sample-per-cell thresholding left ragged gaps.
const SS = 6;
const gridStep = (w: number) => (w < 640 ? Math.max(4, w / 72) : Math.max(7, Math.round(w / 150)));
export function DotWordmark({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1, raf = 0, visible = false;
    let dots: { x: number; y: number; ox: number; oy: number; cov: number; red: boolean }[] = [];
    const pointer = { x: -9999, y: -9999 };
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
      let n = 0;
      for (let cy = 0; cy < rows; cy++)
        for (let cx = 0; cx < cols; cx++) {
          let sum = 0;
          for (let y = cy * SS; y < cy * SS + SS; y++)
            for (let x = cx * SS; x < cx * SS + SS; x++) sum += data[(y * off.width + x) * 4 + 3];
          const cov = sum / (255 * SS * SS);
          if (cov < 0.14) continue;
          const px = cx * step + step / 2, py = cy * step + step / 2;
          // red accents only on solid dots, so they never read as a speck
          dots.push({ x: px, y: py, ox: px, oy: py, cov, red: cov > 0.9 && n++ % 97 === 41 });
        }
    };

    const frame = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const step = gridStep(w);
      const R = 140;
      for (const d of dots) {
        const dx = d.ox - pointer.x, dy = d.oy - pointer.y;
        const dist = Math.hypot(dx, dy);
        const k = dist < R ? 1 - dist / R : 0;
        const tx = d.ox + (dx / (dist || 1)) * k * k * 14;
        const ty = d.oy + (dy / (dist || 1)) * k * k * 14;
        d.x += (tx - d.x) * 0.16;
        d.y += (ty - d.y) * 0.16;
        const r = step * (0.3 * Math.min(1, Math.sqrt(d.cov) * 1.1) + 0.14 * k);
        ctx.fillStyle = d.red ? "rgba(226,55,44,0.9)" : `rgba(245,244,240,${0.3 + 0.6 * k})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (visible && !reduce) raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };
    img.onload = () => { build(); frame(); };
    const ro = new ResizeObserver(() => { build(); frame(); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(frame);
    });
    io.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); window.removeEventListener("pointermove", onMove); };
  }, []);

  return <canvas ref={ref} role="img" aria-label="Newnal" className={className} />;
}
