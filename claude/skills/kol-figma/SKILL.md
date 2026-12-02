---
name: kol-figma
description: The KOL Figma protocol — how the KOL library (❖ library--kol-ds-ui, n48kE2bJtrFjl7wxst30xH) and any KOL Figma file is structured and built from the code — chapters and pages, masters vs instance pages, screens as slotted layout instances, measuring from live code, bindings, Code Connect, naming, fonts, trash, audit. Load BEFORE the first Figma write (use_figma, building a page, a component, a screen), on /kol-figma, and as step 0 of every kol-figma-agent run.
---

# kol-figma — the protocol

The code is the only source (kol-ds-ui ARCHITECTURE §2): values flow code → Figma, never back. Figma work measures and rebuilds; it never designs or draws by eye. Figma work runs on the **kol-figma-agent in the background** — the main thread briefs it, never builds in Figma itself.

## Laws

`LAW.md` beside this file is the source (one line per rule, his words); this list mirrors it, and `scripts/audit.js` fails on each one (rule name in brackets).

1. Clip content ON on every float master and every screen frame [`clip-off`].
2. A shell's header, body and footer are SLOTS, never frames [`frame-not-slot`].
3. A repeated part (header, footer, the selected line) is a component instance, never a frame of loose layers [`not-instance-part`].
4. Every row is a LabeledControl around a bare control; never a text label beside a control [`raw-label`].
5. Rails are 264 and 360 wide, nothing else; NavRail's 72 collapse is exempt [`rail-width`].
6. No unnamed `Frame`, no empty frames, no spacer frames; gaps do spacing [`unnamed-frame`, `empty-frame`, `spacer-frame`].
7. A property with two options is a boolean toggle, never a variant list [`two-value-variant`].
8. Folded is the open tree with body and footer hidden, never a separate drawing [`folded-tree`].
9. Chevrons bind the chevron variable (`size/float/chev-*`, 12 at sm and md) [`chevron-size`].
10. No Tailwind class names as layer names (`min-w-0`, `flex-1` …) [`tailwind-name`].

## 0. Before the first call

| What | How |
|---|---|
| Figma skills | load `figma:figma-use` (+ `figma:figma-generate-library` for components/variables) before the first `use_figma`; pass `skillNames` on every call |
| The estate | read `docs/operations/10-figma/01-file-setup.md` (kol-ds-ui) FIRST — every file in the folder, its key, what it holds; then the target file's page list (`get_metadata` with no node). Never answer "partly" about what exists |
| Session | `create_session` once with the file key; its UUID on every Figma call |
| The plan | the plan the brief names (`.kol/llm-context/plan-*.md`); read its W whole |
| Journal | the playbook the brief names — one entry per finished item, real `date` time |
| Pipeline | `_tmp/figma/` in kol-ds-ui: `spec.py` (measured DOM → spec with variable/style names), `build.js` (builder), `compose.py`, `probe-module/probe.js` (copy into `showcase/node_modules/.kol-figma-probe/`, import with `?v=Date.now()`) |
| Tokens | `node scripts/figma-tokens.mjs` → `_tmp/figma/tokens.json` |
| Code Connect | `figma/<Name>.figma.js` + `figma/figma.config.json`; publish: `cd figma && set -a && . ../.env && set +a && ../node_modules/.bin/figma connect publish --config figma.config.json < /dev/null` |

## 1. The library's structure

| Chapter | Page (id) | Holds |
|---|---|---|
| Cover | 0:1 | his — untouched |
| `---` | 357:33962 | divider |
| ➤　Library | ↳ Atoms (309:88) | atom masters — his hand-finished template (2026-11-07) |
| | ↳ Molecules (1103:28123) | molecule masters |
| | ↳ Organisms (1103:28124) | organism masters |
| | ↳ Modules (1103:28125) | **modules** — layouts with slots, app shells with slots, their phone variants |
| | ↳ Identity (1232:89) | the identity marks |
| | ↳ Iconset (29:2) | every icon master |
| | ↳ Utilities (1218:87) | masters whose code lives in `utilities/` (Tooltip, PopoverPanel, ProsePreview) — the tier outside the ladder |
| ➤　Styles | ↳ Colors · ↳ Typography · ↳ Spacing + sizes · ↳ Radius + effects (1453:66451–54) | variables and styles, v4-style doc frames, one short frame per topic |
| ➤　Collection | ↳ Sets (332:114) | one tile per set |
| ➤　Apps | ↳ Studio (908:27756) · ↳ Catalog--note--need--work (908:27760) | waiting to leave for layout--kol-ds-ui |
| `---` then | _trash (1544:1773) | retired, `_`-prefixed |
| (other file) | `❖ library--util` (l0tvnukIzRz2TzVCfmJhav) | **the utility library** (his ruling 2026-11-18: "from now on we use this file for utility"): doc-frame parts (Header, Footer, Annotation, Track), keyline guides. Published and switched on in every file of the org. The library's old `_util` page (1138:87) was cut out into it. Every KOL Figma file takes its doc furniture from here: never a local `_util` page, never a local copy of a doc part |

