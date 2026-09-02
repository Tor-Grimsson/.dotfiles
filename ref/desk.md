# desk — quick reference

Filter: `ref-desk <word …>` · the out-of-terminal layer: aerospace · raycast · übersicht widgets
modifier note: aerospace = ctrl-alt (alt stays free for the terminal) · reload = service mode → esc

## aerospace — focus

| keys             | does                                |
|------------------|-------------------------------------|
| ctrl-alt-h j k l | focus window ← ↓ ↑ →                |
| ctrl-alt-tab     | previous workspace                  |

## aerospace — move

| keys                   | does                          |
|------------------------|-------------------------------|
| ctrl-alt-shift-h j k l | move window ← ↓ ↑ →           |
| ctrl-alt-minus / =     | resize −50 / +50              |
| ctrl-alt-shift-tab     | workspace → next monitor      |
| ctrl-alt-cmd-← →       | WINDOW → prev / next display  |

## aerospace — workspace

| keys                 | does                                     |
|----------------------|------------------------------------------|
| ctrl-alt-1–9         | go to workspace N                        |
| ctrl-alt-LETTER      | T term · B browse · P design · O obsidian |
| ctrl-alt-shift-…     | move focused window there                |

## aerospace — layout

| keys            | does                              |
|-----------------|-----------------------------------|
| ctrl-alt-slash  | tiles: toggle horiz/vert          |
| ctrl-alt-comma  | accordion: toggle horiz/vert      |
| cmd-alt-g       | grid 2×2                          |
| cmd-alt-s       | main + stack                      |
| cmd-alt-shift-f | fullscreen                        |

## aerospace — rules float

| keys      | does                                                    |
|-----------|---------------------------------------------------------|
| pfx C-w   | aero-add — a rule + its toggle form    |
| col 3     | live rule · `—` none · `*` extra conds |
| 1         | row 1: float ⇄ snaps (mutually exclusive)               |
| 2         | row 2: workspace — next key is letter  |
| 2 ⌫ or -  | remove the workspace · float stays                      |
| d         | clears BOTH — no rule, snaps anywhere  |
| enter     | WRITE the file · form stays · no reload|
| r         | reload aerospace — the only live step  |
| q / esc   | back to the list · esc there closes the popup           |
| protects  | hand-written asks y/n · `*` never auto |

[e] state only · `aero-add --list`
[e] one app    · `aero-add --show <id>`
[e] no picker  · `aero-add md.obsidian O float`
[e] preview    · `aero-add --dry-run <id> <target>`

## aerospace — panels

| keys           | does                                    |
|----------------|-----------------------------------------|
| find a panel   | list-windows — a panel is not an app    |
| the panel      | must be OPEN — it is transient          |

[e] — as typed, with the preview on screen:

```sh
aerospace list-windows --monitor all --app-bundle-id com.apple.finder
aerospace list-windows --monitor all --format '%{app-bundle-id} %{window-title}'
```

## aerospace — mode

| keys             | does                                       |
|------------------|--------------------------------------------|
| ctrl-alt-shift-; | service mode (esc reloads config)          |
| cmd-alt-shift-r  | resize mode (hjkl · b balance · esc out)   |
| cmd-alt-shift-d  | aerospace OFF                              |

## aerospace — reload restart

| keys                 | does                                  |
|----------------------|---------------------------------------|
| ctrl-alt-shift-; esc | service mode, then esc reloads config |
| r                    | in aero-add's form — the live step    |
| cmd-alt-shift-d      | aerospace OFF — it ignores every key  |
| ⇧⌥⌘E                 | back ON — raycast, not aerospace      |

[e] — as typed, from anywhere:

```sh
aerospace reload-config
aerospace enable on
```

----
doc: docs/documentation/09-productivity-desktop/05-aerospace.md

## raycast

