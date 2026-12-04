<!-- Page setup. THE one source for how every KOL Figma file and page is set up — the Template page of library--util, copied whole (Atoms until 2026-12-03). Everything else points here. Moved here 2026-12-03 from kol-ds-ui docs/operations/10-figma/06-page-setup.md, whole. This file is the only copy: change it here. -->

# Page setup

> **This page is the one source.** The kol-figma skill, its LAW, the kol-figma-agent, ARCHITECTURE, AGENT-CONTEXT and memory all point here and never restate it. When anything disagrees with this page, this page wins. When this page and the Template page disagree, the Template wins and this page is corrected.
>
> His ruling, 2026-12-03: *"ATOMS in the RULE we are setting for figma structure GOING FORWARD"* … *"when any agent is working in figma there will be NO DISCUSSION about fucking page setup"*.
>
> Superseded the same day for the reference only: *"yeah but that was just originally then we built a template or pages page in util ?"* The Template page in util is the reference; Atoms is a real page built from it, and is behind it.

## The reference

The **Template page** of `❖ library--util` — file `l0tvnukIzRz2TzVCfmJhav`, page `↳ Template` (`48:10`). Copy it **whole**: every part below, never part of it. It holds five sections, one per ladder width (1200, 1600, 2000, 2200, 2400), each with sample doc frames built right.

The **Atoms page** of `❖ library--kol-ds-ui` (`n48kE2bJtrFjl7wxst30xH`, `309:88`) is a real page built from it and shows how sections are named. It is **not** the reference: measured 2026-12-03 it has no dashed stroke on its sets (row e), two doc frames that overlap, one 20 gap and a Specimen that spills. Never copy those.

## The checklist — every page, every KOL file

| # | Part | Exactly |
|---|---|---|
| a | Theme | Mode Dark set once **on the page**, never on a section. Page canvas `#1E1E1E`. |
| b | Sections | Family sections side by side, top-aligned, 200 apart, from 0,0. Fill util `doc/section`. No stroke. **Named for the family in plain words, first letter capitalised, no number, no path:** `Buttons`, `Controls`, `Display`, `Icon frames`, `Section headers` (as Atoms names them; the Template's own sections are named by width because it is a sample). |
| c | Inside a section | Doc frames stacked down, 200 padding, 200 apart. **One width per section:** every doc frame in a section takes the same width, the ladder width of its widest frame. |
| d | Doc frame | Exactly three children: **Header** (util instance), **Specimen**, **Footer** (util instance). Width from the ladder only: **1200, 1600, 2000, 2200, 2400**. 1600 is the default; a frame whose master is too wide takes the next width up. The one exception: a single master too wide for 2400 keeps its frame at the master's width, and its section takes that width (today only Styleguide Weights, whose code renders 3145 wide). Hug height, clip on. No Wrapper, Grid, Column or In use layer: usage examples sit inside Specimen, below the masters. |
| e | Masters' layer | The component set (or Specimen when there is no set): padding 64, gap 64, wrapping, fill util `doc/section`, dashed util `doc/annotation` stroke (1, dash 10 / 5, radius 4). |
| f | Labels | A util **Annotation** label on every variant group of every set, as the Template has them: a sibling of the set inside Specimen, width following its text. Ignore auto layout. |
| g | Colour | No loose hex anywhere. Every doc colour is bound to util's `doc` collection. |

## util holds the doc styles

`❖ library--util` (`l0tvnukIzRz2TzVCfmJhav`) holds the labels and section styles that are **not** KOL-DS-UI's: Header, Footer, Annotation, Cover and the doc rows, and the `doc` colour collection. Every KOL file binds to it; no file keeps its own copy.

| Variable | Value | Used for |
|---|---|---|
| `doc/section` | `FFFFFF` at 10 % | Section fills and set fills (reads as the grey on `#1E1E1E`) |
| `doc/annotation` | `9437FF` | Annotation labels and the dashed set stroke |

util's own pages follow this same setup.

## The file

Pages in this order: `Cover`, `---`, `➤　Chapter`, `　　↳　page` …, `---`, `_trash` (U+3000 spaces). Cover is the util Cover instance in a 1920×1080 frame.

## Checking it

1. Run `~/.claude/skills/kol-figma/scripts/audit.js` with `ROOT_IDS` set to the page id. It fails `doc-frame-tree`, `section-style`, `set-gap`, `doc-frame-too-wide` and `doc-no-labels`, and on a whole-page run `section-position`, `section-gap`, `outside-section` (row b) and `doc-frame-gap` (row c).
2. Screenshot the result beside the Template page at the same zoom and tick a–g one by one. Nothing is reported before every row is ticked.
