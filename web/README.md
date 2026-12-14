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
| `src/components/EnquiryForm.tsx` | Event details form: opens WhatsApp with the message ready, and emails it (once switched on). |
| `src/components/CartDrawer.tsx`, `CartButton.tsx` | The cart panel and the cart icon in the navigation. |
| `src/components/WhatsAppButton.tsx` | Floating WhatsApp button. |
| `src/lib/cart.ts` | The cart store, saved in the visitor's browser. |
| `src/lib/order.ts` | The WhatsApp message text. |
| `src/app/actions.ts` | Server function that emails each enquiry (off until `RESEND_API_KEY` is set). |
| `src/components/Nav.tsx`, `Reveal.tsx`, `Year.tsx` | Navigation, scroll animations, footer year. |
| `src/lib/menu.ts` | Typed menu data and the `FEATURED` list of hero dishes. |
| `scripts/sync-brand.mjs` | Copies brand files in. The copies are git-ignored: edit the originals. |

Components that start with `'use client'` run in the browser (they need clicks, timers or scrolling).
Everything else is turned into plain HTML when the site is built.

## Switching on email

Enquiries go to WhatsApp now. To also receive them by email:

1. Create an API key at https://resend.com (and verify a sending domain for real use).
2. In Vercel: *Project → Settings → Environment Variables*, add `RESEND_API_KEY`
   (and optionally `ORDER_EMAIL_TO`, `ORDER_EMAIL_FROM`; see `.env.example`).
3. Redeploy. Never put the key in the code or commit it.

## Change things

- **A dish, phone number, WhatsApp number or email:** edit `data/menu.json` at the repo root.
- **The WhatsApp message wording:** edit `src/lib/order.ts`.
- **Hero dishes:** edit `FEATURED` in `src/lib/menu.ts`.
- **Colours:** edit `brand/tokens.css` at the repo root.

## SEO and link previews

| What | Where |
| --- | --- |
| Title, description, keywords, share text | `src/app/layout.tsx` (`metadata`) |
| Picture shown when the link is pasted (WhatsApp, Facebook, X…) | `src/app/opengraph-image.jpg` + `.alt.txt` |
| Business card for Google (name, phone, menu) | `jsonLd` in `src/app/page.tsx` |
| `/robots.txt`, `/sitemap.xml` | `src/app/robots.ts`, `src/app/sitemap.ts` |

To change the preview picture, edit `social/og-image.html`, then from the repo root run `node tools/og.js`.
Moving to your own domain? Set `SITE_URL` (e.g. `https://yisicatering.com`) in Vercel's environment variables.
Apps cache previews: if WhatsApp still shows an old one, test with a new link such as `…vercel.app/?v=2`.
