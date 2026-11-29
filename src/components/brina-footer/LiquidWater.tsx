import { useEffect, useRef } from "react";

const CELL = 6;      // px per simulation cell (the canvas is upscaled smoothly)
const GAIN = 320;    // how strongly wave slopes show as light / shadow
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Real water: a 2D wave-equation simulation drawn as lit wave crests over the glass.
 * Waves spread, bend (wave speed varies gently across the surface), overlap and fade at the edges,
 * so fronts are irregular rather than perfect circles.
 *  - moving the cursor leaves a wake
 *  - a "brina-splash" event on the host (from the bubble) drops a splash: choosing a link, clicking
 * The loop sleeps as soon as the water is calm. No animation at all with reduced motion.
 */
export default function LiquidWater() {
  const cv = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = cv.current, host = canvas?.closest<HTMLElement>(".lg-wrap");
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx || reduced()) return;

    let w = 0, h = 0, sx = 1, sy = 1, raf = 0, last = 0, quiet = 0, lx = -1, ly = -1;
    let cur = new Float32Array(0), prev = new Float32Array(0), c2 = new Float32Array(0), damp = new Float32Array(0);
    let img: ImageData | null = null;

    const setup = () => {
      const W = host.clientWidth, H = host.clientHeight;
      if (!W || !H) return;
      w = Math.max(8, Math.round(W / CELL)); h = Math.max(8, Math.round(H / CELL));
      sx = w / W; sy = h / H;
      canvas.width = w; canvas.height = h;
      cur = new Float32Array(w * h); prev = new Float32Array(w * h); c2 = new Float32Array(w * h); damp = new Float32Array(w * h);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const i = y * w + x, v = 0.82 + 0.18 * Math.sin(x * 0.11 + y * 0.07) * Math.sin(y * 0.13 - x * 0.05); // uneven wave speed bends the fronts
        c2[i] = 0.46 * v;
        damp[i] = 0.9 + 0.092 * Math.min(1, Math.min(x, y, w - 1 - x, h - 1 - y) / 12); // edges absorb waves
      }
      img = ctx.createImageData(w, h);
    };

    const step = () => {
      for (let y = 1; y < h - 1; y++) {
        let i = y * w + 1;
        for (let x = 1; x < w - 1; x++, i++) {
          const c = cur[i];
          prev[i] = c + (c - prev[i]) * damp[i] + c2[i] * (cur[i - 1] + cur[i + 1] + cur[i - w] + cur[i + w] - 4 * c);
        }
      }
      const t = cur; cur = prev; prev = t;
    };

    const render = () => {
      if (!img) return 0;
      const d = img.data;
      let peak = 0;
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const i = y * w + x, m = i * 4;
          const l = -(cur[i + 1] - cur[i - 1] + cur[i + w] - cur[i - w]) * 0.5; // light from the top-left
          if (l > 0) { d[m] = 255; d[m + 1] = 255; d[m + 2] = 255; d[m + 3] = Math.min(170, l * GAIN); }
          else { d[m] = 8; d[m + 1] = 18; d[m + 2] = 38; d[m + 3] = Math.min(150, -l * GAIN * 0.7); }
          const a = l < 0 ? -l : l;
          if (a > peak) peak = a;
        }
      }
      ctx.putImageData(img, 0, 0);
      return peak;
    };

    const loop = (t: number) => {
      const n = Math.min(3, Math.max(1, Math.round((t - last) / 16.7)));
      last = t;
      for (let k = 0; k < n; k++) step();
      quiet = render() < 0.004 ? quiet + 1 : 0;
      if (quiet > 20) { ctx.clearRect(0, 0, w, h); raf = 0; return; } // calm: sleep
      raf = requestAnimationFrame(loop);
    };
    const wake = () => { if (!raf) { last = performance.now(); quiet = 0; raf = requestAnimationFrame(loop); } };

    const poke = (px: number, py: number, amp: number, r: number) => {
      if (!w) return;
      const cx = px * sx, cy = py * sy;
      const x0 = Math.max(1, Math.floor(cx - r * 2)), x1 = Math.min(w - 2, Math.ceil(cx + r * 2));
      const y0 = Math.max(1, Math.floor(cy - r * 2)), y1 = Math.min(h - 2, Math.ceil(cy + r * 2));
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) cur[y * w + x] += amp * Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / (r * r));
      wake();
    };

    const onMove = (e: Event) => {
      const p = e as PointerEvent;
      if (p.pointerType === "touch") return;
      const rc = host.getBoundingClientRect(), x = p.clientX - rc.left, y = p.clientY - rc.top;
      if (lx >= 0) {
        const dist = Math.hypot(x - lx, y - ly);
        if (dist > 1) {
          const n = Math.min(8, Math.ceil(dist / CELL)), per = Math.min(0.5, dist * 0.012) / n;
          for (let k = 1; k <= n; k++) poke(lx + ((x - lx) * k) / n, ly + ((y - ly) * k) / n, -per, 1.7);
        }
      }
      lx = x; ly = y;
    };
    const onLeave = () => { lx = -1; };
    const onSplash = (e: Event) => {
      const { x, y, s } = (e as CustomEvent<{ x: number; y: number; s: number }>).detail;
      poke(x, y, -1.1 * s, 3.2);
      for (let k = 0; k < 2; k++) poke(x + (Math.random() - 0.5) * 36, y + (Math.random() - 0.5) * 36, -0.45 * s, 2.2); // satellite drops break the symmetry
    };

    setup();
    const ro = new ResizeObserver(setup); ro.observe(host);
    host.addEventListener("pointermove", onMove); host.addEventListener("pointerleave", onLeave); host.addEventListener("brina-splash", onSplash);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect();
      host.removeEventListener("pointermove", onMove); host.removeEventListener("pointerleave", onLeave); host.removeEventListener("brina-splash", onSplash);
    };
  }, []);

  return <canvas ref={cv} className="lw" aria-hidden="true" />;
}
