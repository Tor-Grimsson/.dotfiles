---
title: Übersicht + simple-bar — the widget engine & the menu bar
type: guide
status: active
updated: 2026-08-14
audience: internal
description: Übersicht as the desktop-widget framework (JSX widgets in a WebView layer), simple-bar as the menu bar riding it, and how to author our own widgets — anatomy, best practices, and two worked examples (simple-bar consumed, the merged kol-desk widget authored).
aliases:
  - ubersicht
  - simple-bar
tags:
  - domain/tooling
  - pattern/tui
related:
  - "[[INDEX|Productivity & desktop]]"
  - "[[06-sketchybar|SketchyBar (archived)]]"
  - "[[05-aerospace|AeroSpace]]"
---

# Übersicht + simple-bar

## Purpose

One engine, two jobs: **[Übersicht](https://github.com/felixhageloh/uebersicht)** renders JSX widgets onto the desktop (a WebView layer between wallpaper and windows), **[simple-bar](https://github.com/Jean-Tinland/simple-bar)** is the menu bar built on it — AeroSpace-aware, made of predefined blocks, the look from our reference shots (`_tmp/kol-terminality-refs/13–16`). Replaces SketchyBar (archived → `_local/retired/015-archive-sketchybar/sketchybar`, mine its `plugins/*.sh` for data logic).

## In-point (install chain)

```sh
brew install --cask ubersicht          # brewfile-gui line exists — user runs
# simple-bar = a git clone INTO the widgets folder:
git clone https://github.com/Jean-Tinland/simple-bar \
  "$HOME/Library/Application Support/Übersicht/widgets/simple-bar"
bash ~/.dotfiles/bootstrap.sh          # symlinks ~/.simplebarrc + kol-desk.widget
# then: menubar icon → Übersicht → Refresh all widgets
```

- Daily driving is keybound (`ref-desk toggles`): **cmd-alt-u** open/close (`bin/ubersicht-toggle`) · **cmd-alt-r** refresh, double-pass because simple-bar imports `~/.simplebarrc` one refresh behind rendering it (`bin/ubersicht-refresh`).

- Settings: **cmd+click the bar** opens simple-bar's own panel; it persists to localStorage. Our seed/override lives at `ubersicht/simplebarrc` (symlinked to `~/.simplebarrc`) — after tuning in the panel, **copy the JSON back into the repo file** so git stays truth.
- AeroSpace: `aerospace.toml`'s `exec-on-workspace-change` now osascript-refreshes simple-bar's spaces widget (harmless no-op until installed).
- The reference look = `noBarBg: true` (naked bar, wallpaper between the left pill and the right capsule) + `compactMode`.

## The framework — a widget's anatomy

A widget = one folder with `index.jsx` in `~/Library/Application Support/Übersicht/widgets/`. Übersicht runs it with React; **four exports are the whole contract**:

| Export | What it is | Rule of thumb |
|---|---|---|
| `command` | shell string (or function) producing the data; stdout arrives in `render` as `output` | do the heavy lifting HERE, in shell — jq/awk/cat, not JS |
| `refreshFrequency` | ms between re-runs, or `false` for manual-only | as slow as honest: a file 30s, a clock 1s, static `false` |
| `className` | an emotion CSS template string — **positions** the widget (`top/right/width…`) | position here, style the internals inline/in-JS |
| `render({output, error})` | pure JSX over the output | parse defensively — output is a raw string, may be empty |

Interactivity: `import { run } from "uebersicht"` → `onClick={() => run('open "…"')}` executes shell from the widget. There's also `init/updateState/command(dispatch)` for advanced state, but v1 widgets don't need them.

**Repaint ONE widget, never all of them.** A bare `refresh` re-runs every widget's `command` — simple-bar included — for a single click in one card. The sdef gives both `refresh` and `reload` a **direct-parameter of type `widget`**, so scope it: `osascript -e 'tell application id "tracesOf.Uebersicht" to refresh widget id "kol-desk-widget-index-jsx"'`. Ids are `<folder>-<file>` with dots and dashes flattened; list the live ones with `osascript -e 'tell application id "tracesOf.Uebersicht" to get id of every widget'`. Use `refresh` to re-run the command, `reload` to re-read an edited `index.jsx`.

## Best practices (learned + upstream)

- **Files are the API here too** — point `command` at data that already exists (`bookmarks.txt`, a vault `.md`), never build a daemon for a widget.
- **Cheap commands** — `command` runs every refresh, forever; `cat`/`jq` yes, network calls rarely (and long `refreshFrequency` when you must).
- **Fail soft** — `2>/dev/null || true` in the command; branch on `error`/empty in render. A widget that throws renders nothing and tells you nothing.
- **Style doctrine** — flat: hairline dividers, block hovers, **radius only at the window level (4px)** — no cards, no pills ([[06-sketchybar|the old bar]] carried the same discipline in shell).
- **One widget folder = one concern**; share data via the filesystem, not imports.
- Debug: Übersicht menubar icon → *Open Debug Console* (a full web inspector — `console.log` works). **Icon-only, and unscriptable** — `Uebersicht.sdef` exposes exactly three commands (`refresh`, `reload`, `quit`), so unlike refresh this can never be keybound.
- **Which screen the widgets draw on — `bin/ubersicht-screen`** (added 2026-07-31). Widgets default to `showOnAllScreens`, but the snap gutter that reserves room for them is **per-monitor** in `aerospace.toml` (`outer.right = [{ monitor.main = 304 }, 10]`). Widgets on every screen + a gutter on one = tiled windows sliding under the widget column on the other. `ubersicht-screen main` pins them to the main display so the two halves agree; `ubersicht-screen` alone prints the current state; `all` reverts. Scriptable because `Uebersicht.sdef` exposes `showOnMainScreen` / `showOnAllScreens` as `access="rw"` — **not** a GUI-only setting, as was briefly claimed here. macOS "main" = the display carrying the menu bar; on this desk that's the iMac's built-in Retina 5K, not the U32J59x. Übersicht stores it, so **re-run after a reinstall or a wiped WebKit store**. Card: `ref-desk widgets`.
- **Can't find the icon?** Übersicht is an agent app (`LSUIElement = 1`) — no Dock icon, no window, it never "opens"; the menu-bar item is its entire UI. Ours registers at `NSStatusItem Preferred Position Item-0 = 830`, far left in the strip, which puts it inside **Hidden Bar**'s collapsed section. Click Hidden Bar's `›` to reveal, or cmd-drag the icon right of the `|` separator to pin it.
- **Browser view: `http://127.0.0.1:41416` — not `localhost`.** Same page the WebView renders, with full Safari devtools. The server binds `127.0.0.1` and rejects the `localhost` Host header with a bare **400** on every path (verified 2026-07-31), which reads as "the server is broken" when it is just the hostname.

## Worked example 1 — consuming: simple-bar

We author **zero** bar code; we configure blocks. `ubersicht/simplebarrc` picks: spaces (aerospace) + process left, cpu/mic/sound/wifi/time capsule right (battery off — desktop iMac), `noBarBg` for the naked look, `noColorInData` for the monochrome capsule, JetBrains Mono 14px, and the **kol-dark palette** filled into `themes` (bg `#121215` · fg cream `#F5EBD8` · accent `#FFCF33` · ANSI ramp from the theme artifact). That file IS the example — every key mirrors a section of simple-bar's settings panel.

## Worked example 2 — authoring: kol-desk.widget (the merge)

`ubersicht/kol-desk.widget/index.jsx` — **one widget, four panels: agent grim · bookmarks · notes · reference.**

They were three separate widgets (`kol-bookmarks` 2026-07-14, `kol-notes` 2026-07-15, `kol-ref` 2026-08-14) and were never really three things: identical `command` shape (cat a text file + the theme JSON), identical theme parse with the same kol-dark fallback, the same `root/top/head/row` style vocabulary, the same 280px column, the same `top: 48px` origin. Merged 2026-08-14; the three folders are in `_tmp/2026-08-14-widgets-merged/`.

**Why the merge, concretely.** Absolutely-positioned siblings cannot see each other, so each widget had to **guess the rendered height of the one above it** by re-implementing that widget's CSS metrics. One constant was wrong — notes rows are line-height 17 + 1px padding = **19px**, the estimator said 21 — so ten rows placed the panel below **20px too low**, and the gaps in the column visibly disagreed. A measure-the-neighbour patch (`getBoundingClientRect().bottom` on the sibling's DOM id — each widget root does carry its id) worked but only where the sibling had rendered; on a client where it hadn't, the wrong estimate came back. **In one widget the problem stops existing**: the panels are in normal flow inside `display: flex; flex-direction: column; gap: 12px`. Verified through the local server — the two panel gaps measure exactly 12px and 12px.

