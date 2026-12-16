# Memory — Pico

Short durable facts. Work left: [TASKS.md](./TASKS.md).

## Decisions

- Brand copy lives in `brand_manifest.ts`; theme tokens stay in `styles/globals.css`.
- The editor key `pico-editor` is part of the manifest (`storage.editorKey`). Changing it drops every user's saved project.
- Dark is the default theme, with a light and dark toggle (`next-themes`).
- The editor is desktop-only (`lg` and up) and shows a "coming soon" overlay below that.
- Export runs fully in the browser (Canvas 2D). There is no server.
- The SEO title and description come from the longer text that was in `components/home/layout.tsx`; the old root metadata was only "Pico".

- Favicons are cut from the logo by brightness (`scripts/share-card/icons.py`); there is only one colourway, so light and dark are a recolour of the same leaf. Do not add `app/favicon.ico` or `app/icon.*`: `metadata.icons` owns the tags.
- The share card and icons are generated. Edit `card.html` or `icons.py`, then run `bun run share-card`.
- Canonical and Open Graph URLs use `VERCEL_PROJECT_PRODUCTION_URL`, falling back to `siteUrl` in the manifest.

- 2026-12-16: the brand manifest moved from JSON to `brand_manifest.ts` (typed, `as const`) so TypeScript checks every brand value. A Stop hook in `.claude/` now checks changed files (120-line limit, typecheck, lint).

## Ops

- Live site: https://pico-teal.vercel.app/ (Vercel).
- Donation link: `brand.support.url`.