| keys | does                            |
|------|---------------------------------|
| ⇧⌥⌘E | aerospace ON (it can't self-on) |
| ⇧⌥⌘T | toggle OS light/dark            |
| ⇧⌥⌘A | run wake-up alarm now           |

----
doc: docs/documentation/09-productivity-desktop/01-raycast.md

## rectangle — snaps

Replaced Magnet 2026-08-01. Snaps FLOATING windows only — aerospace re-tiles
anything else back. Set in macos/defaults.sh, not a GUI.

| keys              | does                                     |
|-------------------|------------------------------------------|
| ctrl-alt-← →      | half left / right                        |
| ctrl-alt-↑ ↓      | half top / bottom                        |
| ctrl-alt-⏎        | almost maximize — the gapped one         |
| ctrl-alt-⌫        | restore pre-snap size                    |
| cmd-ctrl-u i j k  | quarter NW / NE / SW / SE                |
| cmd-ctrl-d f g    | third left / center / right              |
| cmd-ctrl-e t      | two-thirds left / right                  |
| cmd-ctrl-c        | centre, keeps size                       |

arrows/⏎/⌫ are Magnet's exact chords — those were never contested. The ten
LETTERS moved to cmd-ctrl because aerospace owns ctrl-alt-u i j k d f g e t c.

## rectangle — geometry gaps

Every setting is a `defaults` key, which is why it is tracked at all. Rectangle
STACKS gapSize onto every screen edge and aerospace does not, so each edge key
is aerospace's value MINUS gapSize. The SUM is what lands.

| key                          | value | is                             |
|------------------------------|-------|--------------------------------|
| gapSize                      | 10    | gutter between windows AND +every edge |
| screenEdgeGapTop             | 38    | +10 = aerospace outer.top 48   |
| screenEdgeGapRight           | 294   | +10 = aerospace outer.right 304 |
| screenEdgeGapLeft/Bottom     | 0     | +10 = aerospace outer.left 10  |
| screenEdgeGapsOnMainScreenOnly | true | those apply to the iMac only  |
| applyGapsToMaximize          | 2     | else Maximize fills edge-to-edge |

[e] the source of truth · `macos/defaults.sh` § Rectangle
[e] no per-DISPLAY values — main-vs-rest is as fine as Rectangle gets
[e] change gapSize and all four edge keys must move with it

## aerospace — displays

| keys            | does                                       |
|-----------------|--------------------------------------------|
| ctrl-alt-cmd-→  | send WINDOW to next display, focus follows |
| ctrl-alt-cmd-←  | send WINDOW to prev display, focus follows |
| ctrl-alt-shift-tab | moves the whole WORKSPACE instead       |

----
doc: docs/documentation/09-productivity-desktop/05-aerospace.md

## rectangle — namespace

free bands worth using: ctrl-shift · cmd-ctrl · ctrl-alt-shift-LETTER

----
doc: docs/documentation/09-productivity-desktop/05-aerospace.md

## hidden bar — menu

| keys        | does                                       |
|-------------|--------------------------------------------|
| the `›`     | expand / collapse the hidden icon strip    |
| missing?    | it is COLLAPSED, not gone — click `›`      |
| pin one     | cmd-drag it RIGHT of the `|` separator     |
| Übersicht   | lives here — its icon is the app's ONLY UI |

## widgets — toggles dock menubar

| keys      | does                                 |
|-----------|--------------------------------------|
| cmd-alt-m | macOS menubar                        |
| cmd-alt-d | macOS dock — NATIVE macOS, not ours  |
| cmd-alt-u | Übersicht + simple-bar open/close    |
| cmd-alt-r | refresh all widgets (double-pass)    |
| cmd-alt-n | kol-notes sticky                     |
| cmd-alt-b | kol-bookmarks sticky                 |
| kol-desk  | 1 widget: bookmarks·notes·reference  |

cmd-alt-d is macOS's own (symbolic hotkey 52). Never bind it in aerospace —
both fire, autohide flips twice, the dock looks frozen. bin/dock-toggle
retired 2026-07-31 for exactly this.

## widgets — which screen

The gutter and the widgets must agree. aerospace reserves 304px on
`monitor.main` ONLY; widgets default to every screen. Mismatch = windows
sliding under the widget column on the other monitor.

| keys                   | does                                    |
|------------------------|-----------------------------------------|
| ubersicht-screen       | print the current setting per widget    |
| ubersicht-screen main  | main screen only — THE NORMAL SETTING   |
| ubersicht-screen all   | every screen — gutter no longer matches |
| main = which?          | the display with the MENU BAR — here    |
|                        | the iMac 5K, NOT the U32J59x            |
| not in the repo        | Übersicht stores it — re-run after a    |
|                        | reinstall or a wiped WebKit store       |

[e] the gutter side · `aerospace.toml` `outer.right = [{ monitor.main = 304 }, 10]`

## simple-bar — bar

| keys     | does                                       |
|----------|--------------------------------------------|
| config   | ubersicht/simplebarrc → ~/.simplebarrc     |
| settings | cmd+click the bar → cmd+, — copy JSON back |
| theme    | kol-theme merges .themes                   |

## widgets — bookmarks

| keys     | does                                    |
|----------|-----------------------------------------|
| data     | tmux/bookmarks.txt — same as the picker |
| click    | URL → browser · path → clipboard        |
| add      | pfx B cwd · pfx A typed · pfx C-b pick  |
| sections | `## name` lines in the file             |
| display  | short `/ref-system/` · hover = full     |

## widgets — notes

| keys   | does                                    |
|--------|-----------------------------------------|
| data   | kol-vault/desk-notes.md                 |
| edit   | cmd-alt-n → nvim sticky (kitty)         |
| widget | read-only · linked under bookmarks      |

## widgets — ubersicht refresh

| keys    | does                                      |
|---------|-------------------------------------------|
| refresh | cmd-alt-r — double-pass, no icon needed   |
| debug   | Übersicht icon → Debug Console            |
| icon    | Hidden Bar collapses it — click the `›`   |
| browser | 127.0.0.1:41416 — NOT localhost           |

----
doc: docs/documentation/09-productivity-desktop/07-ubersicht.md
