# app-icon — reference

Read on demand from SKILL.md. Nothing here loads with the skill.

## Which file is for what

| File | Read by | Used for |
|---|---|---|
| `apple-touch-icon-dark.png` 180 | iOS / iPadOS Safari (`<link rel="apple-touch-icon">`), macOS Safari "Add to Dock" | the home-screen tile; the Dock icon from Safari |
| `icon-192.png` | Android Chrome (manifest) | the launcher icon after Add to Home screen |
| `icon-512.png` | Android Chrome; Chrome / Edge "Install app" on desktop (manifest) | splash screen, install dialog, Dock / taskbar icon |
| `icon-512-maskable.png` | Android (manifest, `purpose: maskable`) | the launcher crops icons to its own shape; the mark sits in the middle 50 % so the crop never cuts it |
| `favicon.svg` | every browser tab (`<link rel="icon">`) | the tab icon; ships with a scheme `<style>` (#0E0E11 / #FFFFFF) so it reads on both tab colours |
| `og/<app>.png` 1200 × 630 | link-preview crawlers | the share card |

iPhone-only users need only the 180. The rest cost nothing — `pnpm icons` derives them all from the one SVG.

## macOS Dock

- **Safari (Sonoma +):** File → Add to Dock. Uses the 180 and `apple-mobile-web-app-title`, rounds it to the macOS shape, opens in its own window with its own cookies (sign in once inside it).
- **Chrome / Edge:** install button in the address bar, or ⋮ → Cast, Save and Share → Install page as app. Uses the manifest 512 + `display: standalone`; the app lands in Applications.
- **Caveat:** Chrome on Mac may show a plain `any` icon as a square tile. Fix: give the maskable 512 `"purpose": "any maskable"` so Chrome crops it to the macOS shape.

## Running a round with the user

- Land the pick by the **exact row name** the user gives (or the name printed under the screenshot). Never a neighbour.
- **Add rows below; never remove** a row the user reacted to. Five or six new rows per round.
- **Render every new row and look at it before publishing** — `sharp` contact sheet (no server), or Playwright via one self-closing server. Broken vectors never reach the page.
- The review page's heading is set in a system face. **No embedded fonts** — the icons are outlined paths.
- Redo = the SAME artifact url. Rejected rows stay in the folder, off the page.

## Rejections (they stay rejected)

1. A brand mark reused as the icon — lazy; each app's icon is drawn. (Mirror, 2026-10-14)
2. Tiles with no current, no ramp, no refs, no paths, nothing verified. (Mirror v1)
3. Icon-gallery plates for app icons — an app icon is judged as a tile, on its ground, beside the family. (Mirror v2)
4. A fade is not a reflection. A blend means liquid/marbled ink at full strength. (Mirror, round five)
5. Only the reflection reflects: an effect goes on the reflected line, never the top line.
6. "Stretch" = take the form (mark + reflection as one group) and stretch it to fill the square. Fitting at natural proportion is not stretching; pulling only the top letter wide is not stretching.
7. The Light stretched-fill rows (Mirror v10) rendered broken — check the vectors before reuse.

## Precedents

- **Mirror App Icon** — https://claude.ai/artifact/Rb9UYXvfDmzV9Q115HtosQ (v10). Pick: `glitch-0`. Builder + every row in `kol-mirror/_tmp/2026-10-14-app-icon-proposals/`.
- **FXR App Icons** — https://claude.ai/artifact/6BiVXVBe8nGUts3mv5PPtu. Pick: `fxr-glitch-split`.
- **R2B2 app icon** — https://claude.ai/artifact/6dy8jnSynwzcW891ERqHXa (Design canvas, tiles at 160/60/40). Pick: "f", Wide Dark plain.
- Metadata shape: `kol-fxr/.kol/llm-plan/11-home-screen-app.md`, `25-the-front-door.md`. Generator: `kol-mirror/scripts/generate-icons.mjs`.
