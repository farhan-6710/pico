# Architecture — Pico

One Next.js app (App Router). No server code, API routes or environment variables.

```text
UI (panels, canvas, header) → useEditorStore → Zustand (immer) → persist → localStorage
Export: ExportPanel → exportIcon() → offscreen Canvas 2D → Blob → file-saver / JSZip
```

## Stack

| Piece | Version (package.json) |
| --- | --- |
| Next.js (App Router) | 16.1.1 |
| React / React DOM | 19.2.3 |
| TypeScript (strict) | ^5 |
| Tailwind CSS (`@tailwindcss/postcss`) | ^4 |
| shadcn/ui (radix-nova), `radix-ui` | shadcn ^3, radix-ui ^1.4 |
| Zustand with `immer` and `persist` | zustand ^5, immer ^11 |
| Framer Motion | ^12 |
| `react-colorful` | ^5 |
| `next-themes` | ^0.4 |
| JSZip, `file-saver` | ^3, ^2 |
| lucide-react (app code), Hugeicons (inside shadcn primitives) | ^0.562, ^3 core / ^1 react |
| ESLint, `eslint-config-next` | ^9, 16.1.1 |
| Bun (package manager) | `bun.lock` |

Font: Afacad through `next/font/google`.

## Folders

| Path | Purpose |
| --- | --- |
| `app/` | Routes `/`, `/editor`, `/help`, `/settings`; root layout with `ThemeProvider` and `TooltipProvider` |
| `components/editor/` | `Editor`, `EditorCanvas`, `EditorHeader`, `EditorToolbar`, `LayerRenderer`, `panels/` (Edit, Colors, Surface, Layers, Export, Preview) |
| `components/home/` | Landing sections |
| `components/navigation/`, `shared/`, `modals/`, `ui/`, `motion-primitives/` | Sidebar, form fields and theme toggle, dialogs, shadcn primitives, motion helpers |
| `constants/` | `brand.ts` (reads the manifest), `navItems.ts` |
| `lib/stores/editor-store.ts` | The only store: project, layers, selection, icon settings, canvas view, undo history |
| `lib/constants/canvas.ts` | Canvas size, zoom limits, shape ratios |
| `lib/utils/export.ts` | `exportIcon()` |
| `hooks/` | `use-mobile.ts` |
| `providers/` | `ThemeProviders.tsx` (`next-themes`) |
| `types/` | `layer.types.ts`, `canvas.types.ts` |
| `styles/` | `globals.css` (theme tokens), `landingPage.css` (`.main_button`, landing keyframes), `scrollbarStyling.css` |
| `public/` | Logo (`Pico-icon.png`), landing and gallery images |
| `brandManifest.json` | Brand copy, the single source |

Alias: `@/*` maps to the repo root.

## State

`useEditorStore` holds layers, `selectedLayerId`, icon settings, canvas view, `history` and `historyIndex`. Actions are grouped by entity (layers, icon, canvas, history). Components read through selectors, for example `useSelectedLayer`, `useLayers`, `useCanUndo`. Undo history keeps up to 50 snapshots (`MAX_HISTORY`). The persisted slice (`partialize`): `projectName`, `layers`, `selectedLayerId`, `iconSettings`, `canvas`, `history`, `historyIndex`. Storage key is `brand.storage.editorKey` (`pico-editor`).

## SEO and sharing

- `lib/seo.ts`: `siteUrl` (`VERCEL_PROJECT_PRODUCTION_URL`, else `brand.siteUrl`), `rootMetadata` (title default and template, description, keywords, canonical, Open Graph and Twitter `summary_large_image` with image size, alt and type, `icons`), `rootViewport` (theme colour) and `appJsonLd` (schema.org `WebApplication`). `app/layout.tsx` exports them and renders the JSON-LD. `components/home/layout.tsx` still has its own unused metadata.
- `app/robots.ts` and `app/sitemap.ts` (`/`, `/editor`, `/help`).
- Icons are declared in `metadata.icons` (light and dark favicon with `prefers-color-scheme`, plus `apple`). There are no `app/favicon.ico` or `app/icon.*` files, because they would add extra links. `public/favicon.ico` is the fallback.
- Assets in `public/brand/`: `share-card.jpg` (1200×630), `favicon-light.png`, `favicon-dark.png`, `apple-icon.png`. Paths, copy and `siteUrl` are in `brandManifest.json` (`seo`, `logo.favicon`, `logo.appleTouch`).
- Regenerate with `bun run share-card` (`scripts/share-card/`: `card.html` + headless Chrome + Pillow for the card, `icons.py` for the icons). Needs Google Chrome, Python 3 with Pillow, and network for Google Fonts (Afacad). Run it after changing the logo, tagline or description.

## Config

None. `next.config.ts` is empty. The only environment variable is `VERCEL_PROJECT_PRODUCTION_URL`, set by Vercel and read in `lib/seo.ts`.

## Deploy

Vercel, https://pico-teal.vercel.app/ (as listed in the README). No build configuration beyond the defaults.
