![Pico Banner](./public/app-screenshot.png)

# Pico

Browser-based app icon editor. Compose layers on a canvas, preview iOS squircle and Android circle shapes, and export PNG or JPG at one or many sizes. Early beta, no sign-up; the editor is desktop-only.

**Key features:** layered editor (SVG, image, shape, text), live iOS and Android preview, undo and redo, PNG/JPG export with iOS and Android size packs as ZIP, autosave in the browser.

## Stack

Next.js 16 (App Router), React 19, strict TypeScript, Tailwind CSS 4, shadcn/ui, Zustand (with immer and persist), Framer Motion, `next-themes`, Bun. Versions and details: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Setup

```sh
bun install
bun run dev
```

Open http://localhost:3000 (editor at `/editor`).

## Environment variables

None to set. `VERCEL_PROJECT_PRODUCTION_URL` is provided by Vercel and used for canonical URLs; without it the site falls back to `siteUrl` in `brand_manifest.ts`.

## Database

None. The project is saved in the browser's `localStorage`.

## Commands

| Command | Does |
| --- | --- |
| `bun run dev` | Dev server |
| `bun run build` | Production build |
| `bun run start` | Serve the build |
| `bun run lint` | ESLint |
| `bun run typecheck` | TypeScript check |
| `bun run share-card` | Regenerate the share card and favicons (needs Chrome, Python 3 with Pillow) |

## Project structure

```
brand_manifest.ts   Brand values (single source of truth)
app/                Routes: /  /editor  /help  /settings
components/         editor/, home/, navigation/, shared/, modals/, ui/ (shadcn)
constants/          brand.ts (reads the manifest), navItems.ts
lib/                stores/ (editor store), constants/, utils/ (export)
hooks/ providers/ types/ styles/
docs/               PRD, ARCHITECTURE, DESIGN, RULES, TASKS, MEMORY
```

## Links

Brand: [brand_manifest.ts](brand_manifest.ts) · Docs: [docs/](docs/) · Agent guide: [CLAUDE.md](CLAUDE.md)

## Deploy

| Piece | Platform | URL | Account |
| --- | --- | --- | --- |
| App | Vercel | https://pico-teal.vercel.app/ | main — `itz.me.**********@gmail.com` |
