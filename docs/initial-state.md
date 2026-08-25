# Project Overview — Initial State (2026-08-03)

This document captures what the repo looked like when work picked back up after
exporting it out of Replit. Treat it as a snapshot, not a living spec — update it
as the project evolves, but don't rewrite history in it.

## What this is

A single-page marketing / lead-generation website for **Ben Home Improvements**,
a Melbourne-based landscaping, pergola, concreting, decking, and maintenance
business. It's a static React SPA with no backend of its own, deployed to Vercel.

## Origin

Originally scaffolded on **Replit** (hence some leftover template artifacts —
see "Known gaps" below), then exported and now developed locally.

## Stack

- **Vite 8 + React 19 + TypeScript** — build tooling and framework
- **Tailwind CSS v4** via `@tailwindcss/vite` — config lives inline in
  `src/index.css` using `@theme` (Tailwind v4 dropped the old
  `tailwind.config.js` in favor of CSS-native config)
- **shadcn/ui** ("new-york" style, see `components.json`) — the ~50 files under
  `src/components/ui/` are generated Radix-based primitives (button, dialog,
  dropdown, form, etc.), not hand-rolled. Prefer regenerating via the shadcn CLI
  over hand-editing when possible.
- **framer-motion** — scroll-reveal/fade animations on each section
- **wouter** — routing (currently just `/` and a catch-all 404)
- Installed but **not yet wired into anything**: TanStack Query,
  react-hook-form, zod. These came in with the shadcn/Replit scaffolding.

## Structure

```
index.html → src/main.tsx → src/App.tsx (router) → src/pages/Home.tsx
```

`Home.tsx` stacks section components in order: `Header, Hero, Services,
Gallery, About, Testimonials, Contact, Footer`, each its own file under
`src/components/`.

## How it runs

- `npm run dev` — Vite dev server with HMR
- `npm run build` — outputs static files to `dist/`
- `npm run serve` — preview the production build locally
- `npm run typecheck` — TS check, no emit
- Deploys to **Vercel** as a static site (`vercel.json` has an SPA rewrite so
  client-side routes don't 404 on refresh)

## Known gaps (as of this snapshot)

- **Contact form is not wired up.** `src/components/Contact.tsx`'s `onSubmit`
  just calls `e.preventDefault()` — no request is sent anywhere. See
  `docs/contact-form-plan.md` for the plan to fix this.
- **`vite.config.ts` proxies `/api` to `localhost:3001`**, a leftover from
  Replit's typical Express+Vite full-stack template. No server code exists in
  this export, so the proxy currently points at nothing. It may end up useful
  again once a backend (e.g. a Vercel serverless function under `api/`) exists.
- `npm audit` flagged two high-severity advisories in `vite`/`postcss`
  (dev-only dependencies, not shipped to production) — resolved via
  `npm audit fix` on 2026-08-03.
