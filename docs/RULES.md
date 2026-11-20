# Rules — Pico

Product: [PRD.md](./PRD.md) · Structure: [ARCHITECTURE.md](./ARCHITECTURE.md) · Look: [DESIGN.md](./DESIGN.md).

## Non-negotiable

- **Brand copy** only from `brandManifest.json`, read through `@/constants/brand`. Never type the product name, tagline, description, support text or author into a component. Interpolate `brand.name`.
- **Theme tokens** only in `styles/globals.css`. Use semantic classes (`bg-primary`, `text-muted-foreground`), never raw colours.
- **No backend.** Do not add API routes, server persistence or environment variables unless asked.
- **Never commit** secrets or `.env*` files.

## Naming

| Thing | Convention |
| --- | --- |
| App components | `PascalCase.tsx` |
| shadcn UI | `kebab-case.tsx` in `components/ui/` |
| Hooks | `use-*.ts` in `hooks/` |
| Store | `*-store.ts` in `lib/stores/` |
| Types | `*.types.ts` in `types/` |
| Constants | `SCREAMING_SNAKE_CASE`; canvas numbers in `lib/constants/` |
| Imports | `@/` (repo root) |

## Layers

| Layer | Where |
| --- | --- |
| UI | `components/` (editor under `components/editor/`, landing under `components/home/`) |
| State | `lib/stores/` |
| Domain | `types/`, `lib/constants/` |
| Utils | `lib/utils.ts`, `lib/utils/` (export in `lib/utils/export.ts`) |
| Theme | `providers/`, `styles/` |

Panels stay presentational: read and write `useEditorStore` through selectors and actions. New editor behaviour: component → store action → persist. New export behaviour: `lib/utils/export.ts`, called from the Export panel.

## Code

- UI component files stay at or under 120 lines; extract hooks, subcomponents, constants and types. Some existing files are larger and are listed in [TASKS.md](./TASKS.md).
- TypeScript strict, no `any`, no unused imports. Subscribe to the store with selectors, not the whole store.
- Derive values, do not store them. Never mutate state outside the store's `set` with immer.
- Icon-only buttons need an accessible label.
- Prefer editing an existing file. No drive-by refactors and no new formatters.

## Working

- Before finishing: `bun run lint`, `bunx tsc --noEmit` and `bun run build` pass. Check changed screens in light and dark. Update [TASKS.md](./TASKS.md) and [MEMORY.md](./MEMORY.md) when work lands.
