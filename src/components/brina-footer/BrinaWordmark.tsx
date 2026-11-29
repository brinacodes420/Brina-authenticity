import { useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";

interface Geo { W: number; H: number; fs: number; x: number; y: number; depth: number }
const LAYERS = 18;
const mix = (a: number, b: number, t: number) => Math.round(a + (b - a) * t);

/**
 * 3D liquid-glass "Brina":
 *  1. back layer: soft shadow + stacked emerald extrusion (the glass thickness)
 *  2. face: the scene seen through the letters, enlarged so it reads as refraction
 *  3. front layer: SVG lighting (wavy bump map -> specular streaks + shading), rim light, sweeping glint
 * The specular light follows the pointer. The word auto-fits the container width.
 */
export default function BrinaWordmark() {
  const box = useRef<HTMLDivElement>(null);
  const meas = useRef<SVGTextElement>(null);
  const raf = useRef(0);
  const [g, setG] = useState<Geo | null>(null);
  const [light, setLight] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const fit = () => {
      const b = box.current, m = meas.current;
      if (!b || !m) return;
      const W = b.clientWidth;
      if (!W) return;
      m.setAttribute("font-size", "100");
      const len = m.getComputedTextLength();
      if (!len) return;
      const fs = (100 * W * 0.95) / len, depth = fs * 0.075, pad = fs * 0.05, cap = fs * 0.74;
      setG((p) => (p && p.W === W && Math.abs(p.fs - fs) < 0.01 ? p : { W, H: Math.ceil(cap + pad * 2 + depth), fs, x: (W - depth) / 2, y: pad + cap, depth }));
    };
    fit();
    const ro = new ResizeObserver(fit);
    if (box.current) ro.observe(box.current);
    document.fonts?.ready.then(fit);
    return () => { ro.disconnect(); cancelAnimationFrame(raf.current); };
  }, []);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (raf.current) return;
    const r = e.currentTarget.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    raf.current = requestAnimationFrame(() => { raf.current = 0; setLight({ x, y }); });
  };

  const glyph = g && { className: "wm-glyph", x: g.x, y: g.y, fontSize: g.fs, textAnchor: "middle" as const };
  const lx = light ? light.x : g ? g.W * 0.28 : 0, ly = light ? light.y : g ? -g.fs * 0.15 : 0, lz = g ? g.fs * (light ? 0.7 : 1.1) : 0;

  return (
    <div ref={box} className="wm" role="img" aria-label="Brina" style={{ height: g?.H }} onPointerMove={onMove} onPointerLeave={() => setLight(null)}>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
        <text ref={meas} className="wm-glyph" x="0" y="0">Brina</text>
      </svg>
      {g && (
        <>
          <svg className="wm-svg" width={g.W} height={g.H} viewBox={`0 0 ${g.W} ${g.H}`} aria-hidden="true">
            <defs>
              <text id="wm-base" {...glyph}>Brina</text>
              <clipPath id="wm-clip"><use href="#wm-base" /></clipPath>
              <filter id="wm-soft" x="-10%" y="-20%" width="130%" height="150%"><feGaussianBlur stdDeviation={g.fs * 0.03} /></filter>
            </defs>
            <use href="#wm-base" fill="#000" opacity=".45" filter="url(#wm-soft)" transform={`translate(${g.depth * 0.6},${g.depth * 1.9})`} />
            <g opacity=".62">{Array.from({ length: LAYERS }, (_, i) => {
              const t = i / (LAYERS - 1), o = (1 - t) * g.depth;
              const col = `rgb(${mix(10, 118, t)},${mix(26, 176, t)},${mix(30, 168, t)})`;
              return <use key={i} href="#wm-base" transform={`translate(${(o * 0.5).toFixed(2)},${o.toFixed(2)})`} fill={col} stroke={col} strokeWidth="1.2" strokeLinejoin="round" />;
            })}</g>
          </svg>

          <div className="wm-face" style={{ width: g.W, height: g.H, clipPath: "url(#wm-clip)" }} />

          <svg className="wm-svg" width={g.W} height={g.H} viewBox={`0 0 ${g.W} ${g.H}`} aria-hidden="true" style={{ ["--wmw" as string]: `${g.W}px` }}>
            <defs>
              <linearGradient id="wm-glint"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".6" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
              <filter id="wm-3d" x="-3%" y="-8%" width="108%" height="125%" colorInterpolationFilters="sRGB">
                <feTurbulence type="fractalNoise" baseFrequency="0.004 0.011" numOctaves="1" seed="3" result="noise" />
                <feGaussianBlur in="SourceAlpha" stdDeviation={g.fs * 0.022} result="blur" />
                <feDisplacementMap in="blur" in2="noise" scale={g.fs * 0.024} xChannelSelector="R" yChannelSelector="G" result="wavy" />
                <feSpecularLighting in="wavy" surfaceScale="9" specularConstant="1.3" specularExponent="30" lightingColor="#f2fffa" result="spec">
                  <fePointLight x={lx} y={ly} z={lz} />
                </feSpecularLighting>
                <feComposite in="spec" in2="SourceAlpha" operator="in" result="specIn" />
                <feSpecularLighting in="wavy" surfaceScale="9" specularConstant=".35" specularExponent="18" lightingColor="#a9f0d4" result="spec2">
                  <fePointLight x={g.W * 0.85} y={g.H * 1.1} z={g.fs * 0.5} />
                </feSpecularLighting>
                <feComposite in="spec2" in2="SourceAlpha" operator="in" result="spec2In" />
                <feDiffuseLighting in="wavy" surfaceScale="8" diffuseConstant="1.05" lightingColor="#d4efe6" result="diff">
                  <feDistantLight azimuth="240" elevation="50" />
                </feDiffuseLighting>
                <feComposite in="diff" in2="SourceAlpha" operator="in" result="diffIn" />
                <feColorMatrix in="diffIn" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 .1 0" result="diffSoft" />
                <feMerge><feMergeNode in="diffSoft" /><feMergeNode in="spec2In" /><feMergeNode in="specIn" /></feMerge>
              </filter>
            </defs>
            <use href="#wm-base" fill="#fff" filter="url(#wm-3d)" />
            <use href="#wm-base" fill="none" stroke="rgba(235,255,247,.75)" strokeWidth={Math.max(1.2, g.fs * 0.006)} />
            <g clipPath="url(#wm-clip)"><rect className="wm-sweep" x="0" y="0" width={g.fs * 0.28} height={g.H} fill="url(#wm-glint)" /></g>
          </svg>
        </>
      )}
    </div>
  );
}
