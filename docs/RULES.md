# Rules — Pico

How code is written here, for every agent and developer. When two options work, pick the simpler one.

## Code
- Simple first: the simplest clear solution that is correct and production-ready, and that a beginner can follow. Add an abstraction, helper, custom hook, layer or dependency only when something needs it now. Repetition is fine when it reads better.
- One function, one job. Early returns instead of nested conditions. Native language features before libraries.
- Source files stay under 120 lines, split by real responsibility rather than to hit the number. `components/ui/` (shadcn) is exempt. The Stop hook checks changed files.
- Strict TypeScript: no `any`; type props, return values and data shapes.
- Handle loading, empty, error and disabled states on purpose. Never swallow an error.
- Delete unused code. No drive-by refactors or new formatters.

## Structure and naming
- `PascalCase.tsx` components, `kebab-case.tsx` shadcn files in `components/ui/`, `use-*.ts` hooks, `*-store.ts` stores in `lib/stores/`, `*.types.ts` types in `types/`, `SCREAMING_SNAKE_CASE` constants. Import with `@/` (repo root).
- Panels stay presentational: they read and write `useEditorStore` through selectors and actions. Subscribe with selectors, never the whole store.
- Derive values instead of storing them. Change state only inside the store's `set` (immer).
- New editor behaviour: component → store action → persist. New export behaviour: `lib/utils/export.ts`.

## One source of truth
- Brand values come from `brand_manifest.ts`, read through `@/constants/brand`. Never type the product name, tagline, descriptions, support text or author into a component; interpolate `brand.name`.
- Colours, fonts, spacing and radius come from the tokens in `styles/globals.css`, used through semantic classes (`bg-primary`, `text-muted-foreground`), never raw colours.

## UI
- Follow [DESIGN.md](./DESIGN.md). Dark first, and every screen also works in light (`next-themes`).
- The landing page works on every screen size; the editor is desktop-only (`lg` and up) by design.
- shadcn/ui components throughout (`Select`, not `<select>`). Semantic HTML, labels, keyboard access and visible focus. Icon-only buttons get an `aria-label`. Respect `prefers-reduced-motion`.

## Security and scope
- No backend: no API routes, server persistence or environment variables unless [PRD.md](./PRD.md) changes. Never commit secrets or `.env*` files.
- Build only what the PRD covers. Check the impact before anything destructive; changing `storage.editorKey` drops every user's saved project.

## Done means verified
- `bun run lint`, `bun run typecheck` and `bun run build` pass, and you have looked at the changed screens in light and dark.
- `git grep -n -i "pico" -- . ':!bun.lock' ':!*.md' ':!brand_manifest.ts' ':!package.json'` returns nothing.
- [TASKS.md](./TASKS.md) and [MEMORY.md](./MEMORY.md) match the code.