- **One shell pass** for all four panels, markers between (`__T__` · `__BM__` · `__NOTE__` · `__AW__` · `__S__` · `__RC__` · `__NC__`). The reference selection is read **first** so the shell can dispatch on it (`set -- $s; [ -n "$2" ] && cat …`) — `command` is a static string and cannot know what was clicked.
- **`refreshFrequency` = 10s**, the fastest panel's need (notes); three `cat`s is cheap.
- **The column fills the screen** — `top: 48px` + `bottom: 12px` in `className`, and the reference panel takes the slack (`flex: 1 1 auto; overflow-y: auto; min-height: 0`).
- **Panel 0 — agent grim** (2026-09-03). Every live Claude session, from `bin/agent-grim list`; a row goes red when that session is blocked on a permission prompt, and **clicking one jumps tmux to its pane**. Twin of `prefix Ctrl+J`, which reads the same command, so desk and picker cannot drift. **Always rendered, even when empty** — a panel that only exists when it has something to say cannot be trusted when it is absent (user call). **The trap that cost two rounds:** a GUI widget's `run()` gets `PATH=/usr/bin:/bin`, where `tmux` and `aerospace` do not exist — the click was silently inert and still exited 0. `PATH` belongs **inside the script**, not in the widget's `command`, or the two call sites diverge. Spec: [[scripts/23-agent-grim|23-agent-grim]].
- **Panel 1 — bookmarks.** The SAME `tmux/bookmarks.txt` the `prefix C-b` popup reads, so desk and picker cannot drift (`prefix B` / `prefix A` add). URLs → `open`; paths → **copy to clipboard** in the `~` form, shell-pasteable (reveal-in-Finder was v1, user call 2026-07-15). Paths display short (last segment); hover swaps the full path in (2026-07-29). `## name` lines start a named group; anything above the first marker keeps the auto paths/links split.
- **Panel 2 — notes.** The SAME `kol-vault/desk-notes.md` the **cmd-alt-n** sticky edits (`bin/notes-toggle`). Minimal markdown: `#` → hairline heads, `- [ ]`/`- [x]` → `□`/`■` (done muted), blank → spacer. **Click a box to flip it** — `run()` fires a line-addressed `sed` on the file, then repaints. **The trap:** a rendered row index is NOT a file line number — `command` echoes a newline before the file and render strips blank lines off the top, so the strip is measured (`lead`) and added back. Only real `- [ ]` markup is clickable; a bare `[]` is plain text.
- **Panel 3 — reference.** The `ref`/`note` cards, three clicks deep: family → card → section, `‹ back` at each level. Reads `~/.dotfiles/{ref,note}/*.md` **directly**, never through the `ref` CLI — that renders ANSI through glow and a WebView shows escape codes as garbage. Section titles are the click targets because a card's `## ` titles are exactly what `ref-<card> <word>` filters on. Rows render two-line (key, then meaning indented) because a 46-character two-column table cannot survive a 280px column. **Two parse traps:** a cell may hold an escaped pipe (`\|`, the tmux split key) that naively splits the row in half — park it on a placeholder before splitting on `|`; and an in-table group marker (`| **## layout** | … |`) must render as a header, not a keybind.
- **State lives in a FILE** — `~/.cache/kol-ref-widget`, one line: `<family> <card> <section>`. The load-bearing lesson for any stateful widget: **Übersicht re-runs `command` and re-renders from scratch every tick, so on-disk state is the only kind that survives.**
- **Pin it to the main screen** after installing (`ubersicht-screen main`) — a new widget defaults to every screen, and the aerospace gutter is reserved on `monitor.main` only.

