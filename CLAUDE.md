# Pico

Browser-based app icon editor: compose layers on a canvas, preview iOS and Android shapes, export PNG or JPG. One Next.js app (App Router). No backend, no database, no environment variables; the project is saved in `localStorage`.

This is the only `CLAUDE.md`. It loads the docs below. When docs conflict, [docs/RULES.md](./docs/RULES.md) wins.

@docs/RULES.md
@docs/PRD.md
@docs/ARCHITECTURE.md
@docs/DESIGN.md
@docs/TASKS.md
@docs/MEMORY.md

## Key directories

| Path | Holds |
| --- | --- |
| `brandManifest.json` | Brand copy (repo root) |
| `app/` | Routes `/`, `/editor`, `/help`, `/settings` |
| `components/editor/`, `components/home/` | Editor shell, canvas and panels; landing sections |
| `components/ui/` | shadcn primitives |
| `lib/stores/editor-store.ts` | The Zustand store (persisted) |
| `lib/utils/export.ts` | Browser-side export |
| `styles/globals.css` | Theme tokens |

## Brand

Brand copy (name, tagline, descriptions, SEO title and description, support text, logo path, author, storage key) comes only from `brandManifest.json`. Code reads it through `@/constants/brand` (`brand`, `taglineLead`). Never type brand text into a component; interpolate `brand.name`. Nothing is generated from the manifest, so edit the JSON and rebuild. Theme tokens stay in `styles/globals.css`.

## Conventions

- `PascalCase.tsx` components, `kebab-case.tsx` shadcn files, `use-*.ts` hooks, `*-store.ts` stores, `*.types.ts` types. Import with `@/` (repo root).
- Panels stay presentational and talk to `useEditorStore` through selectors. Keep UI files at or under 120 lines.
- Prefer editing an existing file. No new formatters, no API routes, no env vars unless asked.
- Conventional commit messages (`feat:`, `fix:`, `docs:` …). Never commit `.env*`.

## Commands

Package manager: bun. Run from the repo root.

```bash
bun install
bun run dev
bun run lint
bunx tsc --noEmit
bun run build
```

There is no test suite and no generate step.

## Before you finish

- `bun run lint`, `bunx tsc --noEmit` and `bun run build` pass.
- `git grep -n -i "pico" -- . ':!bun.lock' ':!*.md' ':!brandManifest.json' ':!package.json'` returns nothing.
- Check changed screens in light and dark. Update [docs/TASKS.md](./docs/TASKS.md) and [docs/MEMORY.md](./docs/MEMORY.md) when work lands.

## Docs

| Doc | Covers |
| --- | --- |
| [docs/PRD.md](./docs/PRD.md) | Product and scope |
| [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) | Folders, state, export, deploy |
| [docs/DESIGN.md](./docs/DESIGN.md) | Visual system and screens |
| [docs/RULES.md](./docs/RULES.md) | Non-negotiables and conventions |
| [docs/TASKS.md](./docs/TASKS.md), [docs/MEMORY.md](./docs/MEMORY.md) | Open work, durable facts |
