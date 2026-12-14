# Yisi Catering Services: website (Next.js)

The website, built with [Next.js](https://nextjs.org) (App Router) and hosted on Vercel.

## Run it on your computer

```bash
cd web
npm install
npm run dev
```

Open http://localhost:3000. `npm run dev` first runs `npm run sync`, which copies the shared
brand files (colours, fonts, photos and `data/menu.json`) from the repo root into this app.

## Where things are

| File | What it does |
|---|---|
| `src/app/page.tsx` | The home page: all sections. Runs on the server at build time. |
| `src/app/layout.tsx` | Fonts, page title and description for search engines. |
| `src/app/globals.css` | All styles and animations. |
| `src/components/HeroCarousel.tsx` | The rotating dishes in the hero. |
| `src/components/MenuSection.tsx` | Menu grid and category tabs. |
| `src/components/ContactForm.tsx` | Quote form (opens an email). |
| `src/components/Nav.tsx`, `Reveal.tsx`, `Year.tsx` | Navigation, scroll animations, footer year. |
| `src/lib/menu.ts` | Typed menu data and the `FEATURED` list of hero dishes. |
| `scripts/sync-brand.mjs` | Copies brand files in. The copies are git-ignored: edit the originals. |

Components that start with `'use client'` run in the browser (they need clicks, timers or scrolling).
Everything else is turned into plain HTML when the site is built.

## Change things

- **A dish, phone number or email:** edit `data/menu.json` at the repo root.
- **Hero dishes:** edit `FEATURED` in `src/lib/menu.ts`.
- **Colours:** edit `brand/tokens.css` at the repo root.