## Troubleshooting

- **Nothing renders** → `cmd-alt-r` (`bin/ubersicht-refresh`) — no icon needed; then Debug Console for the actual error.
- **cmd-alt-u does nothing at all** (fixed 2026-08-14, `bin/ubersicht-toggle`) → it was broken in **both** directions and reported success either way. **Never quit this app with AppleScript:** Übersicht ignores `quit app "Übersicht"` while osascript still exits **0**, so the script "succeeded" and the PID never changed — use `pkill "bersicht"`. **And never spell its name:** the `Ü` is decomposed (NFD) on disk, so `open -a "Übersicht"` typed in a file fails with *"Unable to find application named"* — launch by the ASCII bundle id, `open -b tracesOf.Uebersicht`. The same NFD rule is why every process match here is `pgrep "bersicht"`. If the whole `ref-desk widgets` table looks dead instead of just this key, the cause is elsewhere: **AeroSpace is disabled** (`cmd-alt-shift-d`, one held shift from `cmd-alt-d`) and while disabled it ignores every key — only `aerospace enable on` returns.
- **simple-bar shows "loading"** → its widgets folder name must be exactly `simple-bar`; check `windowManager: "aerospace"` in `~/.simplebarrc`.
- **simple-bar shows "yabai is not running"** (hit 2026-07-27) → the localStorage store is gone entirely (`~/Library/WebKit/tracesOf.Uebersicht/WebsiteData/LocalStorage` absent), so the bar boots on stock defaults — and stock `windowManager` is yabai. Not a config problem: `~/.simplebarrc` is fine, the import just hasn't landed. Fix: `cmd-alt-r` (`bin/ubersicht-refresh`, double-pass) — the store re-seeds from the file on the first pass and renders on the second.
- **simple-bar shows a JSON error in `index.jsx`** (hit 2026-07-15 when Übersicht became a login item) → launchd launches apps with a brew-less PATH, so the stock `aerospacePath: "$(which aerospace)"` resolves **empty** → `lib/scripts/init-aerospace.sh` emits `"displays": ,` → parse error. It only ever worked before because Übersicht inherited a brew-aware env from its manual launch. Fix in `~/.simplebarrc`: `"aerospacePath": "$(PATH=/opt/homebrew/bin:/usr/local/bin:$PATH which aerospace)"` — both arch prefixes, same idiom as the user widget. An env-prefix value (`PATH=… aerospace`) does NOT work: the init script receives the value as `$1` and execs it as a bare command. If a settings edit doesn't stick after relaunch, the localStorage store wrote the old copy back — quit, delete `~/Library/WebKit/tracesOf.Uebersicht/WebsiteData/LocalStorage`, relaunch (file re-seeds the store).
- **Spaces don't update on switch** → the aerospace `exec-on-workspace-change` osascript; test it raw in a shell.
- **Fonts wrong** → Übersicht renders with system WebKit: any installed font works; we name JetBrains Mono directly.
- **Widget cards look solid, not glassy** → by design: the WebView doesn't run backdrop-blur, so real translucency double-exposes the desktop behind. The kol widgets use near-solid `rgba(bg, 0.96)` instead (moved here from the widgets ref card, 2026-07-29).
- **Wifi widget shows `<redacted>`** → macOS Sequoia treats the SSID as location data; `system_profiler` redacts it for any process without Location Services (Übersicht never requests it). Fixed 2026-07-15 with `networkWidgetOptions.hideNetworkName: true` — icon-only.
- **Process widget lags / shows the previous app** → the bar doesn't poll (`refreshFrequency = false`); it only redraws when an aerospace hook refreshes widget id **`simple-bar-index-jsx`** (this version is ONE widget — the old `…spaces-widget…` id silently refreshed nothing). Both `exec-on-workspace-change` and `on-focus-changed` in `aerospace.toml` now target it (fixed 2026-07-15).
- **Process widget missing entirely after a relaunch** (diagnosed 2026-07-15) → first-load race: `index.jsx` builds its init command **once at module load** from localStorage (`Settings.get()` is sync; the `~/.simplebarrc` import `Settings.init()` is async, un-awaited). A cold or wiped store boots that cycle on the baked-in default `/opt/homebrew/bin/aerospace` (wrong prefix on Intel) → the same `"displays": ,` parse error as above, and the widget stays gone until an aerospace-hook refresh re-mounts it with the store warm. Self-heals on the first workspace switch; steady-state is fine once localStorage holds the real settings — no config change needed. Bisect trick: open `http://127.0.0.1:41416` in a browser (**not** `localhost` — that answers 400) — first load reproduces the error, reload renders the widget.
- **Workspace letter in the bar** → a user widget (`userWidgetsList."1"`) echoes `(#)` from `aerospace list-workspaces --focused`, 2s refresh + the focus-hook refreshes. Both brew prefixes on PATH inline (Übersicht's shell env is minimal). **Two burn-marks:** `refreshFrequency: false` feeds `setInterval(…, 0)` → a command flood that chokes the whole bar (use a real number); and under `widgetsBackgroundColorAsForeground` the widget's `backgroundColor` IS its text color — empty = bar-background = invisible ink; use a palette var like `--accent`.

## Evicted from `ref-desk` (2026-08-14 card audit)

Two blocks that lived on the desk ref card as prose/fact tables. The card keeps
the four refresh keybind rows; the reasoning lives here.

### Refresh — why the Debug Console can never be keybound

Debug Console is icon-ONLY: `Uebersicht.sdef` exposes just refresh, reload and
quit, so it can never be keybound. `localhost:41416` answers 400 — the server
binds `127.0.0.1` and rejects the `localhost` Host header. Übersicht is an agent
app (`LSUIElement`) — it has no window and never "opens".

### The gutter seam — AeroSpace and the widget column must agree

| the seam | fact |
| --- | --- |
| gutter | AeroSpace `outer.right` 304 = 280 widget + 12 + 12 |
| top | AeroSpace `outer.top` 48 = the widget top edge |
| bar hooks | `exec-on-workspace-change` + `on-focus-changed` |
| they hit | widget id `simple-bar-index-jsx` (the WHOLE bar) |

Daily lookup: `ref-desk widgets`.
