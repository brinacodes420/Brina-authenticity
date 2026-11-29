import { useEffect, useRef, useState } from "react";

interface Box { x: number; y: number; w: number; h: number }
const KEYS: (keyof Box)[] = ["x", "y", "w", "h"];
const K = 170, C = 16, ORB = 38;
const TARGETS = "a[href], button:not(:disabled)";
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * ONE liquid glass bubble for the whole footer.
 *  - It follows the cursor everywhere as a round droplet (spring-lagged, stretching with speed).
 *  - Over a link / button / icon it morphs into a pill that wraps it: the bubble "chooses" it.
 *  - Choosing drops a small splash into the water layer; clicking squashes the bubble and drops a big one.
 *  - Keyboard focus and touch taps choose targets too. Reduced motion: no springs, no ripples.
 * Mounted inside the glass content layer; positions are relative to that layer.
 */
export default function LiquidBubble() {
  const root = useRef<HTMLDivElement>(null);
  const bubble = useRef<HTMLDivElement>(null);
  const disp = useRef<SVGFEDisplacementMapElement>(null);
  const [splash, setSplash] = useState(0);

  useEffect(() => {
    const el = root.current, b = bubble.current;
    const origin = el?.parentElement, host = el?.closest<HTMLElement>(".lg-wrap");
    if (!el || !b || !origin || !host) return;

    const cur: Box = { x: 0, y: 0, w: 0, h: 0 }, vel: Box = { x: 0, y: 0, w: 0, h: 0 }, goal: Box = { x: 0, y: 0, w: 0, h: 0 };
    const ptr = { x: 0, y: 0 };
    let raf = 0, last = 0, mode: "hidden" | "orb" | "link" = "hidden", chosen: HTMLElement | null = null, touchTimer = 0, pType = "mouse";
    const rect = () => origin.getBoundingClientRect();

    const paint = (speed: number, angle: number) => {
      const s = Math.min(speed / 1300, 0.55);
      b.style.width = `${Math.max(cur.w, 0)}px`;
      b.style.height = `${Math.max(cur.h, 0)}px`;
      b.style.transform = `translate3d(${cur.x}px,${cur.y}px,0) rotate(${angle}deg) scale(${1 + s},${1 - s * 0.45}) rotate(${-angle}deg)`;
      disp.current?.setAttribute("scale", String(Math.min(speed / 95, 10)));
    };
    const tick = (t: number) => {
      const dt = Math.min((t - last) / 1000, 1 / 30) || 1 / 60;
      last = t;
      for (const k of KEYS) { vel[k] += ((goal[k] - cur[k]) * K - vel[k] * C) * dt; cur[k] += vel[k] * dt; }
      const speed = Math.hypot(vel.x, vel.y);
      paint(speed, (Math.atan2(vel.y, vel.x) * 180) / Math.PI);
      const settled = speed < 4 && Math.abs(vel.w) < 4 && Math.abs(vel.h) < 4 && KEYS.every((k) => Math.abs(goal[k] - cur[k]) < 0.3);
      if (settled) { Object.assign(cur, goal); paint(0, 0); raf = 0; return; }
      raf = requestAnimationFrame(tick);
    };
    const snap = () => { Object.assign(cur, goal); vel.x = vel.y = vel.w = vel.h = 0; paint(0, 0); };
    const move = (g: Box, snapNow: boolean) => {
      Object.assign(goal, g);
      b.setAttribute("data-on", "true");
      if (snapNow || reduced()) snap();
      else if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    };
    const addRipple = (x: number, y: number, s = 0.8) => { // the water layer turns this into real waves
      host.dispatchEvent(new CustomEvent("brina-splash", { detail: { x, y, s } }));
    };
    const boxFor = (t: HTMLElement): Box => {
      const o = rect(), r = t.getBoundingClientRect(), px = r.width < 64 ? 6 : 14;
      return { x: r.left - o.left - px, y: r.top - o.top - 6, w: r.width + px * 2, h: r.height + 12 };
    };
    const targetOf = (n: EventTarget | null) => {
      const t = (n as Element | null)?.closest<HTMLElement>(TARGETS) ?? null;
      return t && host.contains(t) ? t : null;
    };
    const hide = () => { b.setAttribute("data-on", "false"); mode = "hidden"; chosen = null; };
    const follow = () => {
      const first = mode === "hidden";
      mode = "orb"; chosen = null;
      move({ x: ptr.x - ORB / 2, y: ptr.y - ORB / 2, w: ORB, h: ORB }, first);
    };
    const choose = (t: HTMLElement) => {
      if (mode === "link" && chosen === t) return;
      const first = mode === "hidden", g = boxFor(t);
      const dist = Math.hypot(g.x + g.w / 2 - (cur.x + cur.w / 2), g.y + g.h / 2 - (cur.y + cur.h / 2));
      mode = "link"; chosen = t; move(g, first);
      if (!first && dist > 12) addRipple(g.x + g.w / 2, g.y + g.h / 2);
    };

    const onMove = (e: Event) => {
      const p = e as PointerEvent;
      pType = p.pointerType;
      if (p.pointerType === "touch") return;
      const o = rect();
      ptr.x = p.clientX - o.left; ptr.y = p.clientY - o.top;
      const t = targetOf(p.target);
      if (t) choose(t); else follow();
    };
    const onDown = (e: Event) => { pType = (e as PointerEvent).pointerType; };
    const onLeave = (e: Event) => { if ((e as PointerEvent).pointerType !== "touch") hide(); };
    const onClick = (e: Event) => {
      if (reduced()) return;
      const m = e as MouseEvent, t = targetOf(m.target), o = rect();
      if (!t) { addRipple(m.clientX - o.left, m.clientY - o.top, 1.6); return; }
      if (!(mode === "link" && chosen === t)) choose(t); // touch / keyboard path
      const g = boxFor(t);
      setSplash((n) => n + 1);
      addRipple(g.x + g.w / 2, g.y + g.h / 2, 2.4);
      if (pType === "touch") { window.clearTimeout(touchTimer); touchTimer = window.setTimeout(hide, 1200); }
    };
    const onFocusIn = (e: Event) => { const t = targetOf(e.target); if (t && t.matches(":focus-visible")) choose(t); };
    const onFocusOut = (e: Event) => { if (!host.contains((e as FocusEvent).relatedTarget as Node | null)) hide(); };
    const onScroll = () => { if (mode !== "hidden") hide(); };

    const ev: [string, (e: Event) => void][] = [["pointermove", onMove], ["pointerdown", onDown], ["pointerleave", onLeave], ["click", onClick], ["focusin", onFocusIn], ["focusout", onFocusOut]];
    ev.forEach(([n, f]) => host.addEventListener(n, f));
    window.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(() => { if (mode === "link" && chosen?.isConnected) { Object.assign(goal, boxFor(chosen)); snap(); } });
    ro.observe(origin);
    return () => {
      ev.forEach(([n, f]) => host.removeEventListener(n, f));
      window.removeEventListener("scroll", onScroll);
      ro.disconnect(); cancelAnimationFrame(raf); window.clearTimeout(touchTimer);
    };
  }, []);

  return (
    <div ref={root} className="lb" aria-hidden="true">
      <svg width="0" height="0" style={{ position: "absolute" }} focusable="false">
        <filter id="brina-wave" x="-30%" y="-80%" width="160%" height="260%">
          <feTurbulence type="fractalNoise" baseFrequency="0.018 0.05" numOctaves="2" seed="7" result="n" />
          <feDisplacementMap ref={disp} in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div ref={bubble} className="ln-bubble" data-on="false">
        <span key={splash} className={`ln-bubble-glass${splash ? " is-splash" : ""}`} />
      </div>
    </div>
  );
}