Dividers are pages named `---`. Screens never live here — they live in the family files (docs/operations/10-figma/01-file-setup.md).

- Variables: `color` (Light · Dark, ladders resolved — an alias can't change alpha) · `primitives` · `opacity` · `spacing` · `radius` · `size` (incl. `bp/*`) · `type` (`font/*`; Right Grotesk · Schibsted modes) · `breakpoint` (Phone · Tablet · Desktop) · `ui-font` · `tone/border` (the transparent 1px every control draws) · `glass/dark` · `glass/light` · `float/well`. Styles: text `mono/ helper/ sans/ prose/ doc/ card/ table/ float/`, effects `shadow/*` · `glass/*-s|m`.
- **Masters live ONLY on Atoms, Molecules, Organisms, Modules, Utilities, Iconset (and styles/variables on Foundations).** Tier = the code tier in `docs/documentation/03-components/01-inventory.md`; app parts by size. Each tier page: one SECTION per family, laid out per the Master-page layout law (§5). Placeholders go to Not yet drawn, never onto a tier page. Every other page holds linked instances — never a loose copy, never a detached instance, never a component.
- A new chapter or page follows the naming rule (§5) and goes where the showcase puts the same thing; the library mirrors the showcase.

## 2. Building a master

1. Read the source (JSX + CSS): props, variants, classes.
2. **Measure it live** — render every variant (probe through the showcase, or the app route) on a task-scoped Vite (free port ≥ 5291, note the PID, kill exactly it), light AND dark: boxes, padding, gap, radius, borders all sides, pseudo-elements, colours.
3. Convert with `spec.py`: colours bind a variable in both modes; type binds a text style or its family to `font/*`.
4. **No wrapper frames (LAW, 2026-11-08).** A frame exists only where the code renders an element with its own box (layout, padding, gap, fill, border, radius). The component's top frame IS the code's root element — never a frame around it. Never wrap an instance, text or icon in a frame to position, size or clip it; use the parent's auto-layout, absolute position, or the instance's own properties. Before closing, the layer tree must match the DOM tree element-for-element; an extra frame is a defect, same as a wrong colour. *"its so annoying and time consuming to fix.. even components in figma are wrapped in extra useless divs."*
   Build: auto-layout, hug/fill/fixed as the code sizes it, every fill/stroke/gap/padding/radius bound where a token exists; transparent borders bind `tone/border`; icons are instances from Iconset, never redrawn.
5. Component set: property names and values = the code's props (`variant` is the only word for a look; a family-prefixed name — MenuFilter, never FilterMenu); main label is a `label` TEXT property; text that a screen must change is a TEXT property.
6. `figma/<Name>.figma.js`, publish Code Connect.
7. A code change to a look/API lands here **the same turn** — nothing syncs by itself.

## 3. Screens — always a layout instance with slots

- **A screen is an instance of its layout master** — AppShell, AppStudio, ShellLayout, PageShell, SiteLayout, WebsiteLayout, FloatLayout… — with the page's content placed in the **slots**. Chrome (nav Rail, top bar, inspector, footer) is never placed by hand.
- **A layout with no master yet gets its slotted master FIRST**, on ↳ Modules, measured from the code: one slot per region, every Rail state as a variant, a phone variant. Then the screens.
- **An app is drawn whole**: one screen per route, its index/home pages included, in its section on ↳ Apps.
- Screen content is measured against the live route at the frame size (1600 × 1080 unless the brief says else): key boxes within ±4 px — positions come from the DOM, never from a screenshot.
- A view that is bare in code (full screen, own chrome) is a screen built from its parts' instances, still no loose copies.
- **A screen with a source design frame (an exploration he handed over) answers to THAT frame** — code and Figma both. It closes on a side-by-side: the source frame, the live route, the Figma screen, at the same size (2026-11-04: *"not when I spoonfed you the views you should have done"*).
- **Never repeat master sample text on a screen.** Every row, card and label carries the app's real content; a master without a text property for it gets one first.
- **A page is screened at its full height** (1600 × its live scrollHeight), never cropped to 1080; each overlay state is its own screen. A multi-page app gets one screen per route/tab.
- **Only views go in an app's section** — an app's own index pages (home lists, group pages) are not screens unless the brief names them.
- **Set tiles follow their sibling set tiles** on ↳ Sets — the set as the showcase mounts it, never a random sample per family.

## 4. Fonts

- `use_figma` cannot load PP Right Grotesk. Before editing/moving RG text: `setExplicitVariableModeForCollection(type, Schibsted)` on source + target page, load Schibsted Grotesk + Noto fallbacks, edit, then `clearExplicitVariableModeForCollection`. Nodes pinning RG mode: record, switch, restore. Bind font family only (style variables don't survive the swap); never put a node he set by hand (e.g. Narrow Dark) under the swap.
- Float type is Inter + JetBrains Mono.
- **Never mention Right Grotesk in a report** — not as a gap, a limit or a skipped item. Handle it per the line above and say nothing.

## 5. Naming and canvas

- Pages: `Cover` · `---` divider (a page named `---`) · `➤　Chapter` · `　　↳　page` (U+3000: two before ↳, one after; one after ➤). Utility pages (`_source`, `_trash`) after a divider, no arrow.
- **Every canvas is #1E1E1E**, new pages included.
- **Dark first.** Every screen and section is set to the Dark mode of `color`; a light frame exists only as a named light state beside its dark twin. Captures are taken dark. 2026-11-05: *"everything is set in light mode. we ar dark mode first."*
- **A Cover is the library-util `Cover`, never a drawing of mine.** The `Cover` page holds one instance of the `Cover` set from `❖ library--util` with its `type`, `title`, `subtitle` and `date` filled in, set as the file's thumbnail (§ 5a). No agent designs, restyles or replaces a cover beyond that instance. Was "Covers are his, leave the page empty" (2026-11-04, an agent's cover cost him a redo: *"all for super bad Cover"*); changed 2026-11-21 once the `Cover` component existed, after an empty Cover page was handed over: *"I just see you didnt even put in thumbnail cover ?"*
- **Few pages, things seen together.** An instance file puts related families on one page in numbered sections, not a page each; split a page only when it would pass ~10 sections. *"13 pages … really??? its often better to see things together."*
- **Numbered or indexed.** Instance-file pages carry their sequence in the name (`01　Controls`), or the file opens on a contents page whose numbered titles link to each page. Never make him count pages.
- **No filler cards.** A card shows the real thing it is about; no meta text ("8 parts · 8 linked instances…"), no sample of random parts to fill a family. If a family has nothing to show, it gets no card.
- **File names:** `❖` marks a published library and nothing else (`❖ library--kol-ds-ui`). Every other file is `<what>--<repo>` with no mark (`float--kol-ds-ui`). User, 2026-11-04.
- Retiring: move to `_trash` AND prefix the name `_` (or `.`) in the same call, or it still publishes. A page can be removed by script (`page.remove()` after switching to another page; verified 2026-11-04) — only on his word.

- **Master-page layout (his ruling 2026-11-07):** family SECTIONS sit side by side left → right on the page (top-aligned, 200 apart, from 0,0); INSIDE a section the doc frames stack DOWN (80 pad, 200 apart). One family section holds doc frames directly — never a section per component. No _Section label, no In use unless the composition isn't obvious (layouts, Rails).
- **The doc frame (his rule 2026-11-21, reference library--atlas `763:3176`; FigmaDocFrameRule).** Every doc frame is this tree and nothing else:

  ```
  <doc frame>   vertical, hug / hug (min width 1600 in the KOL library), counter axis centred, fill surface/primary, clip on
    Header      library-util instance, fills the width (breadcrumb, name, one line, one showcase link)
    Wrapper     vertical, padding 24 all round, hug / hug, no fill, no stroke: it only gives air
      Specimen  vertical, gap 40, hug / hug
        <masters>
        Annotation  library-util instance, ignore auto layout ON, constraints centre / top, centred on the masters' layer at y 0
    Footer      library-util instance, fills the width
  ```

  1. **One layer holds the masters, never two.** A component with variants: the component SET is that layer, with padding 64 all round, gap 64, fill `doc/section`, dashed stroke `doc/annotation` (1, centre, dash 10 / 5, radius 4), clip on; Specimen has no padding and no fill. Several separate components: there is no set, so **Specimen** carries padding 64, the gap, the fill and the dashed stroke instead.
  2. **The annotation floats.** Its master is 64 tall with 16 on top, exactly the masters' layer's top padding, so the bubble sits 16 under the header and the connector ends on the first master. It takes no space in the layout.
  3. **No `Grid`, no `Column`** layer, ever: they wrap masters into rows or stack one label on one master and do nothing.
  4. **Nothing shows as hex.** Every doc colour is a variable in a small `doc` collection hidden from publishing (`doc/annotation`, `doc/section`, and in library-util the keyline colours), one per colour, never one per role.
  5. **Sections** take `doc/section` as their fill and carry no stroke.

  The audit fails `doc-grid-column`, `doc-annotation-in-layout` and `doc-raw-colour`. This replaces "Specimen (labels in auto-layout)" (2026-11-28).

## 5a. Setting up or tidying a file — the checklist

Run this whole list whenever a KOL Figma file is created, filled for the first time, or handed over as "structured". A file is not set up until every row is true. (Written 2026-11-21 after the iconset file was filled with loose page names, a local `_parts` page, split review pages and an empty Cover: *"do you need a skill to setup figma files? structure components conventions?"*)

| # | What | How it is checked |
|---|---|---|
| 1 | **File name** `<what>--<repo>`, `❖` only on a published library | read `figma.root.name` |
| 2 | **Page list** in this order: `Cover`, `---`, `➤　Chapter`, `　　↳　page` …, `---`, utility pages (`_source`, `_trash`). U+3000 spaces. No `Page 1`, no bare names | `figma.root.children.map(p => p.name)` |
| 3 | **Few pages.** What he reviews together sits on one page as sections side by side; never a page per set or per category. Ask "would he have to open two pages to review one thing?" | count pages against sections |
| 4 | **Cover**: one instance of library-util `Cover` (key `8cbf3798e60a5f8f0f474ab6f36762c603d8e4b4`; `type` Library, Project, Collection, Archive, Template or Assets; `title`, `subtitle` = the file name, `date` today), placed inside a plain 1920 by 1080 frame named `Cover` at 0, 0 (Figma offers "Set as thumbnail" on a frame, not on an instance). **Setting the thumbnail is his click**: the connection refuses `setFileThumbnailNodeAsync`, and he said "ill just set it just place it" (2026-11-21). Place it and say it is ready to set | the frame holds the instance |
| 5 | **Doc parts come from library-util** (`l0tvnukIzRz2TzVCfmJhav`): `Header` `fd888f7af9317916e6fa754086c9762c3b40a85b`, `Footer` `004b1991d923a5c4aed32cd2019b89ba9ef7aee9`, `Annotation` `c97fb2f4432119130cd005d37b5ec38722562c70`, `KeylineGuide` `827177184bc7a2c38d51a0e32066ff3c30042ba8`, plus `Section label`, `Track`, the row and card parts. No `_util` or `_parts` page, no local copy. A part library-util lacks is plain layers (a text label is a text layer), never a local component, and is named to him | 0 local components named like a util part outside `_trash` |
| 6 | **Library-util parts read on a dark ground**: the section or frame holding them is set to the `theme` collection's Dark mode, or their text is dark on dark | look at one header |
| 7 | **Every canvas #1E1E1E** | `page.backgrounds` on every page |
| 8 | **Variables as a system**: one collection per thing that switches (size, corner set …), named for what it holds, modes for the values. Never a loose variable added one at a time, never a variable with no use (a color the export bakes anyway) | list collections, modes and variables |
| 9 | **Real size.** Everything laid out at the size it is used (icons at 24 or 12). An enlarged copy for my own look is temporary and removed in the same step; he is never pointed at one | 0 `_tmp` nodes left |
| 10 | **Retired things** in `_trash` with the `_` prefix; empty pages removed | no stray pages, no un-prefixed trash |
| 11 | **Look before handing over**: every family or section is looked at for the right shape, not only measured | one look per batch |

## 6. Laws

- Icons take `oq-*`, never `fg-*`. No border the code doesn't draw. No visual extras.
- **No wrapper frames** — a layer only where the code has an element (§2.4). Fixing an existing master includes flattening its useless wrappers.
- **Clip content ON (LAW, 2026-11-12)** on every float master and every screen frame, no exceptions. A frame's clip cuts its children, never its own drop shadow, so a float keeps its shadow. *"WHY IS CLIP CONTENT NOT FUCKIGN ON!!!!"*: a pass that switched clip off "for the shadow" broke 23 masters. `scripts/audit.js` fails on any float master or screen frame with clip off (`clip-off`).
- A colour variable's alpha does not drive a paint (paint.opacity is baked at bind and renders as stored). A border the code toggles per mode (`tone/border`) is a `border` layer whose opacity binds `tone/border-opacity`; the control keeps a transparent 1px stroke so its box stays the code's.
- Never store plugin data (`setPluginData`); scripts and state live in `_tmp/figma/`.
- Never open or link another Figma file unless he hands over the link; `library--kol-icon` is an old drawing. Never name the outside icon library.
- One writer per page region; parallel agents only on disjoint pages, split written down.
- **Never publish the library** — his click. Say so when something waits on it.
- Batch calls (per page, not per node) — bulk edits across many masters can be refused; split them.
- **Organised canvas, always.** Screens sit in a clean grid inside their section: equal columns, one gap, rows top-aligned, labels clear of every frame; the section hugs its grid; no section overlaps another. Any frame you add or resize re-flows the grid it lives in. 2026-11-04, the float views section overlapping fxr: *"YOU DONT KNOW HOW TO ORGANISE?!?!"*

## 7. How work closes

1. **Run `scripts/audit.js`** (this skill's folder) as one read-only `use_figma` per page, `ROOT_IDS` = every section, frame and set you touched. It checks overlaps, spills, labels on frames, section overlaps, duplicate/stacked/mis-keyed variants, duplicate property names, masters off master pages, unlinked instances, stretched glyphs, sample text, raw colours, unstyled and clipped text, clip off on a float master or screen frame, and every rule in **Laws** above. **Any `errors` entry blocks the report**: fix it, re-run on the fixed roots, report the clean run. Warnings go in the report as counts. The script can't see everything — the brief's own checks still apply: every part the brief names present, every fill compared to the live computed colour in both modes, outside strokes never clipped, selectors are real control instances.
   **Then run `scripts/invalid-assets.js`** (one read-only `use_figma`, whole file) — the publish dialog's INVALID ASSETS: unused component properties and corrupt layer/variant names. Both counts must be 0 (trash `_` components included); bind an unused property to the layer the code carries it on, else delete it (2026-11-07: 40 invalid assets blocked a publish).
   **Then run `scripts/nesting-check.js`** (one read-only `use_figma` per master page, `PAGE_ID` set) — the nesting check BY KEY: a layer named after a KOL master (or `Master/variant`) passes only as that master or an INSTANCE whose main component (or its set) is it; a frame, group or other instance carrying the name is a fake. An icon name on an IconLoader instance and `X` on a sibling master `X <qualifier>` (Input → Input float) pass. `fakeCount` must be 0 on every page you touched; a name match is never proof (issue 99, 2026-11-07).
2. **Look at it legibly**: one screenshot per changed frame or component set (never a whole page or a 7000px section — a thumbnail hides every defect), at a scale where text reads, light and dark, to `_tmp/<date>-<what>/figma/`. Compare each against its source (the code's render or his source frame) and name what differs. One screenshot after a fix; no loops.
3. Journal one entry; report under 10 lines — built (ids), the audit result (clean + warning counts), what the screenshots showed, skipped and why, calls for his review.
