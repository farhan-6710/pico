# Tasks — Pico

`[x]` done · `[ ]` to do. Product: [PRD](./PRD.md) · Structure: [ARCHITECTURE](./ARCHITECTURE.md).

## Done

- [x] Landing page (header, hero, features, how it works, gallery, supporter wall, footer) and motion
- [x] Layered editor: canvas, Edit, Colors, Surface, Layers and Export panels, live preview, undo and redo
- [x] PNG and JPG export, single size, iOS or Android pack as ZIP
- [x] Persistence in `localStorage`, light and dark theme
- [x] Accessibility pass: aria-labels, `next/image` with dimensions
- [x] Help and Settings placeholder pages, mobile "coming soon" overlay for the editor
- [x] Renamed from IconCraft to Pico
- [x] Brand manifest wired through the app and metadata
- [x] Docs moved to the shared pattern (`CLAUDE.md`, `docs/`)
- [x] Brand manifest moved to `brand_manifest.ts`; `typecheck` script and Claude guardrails (`.claude/settings.json`, Stop hook) added

- [x] Favicons from the logo mark (light, dark, apple touch, `.ico`), share card, full metadata, JSON-LD, `robots.ts`, `sitemap.ts`, `bun run share-card`

## Needs the owner

- [ ] After deploy, paste https://pico-teal.vercel.app/ into WhatsApp and into https://www.opengraph.xyz to check the preview card. WhatsApp caches previews, so a changed card can need a new URL or a wait.

- [ ] Confirm the donation link `https://buymeacoffee.com/picons` is right. The supporter wall used the generic `https://buymeacoffee.com`; both now use the manifest value.
- [ ] Confirm the author link and name in the footer
- [ ] Decide what to do with `components/home/layout.tsx`: it exports metadata but no route uses it
- [ ] Decide whether to keep or delete the shadcn demo files `components/component-example.tsx` and `components/example.tsx` (no route imports them)

## Later

- [ ] Split UI files over 120 lines: `EditPanel`, `ExportPanel`, `LayersPanel`, `EditorToolbar`, `EditorHeader`, `PreviewSection`, `SurfacePanel`, `ColorsPanel`, `CanvasControls`, `HeroSection`, `SupporterWall`, `PreviewGallery`, `Header`, `text-effect`
- [ ] Split `lib/stores/editor-store.ts` (339 lines) and `lib/utils/export.ts` (187 lines) if they grow
- [ ] Tests (none today)
- [ ] Remove the unused `Geist` and `Geist_Mono` font loads in `app/layout.tsx`, or use them (only Afacad is applied)
- [ ] Hard-coded colours remain in `styles/landingPage.css` (`.main_button` greens); move to tokens if the accent changes
- [ ] `SupportCard` in the supporter wall gets `buttonAction={() => {}}` (a no-op prop); the card itself opens `brand.support.url`
- [ ] `/help` and `/settings` pages, working Projects and Templates
- [ ] Decide on `WaitlistForm`: it is not used by any page and posts to a hard-coded Google Apps Script URL. The supporter list is static data in `SupporterWall.tsx`
- [ ] Landing copy (features, how it works, gallery headings such as "Beautiful Results") is marketing text that is not in the manifest
