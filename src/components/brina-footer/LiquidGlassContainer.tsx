import { useEffect, useRef } from "react";
import type { PointerEvent } from "react";
import LiquidBubble from "./LiquidBubble";
import LiquidWater from "./LiquidWater";
import type { ReactNode } from "react";

/** Straight, rounded-rect glass whose edges ripple gently like the surface of water. */
const AMP = 6;            // wave height in px: keep it small
const PAD = AMP * 1.6;    // keeps the waves inside the box
const RADIUS = 30;
const STEP = 14;
interface Pt { x: number; y: number; nx: number; ny: number; s: number }

function perimeter(W: number, H: number): Pt[] {
  const pts: Pt[] = [];
  let s = 0;
  const push = (x: number, y: number, nx: number, ny: number) => {
    const p = pts[pts.length - 1];
    if (p) s += Math.hypot(x - p.x, y - p.y);
    pts.push({ x, y, nx, ny, s });
  };
  const l = PAD, t = PAD, r = W - PAD, b = H - PAD, R = Math.min(RADIUS, (r - l) / 2, (b - t) / 2);
  const line = (x1: number, y1: number, x2: number, y2: number, nx: number, ny: number) => {
    const n = Math.max(1, Math.round(Math.hypot(x2 - x1, y2 - y1) / STEP));
    for (let i = 0; i < n; i++) push(x1 + ((x2 - x1) * i) / n, y1 + ((y2 - y1) * i) / n, nx, ny);
  };
  const arc = (cx: number, cy: number, a0: number) => {
    for (let i = 0; i < 6; i++) { const a = a0 + (Math.PI / 2) * (i / 6); push(cx + R * Math.cos(a), cy + R * Math.sin(a), Math.cos(a), Math.sin(a)); }
  };
  line(l + R, t, r - R, t, 0, -1);  arc(r - R, t + R, -Math.PI / 2);
  line(r, t + R, r, b - R, 1, 0);   arc(r - R, b - R, 0);
  line(r - R, b, l + R, b, 0, 1);   arc(l + R, b - R, Math.PI / 2);
  line(l, b - R, l, t + R, -1, 0);  arc(l + R, t + R, Math.PI);
  return pts;
}

export default function LiquidGlassContainer({ children }: { children: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const clip = useRef<SVGPathElement>(null);
  const line = useRef<SVGPathElement>(null);
  const glass = useRef<HTMLDivElement>(null);
  const pr = useRef(0);
  const onMove = (e: PointerEvent<HTMLDivElement>) => { // light catches the glass where the pointer is
    if (pr.current) return;
    const r = e.currentTarget.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    pr.current = requestAnimationFrame(() => { pr.current = 0; glass.current?.style.setProperty("--mx", `${x}px`); glass.current?.style.setProperty("--my", `${y}px`); });
  };
  const onLeave = () => { glass.current?.style.removeProperty("--mx"); glass.current?.style.removeProperty("--my"); };

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pts: Pt[] = [], W = 0, H = 0, k1 = 0, k2 = 0, k3 = 0, raf = 0, now = 0;
    const t0 = performance.now();

    const draw = (t: number) => {
      if (!pts.length) return;
      let d = "";
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        const w = 0.55 * Math.sin(k1 * p.s - t * 0.8) + 0.3 * Math.sin(k2 * p.s + t * 1.15 + 1.7) + 0.15 * Math.sin(k3 * p.s - t * 1.7 + 3.1);
        d += `${i ? "L" : "M"}${((p.x + p.nx * AMP * w) / W).toFixed(4)},${((p.y + p.ny * AMP * w) / H).toFixed(4)}`;
      }
      d += "Z";
      clip.current?.setAttribute("d", d);
      line.current?.setAttribute("d", d);
    };

    const measure = () => {
      W = el.clientWidth; H = el.clientHeight;
      if (!W || !H) return;
      pts = perimeter(W, H);
      const a = pts[pts.length - 1], b = pts[0], L = a.s + Math.hypot(b.x - a.x, b.y - a.y);
      const kk = (len: number) => (2 * Math.PI * Math.max(1, Math.round(L / len))) / L; // whole waves, so the loop closes seamlessly
      k1 = kk(320); k2 = kk(170); k3 = kk(95);
      draw(now);
    };
    const loop = (ts: number) => { now = (ts - t0) / 1000; draw(now); raf = requestAnimationFrame(loop); };

    const ro = new ResizeObserver(measure); ro.observe(el);
    const io = new IntersectionObserver((entries) => {
      const on = entries[entries.length - 1].isIntersecting; // latest state wins
      cancelAnimationFrame(raf);
      if (on && !reduce) raf = requestAnimationFrame(loop); // only animate while on screen
    });
    io.observe(el);
    measure();
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, []);

  return (
    <div ref={wrap} className="lg-wrap" onPointerMove={onMove} onPointerLeave={onLeave}>
      <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
        <defs><clipPath id="brina-wavy-clip" clipPathUnits="objectBoundingBox"><path ref={clip} d="M0,0H1V1H0Z" /></clipPath></defs>
      </svg>
      {/* The glass is its own clipped layer, so frosted panels inside the content can blur what is really behind the footer. */}
      <div ref={glass} className="lg-glass" style={{ clipPath: "url(#brina-wavy-clip)" }} aria-hidden="true">
        <span className="lg-caustic" />
        <span className="lg-sheen" />
        <LiquidWater />
      </div>
      <div className="lg-content">
        {children}
        <LiquidBubble />
      </div>
      <svg className="lg-outline" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="brina-edge" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity=".95" />
            <stop offset=".4" stopColor="#c9dcff" stopOpacity=".28" />
            <stop offset=".7" stopColor="#9fb4cc" stopOpacity=".35" />
            <stop offset="1" stopColor="#eafff6" stopOpacity=".85" />
          </linearGradient>
        </defs>
        <path ref={line} d="M0,0H1V1H0Z" fill="none" stroke="url(#brina-edge)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}
