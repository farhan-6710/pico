# Product Requirements — Pico

Browser-based app icon editor. Compose layers on a canvas, preview the iOS squircle and Android circle shapes, and export PNG or JPG at one or many sizes. Early beta, no sign-up, no backend. Brand copy (name, tagline, descriptions) is in [`brandManifest.json`](../brandManifest.json).

## Users

| User | Entry | Needs |
| --- | --- | --- |
| Visitor | `/` | Understand the product, open the editor, support the project |
| Icon maker | `/editor` (desktop only, `lg` and up) | Build an icon from layers and export it |

## Requirements

**Editor.** Layers of type SVG, image, shape and text, each with transform, opacity, blend mode, visibility and lock. Reorder, duplicate, remove. Background colour and palettes, icon shape (iOS squircle or Android circle), optional noise overlay. Canvas is a fixed 800px surface with zoom 10% to 300%, pan and grid. Undo and redo with Cmd/Ctrl+Z and Shift+Z.

**Preview.** A live preview of the icon sits in each toolbar tab except Export.

**Export.** PNG or JPG, one size or several (1024, 256, 192, 180, 128, 120, 60). Several sizes download as one ZIP. Export runs in the browser.

**Persistence.** The project is saved in `localStorage` under the key in the brand manifest (`storage.editorKey`). There is no account and no server.

**Landing.** Hero, features, how it works, preview gallery, supporter wall and footer. The supporter wall reads a static list in `SupporterWall.tsx`. `WaitlistForm` posts an email to an external Google Apps Script URL, but no page renders it today.

**Placeholders.** `/help` and `/settings` are "coming soon" pages. Sidebar items Projects and Templates link to `/`.

## Out of scope today

Accounts, cloud sync, multiple projects, collaboration, a mobile editor. See [TASKS.md](./TASKS.md).
