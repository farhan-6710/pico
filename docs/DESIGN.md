# Design — Pico

Product: [PRD.md](./PRD.md) · Data flow and folders: [ARCHITECTURE.md](./ARCHITECTURE.md).

## Product

- Layer-based icon composition with independent transform, opacity, blend mode, visibility, and lock.
- Live preview of the icon (iOS squircle, Android circle) while editing.
- One-click export: PNG or JPG, single size or iOS/Android size packs, ZIP when multiple sizes.
- No account. Work stays in the browser.
- Dark by default; light/dark toggle. Landing is public; editor is desktop-only (`lg+`), with a mobile overlay.
- Canvas is a fixed 800px icon surface on a dotted `bg-canvas` workspace. Zoom 10%–300%. Undo/redo: Cmd/Ctrl+Z and Shift+Z.

## Visual system

Tokens live in `styles/globals.css` (`:root` and `.dark`), mapped into Tailwind via `@theme inline`.

Colours are neutral greys (chroma 0) with one green accent. Values are `oklch`.

| Token | Light | Dark | Role |
| --- | --- | --- | --- |
| `--background` | `oklch(1 0 0)` | `oklch(0.1286 0 0)` | Page |
| `--foreground` | `oklch(0.1448 0 0)` | `oklch(0.9491 0 0)` | Text |
| `--card` | `oklch(0.9851 0 0)` | `oklch(0.1684 0 0)` | Surfaces (toolbar, cards) |
| `--canvas` | `oklch(96.416% 0.00011 271.152)` | `oklch(21.779% 0.00002 271.152)` | Editor workspace |
| `--primary` | `oklch(0.731 0.1587 138.6458)` (green) | same | CTAs, focus ring (`--ring`), sidebar primary |
| `--primary-foreground` | `oklch(0.1448 0 0)` | `oklch(19.125% 0.00002 271.152)` | Text on primary |
| `--secondary` | `oklch(0.92 0.0651 74.3695)` (warm sand) | `oklch(0.32 0.0202 67.0001)` | Secondary surfaces |
| `--muted` / `--muted-foreground` | `oklch(91.279% 0.0001 271.152)` / `oklch(0.5486 0 0)` | `oklch(0.252 0 0)` / `oklch(0.6993 0 0)` | Chrome, quiet text |
| `--border` / `--input` | `oklch(0.9401 0 0)` / `oklch(0.9006 0 0)` | `oklch(0.252 0 0)` / `oklch(0.3012 0 0)` | Lines, fields |
| `--destructive` | `oklch(0.6272 0.1934 33.1108)` | same | Delete, errors |
| `--dotted-background` | `rgba(0, 0, 0, 0.15)` | `rgba(255, 255, 255, 0.15)` | Canvas dots |
| `--sidebar-*` | follows card / muted | follows card / muted | App sidebar |
| `--chart-1..5` | defined, unused by any chart | | |

### Typography

Afacad is the only font in use, loaded with `next/font/google` in `app/layout.tsx` (`--font-sans`) and listed first in `--font-sans` in `styles/globals.css`. `--font-serif` and `--font-mono` are system stacks. `Geist` and `Geist_Mono` are also loaded (variables `--font-geist-sans`, `--font-geist-mono`) but no style references them; see [TASKS.md](./TASKS.md).

### Themes, radius, shadows

- `next-themes`, `attribute="class"`, `defaultTheme="dark"`, `enableSystem`, transitions disabled on switch. `.dark` overrides every token. Toggle: `ModeToggle` in the editor header.
- `--radius` is `0.8rem`; `--radius-sm/md/lg/xl` are `-4px`, `-2px`, `0`, `+4px` from it.
- Shadows are subtle (`--shadow-*`, 1px offset, 3px blur, 0.05 to 0.25 opacity). `--spacing` is `0.25rem`.

### Motion

- Framer Motion: `motion-primitives/text-effect` and `animated-group` on the landing page; `AnimatePresence` in `ExportPanel`.
- CSS in `styles/landingPage.css`: `fade-in`, `fade-in-up`, `float`, `float-slow`, `float-delayed` keyframes (`.animate-*` classes). Landing CTA uses `.main_button` (green gradient, 23.5px radius) from the same file.
- Plus `tw-animate-css` for shadcn open and close animations.

### Component hierarchy

1. **`components/ui`** — shadcn primitives (`button`, `tabs`, `sidebar`, …). Do not restyle ad hoc; use variants and tokens.
2. **`components/shared`** — `SliderField`, `ColorField`, `ModeToggle`, modal/sheet wrappers.
3. **Feature** — `components/home/*`, `components/editor/*`, `components/navigation/AppSidebar`.

## Screen composition

**Landing (`app/page.tsx`)**  
`Header` → `HeroSection` → `FeaturesSection` → `HowItWorksSection` → `PreviewGallery` → `SupporterWall` → `Footer`. Root layout wraps `ThemeProvider` and `TooltipProvider`.

**Editor (`app/editor/page.tsx`)**  
`MobileComingSoon` (fixed overlay, hidden from `lg` up) + `SidebarProvider` → `AppSidebar` + `Editor`.

`Editor` is a column: `EditorHeader`, then a row of `EditorCanvas` (flex) and `EditorToolbar` (`w-96`). Toolbar tabs: Edit, Colors, Surface, Layers, Export. Each tab (except Export) includes `PreviewSection`.

Panels: `EditPanel` (selected layer), `ColorsPanel` (background palettes + picker), `SurfacePanel` (shape, noise), `LayersPanel` (stack, add/reorder), `ExportPanel` (format, sizes, download).

Canvas: `DottedBackground` → scaled icon (`CanvasIconShape` grid, noise overlay, `LayerRenderer` per layer) → `CanvasControls`.

## Brand

Name, tagline, descriptions, support text, author and the logo path come from `brandManifest.json` through `@/constants/brand`. The wordmark is the name in text; the logo image is `brand.logo.icon`.

### Favicon and share card

- Favicon: the leaf mark only, cut from `public/Pico-icon.png`, transparent, no glow. Green on light browser UI, pale leaf on dark UI (same shape, recoloured for contrast). The apple touch icon is the full green logo, 180px, opaque.
- Share card (1200×630): dark background with a soft green glow, logo and "Pico" in Afacad, the tagline with "Icons with Ease" in the primary green, one supporting line, and a green domain strip. The signature visual is the icon as a stack of layers, with an iOS squircle, an Android circle and a small squircle preview. Source: `scripts/share-card/card.html`.

## Principles

- One green accent on neutral greys; everything else is a token.
- Dark first; every screen works in light.
- Chrome stays quiet so the icon on the canvas is the focus.
- Icon-only buttons carry an `aria-label`.

## Component size

The rule is in [RULES.md](./RULES.md): UI component files stay at or under 120 lines.
