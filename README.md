# Moxit Shah — Personal Portfolio

Next.js 16 (App Router) + React 19 + TypeScript single-page portfolio positioned for **Data Analyst / BI** roles, with web development as a secondary skill. A dedicated Olist Command Center case study lives at `/work/olist`.

- Navigation links use `/#section` so they work from both the home page and the case study; the active section is highlighted with `aria-current="location"`.
- Old routes (`/work`, `/experience`, `/contact`) permanently redirect to `/#work`, `/#experience`, and `/#contact` via `next.config.ts`.
- On screens ≤700px the navigation becomes a fixed bottom bar (`backdrop-filter` is disabled on the header so `position: fixed` is not trapped).
- Self-hosted `Bricolage_Grotesque` is applied via `font.variable` on `<html>`, defining `--font-display`.
- The top scroll-progress bar only renders when `animation-timeline: scroll()` is supported and reduced motion is not requested. There is no decorative animation.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Local development server |
| `npm run build` | Production build (static prerendering) |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint (`eslint-config-next` core web vitals + TypeScript + jsx-a11y) |
| `npm run typecheck` | `tsc --noEmit` |

## Customising the content

All site content lives in **`lib/data.ts`** — no need to edit components.

- **Hero** — name, "Data Analyst / BI" headline, "Web development" secondary line, and Projects / Résumé / Contact buttons.
- **Olist Command Center** — featured block on the home page lists the three report pages (`Business Overview`, `Delivery & Reviews`, `Sellers & Customers`) and links to `/work/olist`. The case study renders `question`, `data`, `model` (model/DAX), `findings`, and `decisions` only when real material is added to `olistCaseStudy`; empty sections are hidden rather than showing placeholders.
- **Smaller project cards** — Expense Ledger and Local Music Player show problem, features, stack, and GitHub link.
- **Highlights** — derived from `roles` and the project count; missing items are omitted.

Before publishing, supply these missing items in `lib/data.ts` (none are fabricated in the UI):

1. **Olist case study material**: `question`, `model` (model/DAX), `findings`, `decisions`.
2. **Olist screenshot**: add `public/olist.png` and set `image` / `imageAlt` on `featuredProject`.
3. **`site.linkedin`** — add your LinkedIn profile URL.
4. **`site.email`** — switch to a name-based professional address.
5. **`site.photo`** — optional headshot (`public/photo.jpg`, then `photo: "/photo.jpg"`); without it the profile spans full width.
6. **`site.resume`** — currently a copy of `D:\Moxit_Shah_Resume.pdf`; replace `public/resume.pdf` with your latest tailored résumé.
7. **Experience dates** — add `period` where applicable.
8. **`NEXT_PUBLIC_SITE_URL`** — set your production origin (e.g. `https://yourdomain.com`) for canonical URLs, Open Graph, `robots.txt`, and `sitemap.xml`. On Vercel, `VERCEL_URL` is used as a fallback.

## Assets

- `public/ledger.png`, `public/player.png` — project screenshots (served through `next/image`).
- `app/icon.svg` — favicon.
- `app/opengraph-image.tsx` — generated 1200×630 social preview image.
- `app/sitemap.ts`, `app/robots.ts` — SEO files.

## Deployment

Deploy to Vercel (or any Next.js host), set `NEXT_PUBLIC_SITE_URL`, and connect the repository so the CI workflow (`.github/workflows/ci.yml`) runs lint, typecheck, and build on every push and pull request.
