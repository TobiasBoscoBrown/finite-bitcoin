# Finite

**Bitcoin is finite. The talent building it is not. Finite exists to connect the two.**

The marketing site for Finite — the talent & intelligence layer for the Bitcoin economy.
A single-page, dark-first editorial homepage built around a recurring orange network motif
representing how capital, infrastructure, energy, talent and intelligence flow through the
Bitcoin ecosystem.

## Stack

- Vite 5 + React 18 + TypeScript
- Tailwind CSS 3.4.17 (PostCSS + Autoprefixer)
- Fraunces (display serif) + Inter (body) via Google Fonts
- Animated canvas network motif (respects `prefers-reduced-motion`)

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build      # type-checks then builds to dist/
npm run preview    # preview the production build
```

Static output is emitted to `dist/` and can be deployed to any static host
(Vercel, Netlify, Cloudflare Pages). No environment variables required.

## Structure

- `src/App.tsx` — all page sections (Nav, Hero, Pillars, Sectors, Treasury Advisory, Insights, Contact, Footer)
- `src/components/NetworkMotif.tsx` — the animated canvas node-network background
- `src/components/NetworkMark.tsx` — the compact SVG network glyph / wordmark accent
- `src/components/useReveal.ts` — scroll-reveal hook
