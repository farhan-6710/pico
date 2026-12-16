# Pico

Browser-based app icon editor: compose layers on a canvas, preview iOS and Android shapes, export PNG or JPG. One Next.js app with no backend; the project saves to `localStorage`.

Stack: Next.js 16 (App Router), React 19, strict TypeScript, Tailwind CSS 4, shadcn/ui, Zustand, Bun.

@docs/RULES.md

## Commands

```bash
bun install
bun run dev          # http://localhost:3000
bun run build
bun run lint
bun run typecheck
bun run share-card   # regenerate share card and favicons
```

No test suite.

## Read when the task needs it

- Scope and requirements: `docs/PRD.md`
- Folders, state, export, SEO: `docs/ARCHITECTURE.md`
- UI work: `docs/DESIGN.md`
- Brand values: `brand_manifest.ts`
- Before reversing a decision: `docs/MEMORY.md`
- What's done and next: `docs/TASKS.md`

After each change, update `docs/TASKS.md` and any doc the change affects.
