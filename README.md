# Moxit Shah — Personal Portfolio

Next.js 16 (App Router) + React 19 + TypeScript single-page portfolio for web development and data analytics. The navigation bar highlights the section you're viewing as you scroll; old routes (`/work`, `/experience`, `/contact`) permanently redirect to `/#work`, `/#experience`, and `/#contact` via `next.config.ts`.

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

Before publishing, replace the `TODO` items there:

1. **`site.email`** — switch to a name-based professional address.
2. **`site.linkedin`** — add your LinkedIn profile URL.
3. **`site.photo`** — add a headshot as `public/photo.jpg` and set `photo: "/photo.jpg"`.
4. **`site.resume`** — currently a copy of `D:\Moxit_Shah_Resume.pdf`; replace `public/resume.pdf` with your latest tailored résumé.
5. **Olist Command Center** — add a screenshot (`public/olist.png`, set `image` and `imageAlt`). Its source link already points to `ScaryCoder19/PowerBI`.
6. **Experience** — add exact dates (`period`) and measurable outcomes where available.
7. **`NEXT_PUBLIC_SITE_URL`** — set your production origin (e.g. `https://yourdomain.com`) so canonical URLs, Open Graph, `robots.txt`, and `sitemap.xml` point to the right domain. On Vercel, `VERCEL_URL` is used automatically as a fallback.

## Assets

- `public/ledger.png`, `public/player.png` — project screenshots (served through `next/image`).
- `app/icon.svg` — favicon.
- `app/opengraph-image.tsx` — generated 1200×630 social preview image.
- `app/sitemap.ts`, `app/robots.ts` — SEO files.

## Deployment

Deploy to Vercel (or any Next.js host), set `NEXT_PUBLIC_SITE_URL`, and connect the repository so the CI workflow (`.github/workflows/ci.yml`) runs lint, typecheck, and build on every push and pull request.
