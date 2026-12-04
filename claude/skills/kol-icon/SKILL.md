---
name: kol-icon
description: Work icons to the KOL icon spec without moving them anywhere — pull SVGs (Figma nodes, files or pasted code), clean them (currentColor, strip export junk, normalise names), check them against the spec (24 grid, 1.5 stroke, 18–20 keyline fit, centring, collisions with kol-icon-set), and stage the result in a local folder plus a review artifact. Never writes to kol-ds-ui. Use on /kol-icon, or when the user wants icons carved, cleaned or keyline-checked for review. Moving reviewed icons into the design system is a separate step (/lobby-icon), only on the user's word.
---

# kol-icon

The icon **work**, with no hand-off. `/lobby-icon` cleans an icon *and* drops it into kol-icon-set; this skill stops after the cleaning and checking, so the user reviews first. Nothing here writes to `~/dev/projects/kol-ds-ui`.

## Input

- **Figma nodes**: a node, frame or section link. Export each icon with `use_figma`: `await node.exportAsync({ format: 'SVG_STRING' })`, one call for the batch. Load `figma:figma-use` first.
- **Files**: a path to SVGs.
- **Pasted SVG**: raw `<svg>…</svg>`.

The user may name the batch and the icon names. Otherwise use the source names, normalised.

## Output

- `<repo>/_local/tmp/NNN-icons-<batch>/`: one cleaned `<name>.svg` per icon, plus `report.md` (one line per icon: name, flags). Gitignore `_local/` first if the repo does not already.
- A **review artifact**: every icon on the 24 grid with the keyline square and circle overlaid, at 24 and 96 px, light and dark, flags shown under each. Where the icon came from a reference, show the reference beside it.
  **Built with the app-icon builder, never drawn by hand** (his ruling 2026-10-30, the lock pair: *"find /app-icon skill, use that artifact instead"*, then *"save the artifact for icons in DS skill"*): write a spec like `example-spec.json` in this folder — `"glyphs": true`, candidates as absolute paths to the set's SVGs or the cleaned files, `sizes { big: 96, ramp: [16, 20, 24, 32, 48], ref: 24 }`, one row per icon with its note — and run `node ~/.claude/skills/app-icon/bin/propose.cjs spec.json <outdir>` → `preview.html` (look at it) and `artifact.html` (publish it; a redo = the same url). `example.html` here is the approved lock-pair page as built. Two states of one icon = two rows, nothing else. The guides are solid magenta on light, yellow on dark. The 2026-08-09 hand-built page is kept as `legacy-2026-08-09-*` for the record only. Precedent: https://claude.ai/artifact/DmzGBep2pcarV98PoB8nj4

## Clean pipeline (in order)

1. **Strip export junk.** Remove `<defs>`, unwrap Figma's `<g clip-path>`, drop `<title>`, `id=`, `data-*` and the white clip `<rect>`.
2. **currentColor.** Every stroke or fill colour becomes `currentColor`. Keep a deliberate `fill="none"`.
3. **viewBox** `0 0 24 24`. A different box is flagged, never silently rescaled.
4. **Name.** Strip frame prefixes and export counters (` 1`), kebab-case, lowercase, standalone name (`chart-line`, not `lucide-chart-line`).

## Checks (report every one; never fix geometry silently)

| Check | Pass | Flag |
|---|---|---|
| Stroke weight | `stroke-width="1.5"` on every stroked path | missing (renders at 1.0) or other weight. Adding a missing `1.5` is allowed; changing an explicit weight is not, flag it. |
| Expanded stroke | linework is a real `stroke` | outline drawn as fill: flag "expanded" |
| Keyline fit | artwork bounds 18–20 on the 24 grid | under 14.5: "undersized" (unless a compact glyph: chevron, caret, transport, sized 10–12 on purpose); 24: "full-bleed" |
| Centring | centroid within 1.5 of (12, 12) | off-centre, unless visibly optical (bulb, cup): mark "optical?" |
| Collision | name not in kol-icon-set | name exists in `~/dev/projects/kol-ds-ui/packages/icons/src/kol-icon-set-*/`: flag, read-only check |

