"use client";

import { useEffect, useRef } from "react";

// The official Newnal wordmark, resampled into a field of dots that
// swell and scatter around the pointer.
export function DotWordmark({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1, raf = 0, visible = false;
    let dots: { x: number; y: number; ox: number; oy: number; red: boolean }[] = [];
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
      const step = Math.max(7, Math.round(w / 150));
      const off = document.createElement("canvas");
      off.width = Math.ceil(w / step);
      off.height = Math.ceil(h / step);
      const o = off.getContext("2d", { willReadFrequently: true })!;
      // contain the logo with a margin so scattered edge dots never leave the canvas
      const aspect = 463 / 117, pad = 3;
      const boxW = off.width - pad * 2, boxH = off.height - pad * 2;
      const dw = Math.min(boxW, boxH * aspect), dh = dw / aspect;
      o.drawImage(img, (off.width - dw) / 2, (off.height - dh) / 2, dw, dh);
      const data = o.getImageData(0, 0, off.width, off.height).data;
      dots = [];
      let n = 0;
      for (let y = 0; y < off.height; y++)
        for (let x = 0; x < off.width; x++) {
          if (data[(y * off.width + x) * 4 + 3] > 110) {
            const px = x * step + step / 2, py = y * step + step / 2;
            dots.push({ x: px, y: py, ox: px, oy: py, red: n++ % 97 === 41 });
          }
        }
    };

    const frame = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const step = Math.max(7, Math.round(w / 150));
      const R = 140;
      for (const d of dots) {
        const dx = d.ox - pointer.x, dy = d.oy - pointer.y;
        const dist = Math.hypot(dx, dy);
        const k = dist < R ? 1 - dist / R : 0;
        const tx = d.ox + (dx / (dist || 1)) * k * k * 14;
        const ty = d.oy + (dy / (dist || 1)) * k * k * 14;
        d.x += (tx - d.x) * 0.16;
        d.y += (ty - d.y) * 0.16;
        const r = step * (0.26 + 0.14 * k);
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
