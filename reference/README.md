# Brina liquid-glass footer
Zero dependencies beyond React 18+. Copy this folder into your project and render:

```tsx
import BrinaFooter from "./brina-footer/BrinaFooter";

<BrinaFooter
  onSubscribe={async (email) => {
    const r = await fetch("/api/subscribe", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
    if (!r.ok) throw new Error("subscribe failed");
  }}
/>
```
- Links and socials: `footerData.ts` (or pass `columns` / `social` props).
- Background: none. The footer is transparent glass and shows whatever sits behind it, so place it over your page background, photo or gradient.
- Bubble: one liquid glass bubble follows the cursor across the whole footer and wraps whatever link or button you hover (choosing it); click sends ripples. The glass is a live water surface: the cursor leaves a wake and clicks drop splashes whose waves spread, bend and fade (a small wave simulation; off with reduced motion).
- Fonts (optional): Syne 800 + Instrument Sans. The wordmark auto-fits whichever font loads.
- Themes: `defaultTheme="evening" | "day"`, with a built-in toggle.
- Newsletter: without `onSubscribe` the form validates and reports that signup isn’t connected.
