# Session: three desk widgets merged into one — kol-desk.widget

**Date:** 2026-08-14
**Agent:** Claude Fable 5 — Grim
**Summary:** bookmarks · notes · reference became three panels in one widget, because separate widgets could not see each other and each had to guess the next one's height — a 2px-per-row error in that guess is what made the column's gaps disagree.

*(Third log of 2026-08-14. Earlier: the pane-stack bind + `note-network` + the Übersicht toggle fix; then the ref audit applied across 25 cards.)*

## Changes Made

### The merge
- **`ubersicht/kol-desk.widget/index.jsx` — new, replaces three widgets.** One `command` pass with markers (`__T__` · `__BM__` · `__NOTE__` · `__S__` · `__RC__` · `__NC__`), one theme parse, three panels in `display: flex; flex-direction: column; gap: 12px`. `refreshFrequency` 10s (the notes panel's need); `className` carries `top: 48px` **and** `bottom: 12px` so the column fills the screen, with the reference panel taking the slack (`flex: 1 1 auto; overflow-y: auto; min-height: 0`).
- **`ubersicht/kol-bookmarks.widget` · `kol-notes.widget` · `kol-ref.widget` → `_tmp/2026-08-14-widgets-merged/`** — moved, not deleted; their `~/Library/Application Support/Übersicht/widgets/` symlinks removed and one `kol-desk.widget` link created.
- All three panels keep their behaviours: bookmark click-to-copy (`~` form) + hover-swaps-full-path + `## name` groups · notes checkbox flip via line-addressed `sed` · reference family→card→section navigation with `‹ back`.

### Why (the load-bearing finding)
Übersicht widgets are **absolutely-positioned siblings that cannot see each other**, so each had to reimplement the CSS metrics of the widget above it to place itself. One constant was wrong: **notes rows are line-height 17 + 1px padding = 19px; the estimator said 21**, so ten rows placed the panel below **20px too low** — measured, not guessed. A measure-the-neighbour patch (`getBoundingClientRect().bottom` on the sibling's DOM id — each widget root *does* carry its id) worked, but only on a client where the sibling had rendered; in a browser client the siblings were absent and the wrong estimate came back. **Merging deletes the problem instead of fixing it.** Verified through the local server: the two panel gaps measure exactly **12px and 12px**.

### Also fixed
- **Per-widget repaint.** A bare `refresh` re-runs *every* widget's command (simple-bar included) for one click. The sdef gives `refresh`/`reload` a direct-parameter of type `widget`, so clicks now scope to `refresh widget id "kol-desk-widget-index-jsx"`.
- **`showOnMainScreen` was `false` on the reference widget** — the only one drawing on the second monitor, where the aerospace gutter reserves nothing. The merged widget is pinned (`ubersicht-screen main`).
- The reference panel's header label reads **`reference`**, not `cards` (user's naming call).

### Files Modified — the wiring
- `bootstrap.sh:167-169` — links the one widget.
- `docs/documentation/09-productivity-desktop/07-ubersicht.md` — worked examples 2–4 folded into **one** ("kol-desk.widget — the merge") carrying the per-panel detail, the 2px story, and the pin-to-main-screen step; frontmatter and install chain updated; the framework section gained **"Repaint ONE widget, never all of them"** with the id-listing command.
- `docs/documentation/09-productivity-desktop/INDEX.md` · `docs/operations/systems/terminality/06-notes-and-tasks.md` — renamed to the merged widget, terminality gained a "Merged 2026-08-14" bullet.
- `ref/desk.md` — `## widgets — toggles dock menubar` gained a `kol-desk` row.

## Current State

### Working
- One widget registered (`kol-desk-widget-index-jsx`), pinned to the main screen, all three panels rendering, no render error.
- Panel gaps verified at 12px/12px by measuring the live page through `http://127.0.0.1:41416`.
- `ref --lint` clean at 25 cards. A repo-wide sweep finds **no live file** naming a retired widget — remaining mentions are deliberate history in the docs plus the `_tmp/` folders.

### Known Issues
- **The whole column now refreshes on one 10s tick** instead of three schedules (bookmarks and reference were 30s). Three `cat`s, so cheap — but it is a real behaviour change.
- **A render error in any panel takes all three down.** The widget branches on `error`, but a panel-level throw is not isolated.
- Playwright was used read-only to measure the page; the browser client only ever shows widgets not pinned to the main screen, which is why the merged widget will no longer appear there.

## Next Steps
1. Look at the column on the desk and confirm the gaps read even — the measurement says 12/12, but only the screen settles it.
2. If a panel ever blanks the column, wrap each panel body in its own try/catch so one bad file cannot take the other two.
