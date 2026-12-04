---
name: app-icon
description: Propose, pick and land a KOL app's home-screen icon (apple-touch-icon), favicon, manifest and share metadata — the family's real assets for comparison, candidates as tiles in light and dark panes with current · proposed · size ramp · refs and paths, a verified review artifact, then one SVG → PNGs + OG via sharp and the head tags, and the identity glyph ticketed to the DS. Use for "/app-icon", "touch icon", "home-screen icon", "app icon for <app>", "favicon", "add to home screen / Dock", or icon / manifest / share-card work on a kol-* app.
---

# app-icon

The source of truth for every KOL app's mark. `assets/<app>/` holds each app's three files —
`favicon.svg` and `identity.svg` in `currentColor`, `touch-icon.svg` on its ground. A new or changed
icon is drawn here, landed in the app, and saved back here.

Files: `assets/` · `example.html` (the review page's structure, circles for marks) · `family.json` (the row on the home screen) · `bin/lettering.cjs` (font → glyph,
tile, favicon, effects) · `bin/propose.cjs` (the review page) · `reference.md` (which file is for
what, macOS Dock, the round protocol, rejections, precedents — read it before step 1).

## The rule — canon `kol-ds-ui/docs/documentation/02-icons/05-app-icons.md`

- Mark in the **middle 60 %** of a 24 grid: `translate(4.8 4.8) scale(0.6)`.
- Ground `#121215`, opaque. The **dark** tile is the one linked (iOS greys a light ground).
- Favicon: the glyph alone, `currentColor`; the app adds the scheme `<style>`.
- Identity glyph: the favicon's paths at the set keyline, `translate(3 3) scale(0.75)`.

## The round

1. **Read** `reference.md`, the app's current mark, and `assets/` for the family. **Ask the user one question:**
   is the app's full name its own wordmark, with the icon as its reduction (Monitor: MONITOR → MON)? If yes, the
   share image and the boot loader use the word, set as real type (the font's own widths and kerning, never
   per-letter columns), and only the small sizes use the mark.
2. **Draw** in `<repo>/_local/tmp/NNN-app-icon-proposals/make.cjs` with `bin/lettering.cjs`
   (fonts `~/Library/Fonts/PPRightGrotesk-*.otf`; opentype.js borrowed from a sibling). Mirror's
   `make.cjs` is the reference generator (`kol-mirror/_tmp/2026-10-14-app-icon-proposals/`). Five or six rows.
3. **Build** `node ~/.claude/skills/app-icon/bin/propose.cjs spec.json .` → `preview.html`,
   `artifact.html`, one SVG per row — the shape in `example.html`. **Set icons, not app tiles** (the lock pair, 2026-10-30 — the user: *"adjust it so it works for this purpose"*): `"glyphs": true` in the spec drops the home-screen row, the tile radius and the 60 % box, prints the stroke ramp instead of the tile facts and says "set refs" for the refs column; candidates are the set's SVGs by absolute path, `sizes` `{ big: 96, ramp: [16, 20, 24, 32, 48], ref: 24 }`. A wordmark round (step 1's yes) goes on the
   same page: `spec.wordmarks` = `[{ id, note, svg, path, og, ogPath }]` renders each as the loader on both grounds
   and the share card (`kol-mirror/_tmp/2026-10-22-wordmark-proposals/` is the reference). Never a PNG sheet.
4. **Verify** every new row rendered, then publish (`<App> App Icon`; a redo = the same url).
5. **Wait** for the pick — by row name.
6. **Land** in the app:
   - `public/touch-icons/apple-touch-icon-dark.svg` = the picked tile; the old one to `_local/retired/NNN-app-icon-before/`.
   - Favicon = the glyph + the scheme `<style>`.
   - `scripts/generate-icons.mjs` (copy Mirror's, sharp devDependency, `pnpm icons`) → 180 / 192 / 512 / maskable 512 / OG.
   - `manifest.webmanifest` and the head tags as in `kol-fxr/.kol/llm-plan/11` + `25`.
7. **Save back** `favicon.svg`, `identity.svg`, `touch-icon.svg` to `assets/<app>/`; add the app to `family.json` if new.
8. **Ticket** `identity/<app>.svg` to kol-ds-ui's lobby with the file attached (`/lobby-icon` shape).
9. **Tell the user** iOS caches web clips: remove and re-add the app to see it.
