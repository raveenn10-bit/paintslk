# Paints.lk — Storefront

Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 + Motion.

- `src/app` — routes: home, `/shop` (filters via URL), `/product/[slug]` (254 static pages), `/colour-studio`, `/about`, `/contact`, sitemap, robots
- `src/components` — Hero (vertical colour-switching carousel), cart (context + localStorage), WhatsApp checkout, filters, gallery
- `src/lib/catalog.ts` — catalogue types, collections and brand mapping over `src/data/catalog.json`

```bash
npm install
npm run dev
```