Measure bounds and centroid from the exported geometry (Figma `absoluteRenderBounds` relative to the icon frame, or path bounds from the SVG). Do not eyeball.

## Dedupe against the set (before anything else)

Check every icon against kol-icon-set **by drawing, not only by name** (source names are often `Property 358`): render the set as a contact sheet and compare. A duplicate of the set, or a repeat inside the batch, never reaches the artifact; list them in the folder (`classify.py` / `dedup.md`) with the set icon each one matches. (User, 2026-10-31: *"I dont want to review duplicates in the artifact."*)

## Fit to the keyline (the default, not an extra)

After cleaning and checking, fit every icon (user, 2026-10-31: *"that is what /kol-icon should do"*). Geometry bounds without stroke → scale about the centre so the outer extent is **18 when near-square (aspect 0.9–1.1), 20 otherwise**, centre on (12, 12), and every stroke renders at **1.5** (`stroke-width = 1.5 / scale` inside the scaling group). An expanded outline is scaled only and flagged: its weight needs a redraw. Script: `fit-template.html` here (put one `<div data-n>` per cleaned SVG at `<!--CELLS-->`, serve it task-scoped, read `window.F`). Write `fitted/<name>.svg` beside `svg/<name>.svg`; the artifact shows **current (as exported) beside fitted**.

## Review controls

The artifact carries **Keep · Reject · comment** per icon, saved to the artifact db (`picks/<name>`, declare `capabilities: {db:{}, user:{}}`), so the review comes back as data. Precedent: https://claude.ai/artifact/Vwzhoa5K5HKZaD1TqmhAw2

## Rules

- **Never writes to kol-ds-ui.** The collision check reads it, nothing more. Moving icons there is `/lobby-icon`, on the user's word only.
- **Fits, never redraws.** Scaling, centring and stroke weight are the fit above; anything a fit cannot solve (expanded outlines, wrong drawing) is flagged for a Figma fix.
- **Never deletes.** A replaced batch moves to `_local/retired/NNN-<what>/`.
- Report: the folder path, the artifact link, and the count of icons that pass vs are flagged. The detail lives in `report.md` and the artifact.

## Set rules

His rules for the icon set (2026-11-20, the workshop 2026-11-21; the full text is in kol-ds-ui `docs/documentation/02-icons/02-loader.md`, Rules and The workshop):

- **The set's own drawing wins.** An incoming icon that matches one in the set is dropped, never a replacement.
- **Base and modifier, in the workshop.** An icon is a base, or a base with a modifier. One base exists once; every turned, flipped, mirrored or badged version is made from it, never drawn again (*"ruler and ruler at 45, or pen and pen flipped share pen base"*). The bases and their live settings (shown or hidden parts, stroke, fill or both, dash, cap, corner radius, turn) are built ONLY in the Figma workshop file `iconset--kol-ds-ui` (`Lud0oSRKPTyHvT9MDVIczN`), laid out as his atlas set: `Icon/<Name>/base` and a set `Icon/<Name>` with `modifier=` variants. Code (`packages/icons/`, one flat file per icon, corners baked) and the library file (`n48kE2bJtrFjl7wxst30xH`, flat components updated in place) receive the finished icons exported from it; no composing in code. A second name for one drawing goes in `packages/icons/src/aliases.json`, never a second file. Names: base word first, then the modifier (`file-search`).
- **Building in the iconset file: read the system first.** Before building or changing any icon, part, form or base in `iconset--kol-ds-ui`, read `~/.claude/skills/kol-figma/ICON-FORMS.md` and `ICONS.md` beside it (part › form › base › build output › category) and build exactly that way.
- **Line icons are live 1.5 strokes on the 24 grid.** A solid source is redrawn or rejected, never scaled in and called fitted. A solid icon is a named solid cut (`-solid`).
- **Variants share a base.** One name, solid is its variant: the plain name is the line drawing, `variant="solid"` draws the solid, `-solid` is only storage.
- **A review shows the source and the fitted redraw side by side on the keylines.** Words do not stand in for it.
- **Never say "filled outlines".** Say solid, or line drawing.
- Gates in kol-ds-ui: `pnpm validate:icon-duplicates` and `pnpm validate:icon-fills`.
