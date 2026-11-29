# Brina website

Vite + React + TypeScript. One page: hero → about → offerings → approach → work → FAQ → contact → BRINA footer.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-checks (tsc -b) then builds to dist/
```

## Structure
```
src/
  App.tsx                    page composition
  components/
    Nav, Hero, Character     hero + eye-tracking character
    Marquee, About, Offerings, Approach, Work, Faq, Contact
    Finale.tsx               contact + footer on one shared backdrop
    brina-footer/            YOUR footer, copied in unmodified
  hooks/                     useTheme, useGaze, useActiveSection
  data/content.ts            all copy: offerings, steps, projects, FAQs
  lib/api.ts                 form submit helper
  styles/                    tokens (colour system), base, nav, hero, sections, finale
```

## Notes
- **Footer** files in `src/components/brina-footer/` are byte-for-byte what you supplied. The site only passes it
  `defaultTheme` and `onSubscribe` props. `key={theme}` re-seeds its own Day/Evening toggle when the site theme changes.
- **Forms**: set `VITE_API_URL` (see `.env.example`) to POST the contact form to `/contact` and the newsletter to
  `/subscribe`. Without it, both run a short simulated request so the UI works end to end.
- **Copy**: all text lives in `src/data/content.ts` (and `Hero.tsx`'s `COPY`). Project numbers and names are sample content.
- **Theme**: persisted in `localStorage`, follows the system on first visit, no flash on load.
