---
title: AeroSpace
type: reference
status: active
updated: 2026-07-12
description: i3-like tiling window manager for macOS, driven entirely from the keyboard.
aliases:
  - aerospace
tags:
  - domain/productivity
  - pattern/gui
  - pattern/cli
  - integration/brew-cask
links:
  website: https://nikitabobko.github.io/AeroSpace/
  repo: https://github.com/nikitabobko/AeroSpace
  guide: https://nikitabobko.github.io/AeroSpace/guide
  commands: https://nikitabobko.github.io/AeroSpace/commands
  brew: https://formulae.brew.sh/cask/aerospace
covers:
  - Tiling layout + virtual workspaces (no macOS Spaces animation)
  - The Ctrl+Alt-based keymap (focus / move / resize / workspaces / service mode)
  - Config location, auto-assign rules, first-run setup
  - Disabling AeroSpace for apps that need their own shortcuts (off/on hotkeys + Raycast re-enable)
related:
  - "[[01-cli-cheatsheet|CLI cheatsheet]]"
  - "[[01-raycast|Raycast]]"
  - "[[06-sketchybar|SketchyBar]]"
---

## Summary
AeroSpace is a tiling window manager for macOS in the spirit of i3 — it arranges windows into a non-overlapping tree and switches between **its own** virtual workspaces instead of macOS Spaces (so there's no slow swipe animation). It's a background app controlled by keyboard shortcuts and the `aerospace` CLI; the whole setup lives in one TOML file. Tracked here as `aerospace/aerospace.toml`, symlinked to `~/.config/aerospace/aerospace.toml`.

## Why installed
Keyboard-driven window management without the mouse. Tiling keeps windows laid out automatically, and AeroSpace's virtual workspaces are instant (it emulates them by moving windows off-screen rather than using native Spaces), which is the main reason to pick it over yabai — no SIP disable, no scripting addition.

## Most common use case
`Ctrl+Alt+H/J/K/L` to move focus between tiled windows, `Ctrl+Alt+<number/letter>` to jump to a workspace, `Ctrl+Alt+Shift+<number/letter>` to throw the focused window to one. Apps auto-land on assigned workspaces on launch (see the rules below).

## Biggest win
Zero-privilege install. Unlike yabai it needs no SIP changes — just an Accessibility permission grant — yet still gives full tiling + fast workspaces. One declarative TOML file is the entire config, so it version-controls cleanly and reproduces on the other machine via `brew bundle` + the symlink.

## Config & setup
- **Config file:** `~/.config/aerospace/aerospace.toml` → symlink → `aerospace/aerospace.toml` in the repo. (AeroSpace also reads `~/.aerospace.toml`; we use the `.config` path.)
- **First run:** launch AeroSpace.app and grant **Accessibility** permission (System Settings → Privacy & Security → Accessibility).
- **Reload after editing:** `aerospace reload-config`, or service mode → `Esc` (see table). Config errors surface in the menu-bar icon.
- **Launch at login:** `start-at-login = false` in our config — flip to `true` (or use AeroSpace's menu) to autostart.
- **Gaps:** 10px inner + outer, except `outer.top = 48` to clear the bar strip and align window tops with the widget column (`top: 48`), and `outer.right = 304` (2026-07-15) — widget column (280 wide + 12 right margin) + a 12px gap to the tiles, matching the widgets' own spacing.
- **Per-monitor gaps (2026-07-31).** `outer.top` and `outer.right` are now arrays, not constants: `[{ monitor.main = 48 }, 10]` / `[{ monitor.main = 304 }, 10]` — the trailing value is the default for every other monitor. The widget column only *exists* where Übersicht draws it, so only that monitor should pay a 304px gutter; a second display gets its full snap area back. The pattern grammar is the same as `workspace-to-monitor-force-assignment` (`monitor.main`, or a name like `"U32J59x"`). Pair it with Übersicht's per-widget screen assignment (menu-bar icon → the widget → screen; the `showOnMainScreen` / `showOnAllScreens` sdef properties) and simple-bar's `showOnDisplay` — turn widgets off on a monitor and the gutter follows with no config change.

## Keymap
`Ctrl+Alt` is the modifier throughout (qwerty preset) — **chosen over bare `Alt`** so the terminal keeps its Alt-keys (fzf `Alt+C`, word-nav `Alt+B`/`Alt+F`, tmux `prefix Alt+1..5`). The `Cmd+Alt` macros are unchanged. Reload after this change: service mode → `Esc`.

| Keys | Action |
| --- | --- |
| `Ctrl+Alt+H/J/K/L` | Focus window left / down / up / right |
| `Ctrl+Alt+Shift+H/J/K/L` | Move window left / down / up / right |
| `Ctrl+Alt+-` / `Ctrl+Alt+=` | Resize focused window smaller / larger (±50) |
| `Ctrl+Alt+/` | Tiles layout (toggle horizontal/vertical) |
| `Ctrl+Alt+,` | Accordion layout (toggle horizontal/vertical) |
| `Cmd+Alt+G` | **2×2 grid** — two columns of two (one-key macro; tuned for 4 windows) |
| `Cmd+Alt+S` | **Main + stack** — one big window left, the rest stacked in a right column (macro; tuned for 4 windows) |
| `Ctrl+Alt+1`…`9`, `Ctrl+Alt+A`…`Z` | Switch to workspace |
| `Ctrl+Alt+Shift+1`…`9`, `Ctrl+Alt+Shift+A`…`Z` | Move focused window to workspace |
| `Ctrl+Alt+Tab` | Jump to previous workspace (back-and-forth) |
| `Ctrl+Alt+Shift+Tab` | Move current workspace to the next monitor |
| `Ctrl+Alt+Cmd+←` `→` | Move the focused **window** to the prev/next display (focus follows) |
| `Ctrl+Alt+Shift+;` | Enter **service mode** |
| `Cmd+Alt+Shift+D` | **Disable** AeroSpace — release all keys to the focused app (re-enable with `Cmd+Alt+Shift+E`, see below) |

> **Why a window-mover, and why not Magnet** (added 2026-07-31) — a **tiled** window belongs to a workspace, and a workspace is shown on exactly one monitor. Magnet (`Ctrl+Alt+Cmd+←/→`, its `nextDisplay`/`previousDisplay`) moves the window's *frame* through the Accessibility API; AeroSpace sees the frame move and re-tiles it straight back, so the window flashes onto the other display and snaps home — it reads as a rejection, not a missing keybind. Only **floating** windows (our 11 `layout floating` rules) escape it. `move-node-to-monitor` moves the node inside AeroSpace's own model, so it sticks. The binding deliberately reuses Magnet's chord, and **Magnet does not need disabling** — AeroSpace registers the global hotkey first and swallows the event, so Magnet never sees it (verified live 2026-07-31: reload, and it just works). Magnet still holds 11 other `Ctrl+Alt` chords that collide with AeroSpace (`ref-desk magnet clashes`) — those resolve the same way, first-registrar wins, which is why they read as random rather than broken.

> **Grid macros** — AeroSpace has no native grid layout (it's a binary tree, i3-style). `Cmd+Alt+G` / `Cmd+Alt+S` bundle the whole `flatten-workspace-tree` → `join-with` → `layout tiles vertical` / `move` sequence into one binding, with focus pinned to the workspace (`--boundaries workspace --boundaries-action stop`) so it can't wander to another workspace. Built + verified for a flat row of **4** windows; other counts still run (extra focus/join steps are harmless no-ops) but won't tile into a clean grid.

**Service mode** (after `Ctrl+Alt+Shift+;`, each returns to main mode):

| Key | Action |
| --- | --- |
| `Esc` | Reload config + exit |
| `r` | Flatten / reset the workspace layout tree |
| `f` | Toggle floating ↔ tiling for the focused window |
| `Backspace` | Close all windows but the current one |
| `Alt+Shift+H/J/K/L` | Join the focused window with its neighbour |

> Service-mode keys are bare (no Shift needed). `Shift+F` isn't bound here — it collides with the main-mode `Ctrl+Alt+Shift+F` (throw focused window to workspace **F**, one of the `Ctrl+Alt+Shift+A`…`Z` workspace binds). That just relocates the window off-screen to workspace F; it looks like the other window got killed because the remaining one expands to fill the tile.

## Auto-assigned apps
`on-window-detected` rules send apps to a workspace on launch (edit these in the TOML as your app set changes):

| App | Workspace |
| --- | --- |
| iTerm2 | `T` |
| Ghostty | `T` |
| Google Chrome | `B` |
| Firefox Developer Edition | `B` |
| Affinity | `P` |
| Figma | `P` |
| Obsidian | `O` |
| Spotify | `M` |
| Mail | `M` |
| Messages | `S` |
| Finder | **floating**. The `move-node-to-workspace W` half was removed 2026-07-31 — see below |
| Telegram | `A` |
| Todoist | `A` |

## Panels that wear another app's bundle id

**Hit 2026-07-31.** Spacebar-previewing a file in Finder threw the QuickLook panel onto the *other* monitor and dragged that monitor's workspace with it — while normal windows (Ghostty on `T`, Finder on `W`) never move together.

**Cause.** The QuickLook panel is drawn by `QuickLookUIService.xpc`, an XPC service running **on Finder's behalf**, so the Accessibility API attributes the window to Finder's process. AeroSpace sees a new window with `app-id = com.apple.finder`, matches the Finder rule, and runs `move-node-to-workspace W`. A workspace lives on exactly one monitor, so the panel lands on W's monitor and that monitor switches to W. Both halves of the symptom, one rule.

**The guard** — a narrower rule placed **above** the app rule, because only the first match runs:

```toml
[[on-window-detected]]
if.app-id = 'com.apple.finder'
if.window-title-regex-substring = 'Quick Look'
run = "layout floating"
```

The title is the literal string `Quick Look`, **not** the previewed filename, which is what makes it a stable discriminator.

### How to identify a panel — force the fields the tool hides

`aerospace list-apps` will never show it. **It is not an app**; it exists only at the window layer. Ask the window layer, and make it print more than the default:

```sh
aerospace list-windows --monitor all --app-bundle-id com.apple.finder \
  --format '%{window-id} | %{app-bundle-id} | %{app-name} | %{window-title}'
# 108 | com.apple.finder | Finder | /Users/biskup/dev/projects/…/operations
# 800 | com.apple.finder | Finder | Quick Look
```

| flag | why it's load-bearing |
| --- | --- |
| `list-windows` | one row per **window**, not per app — the only layer the panel exists on |
| `--monitor all` | a filtering flag is **required**; bare `--all` conflicts with `--app-bundle-id` and exits 2. Same silent failure that made [[scripts/aero-add\|aero-add]]'s catch-up loop report `0 open window(s) moved` on 2026-07-30 |
| `--format '%{…}'` | the default output is `id \| app-name \| title` — it shows the title but **not the bundle id**. The explicit format prints `app-bundle-id`, which is what *proves* the panel is `com.apple.finder` rather than something that merely looks like Finder |

**The generalisable move:** when a window behaves as if it belongs to an app it isn't part of, don't reason about it — make the tool print the fields it hides by default, with the window on screen. `--format` turns a guess into a fact. The panel is **transient**: an identical query with nothing previewing returns only the real Finder windows.

The same trap applies to any XPC-hosted surface — share sheets, Open/Save dialogs, other preview panels. Only QuickLook has been enumerated so far. Daily lookup: `ref-desk panels`.

## Disabling for apps that need their own shortcuts
Since AeroSpace now uses `Ctrl+Alt` (not bare `Alt`), most apps' own `Alt`-combos already pass straight through — Figma/Affinity `Alt`-shortcuts no longer get swallowed. For an app that uses `Ctrl+Alt` combos, or when you want to hand over **every** key, there's still no per-app disable (that would need Karabiner) — turn AeroSpace off globally:

1. **`Cmd+Alt+Shift+D`** → `enable off`. AeroSpace stops managing windows **and** stops intercepting keys, so the app gets every shortcut.
2. Do the thing in the design app.
3. **`Cmd+Alt+Shift+E`** → re-enable.

**Why two different keys:** while disabled, AeroSpace ignores *all* keys, so its own binding can't switch it back on. The re-enable has to come from outside AeroSpace:
- **`Cmd+Alt+Shift+E`** is a **Raycast Script Command** — `raycast/scripts/aerospace-enable.sh` (runs `aerospace enable on`). Add `~/.dotfiles/raycast/scripts` via Raycast → Settings → Extensions → Scripts → **Add Directories**, then record the hotkey on the `Enable AeroSpace` command. Re-add the directory once per machine.
- **Fallback:** `aerospace enable on` in any terminal always works.

> The CLI client is the brew-symlinked `aerospace`, **not** `/Applications/AeroSpace.app/Contents/MacOS/aerospace` (that's the server and rejects `enable on`). The Raycast script puts both arch brew bins on `PATH` so it resolves under Raycast's minimal environment.

Alternative for *tiling-only* exemption (let an app float free but keep AeroSpace's keys live): add an `on-window-detected` rule with `run = 'layout floating'` instead of disabling. `run` takes an array to combine it with a workspace assignment (e.g. `run = ["layout floating", "move-node-to-workspace O"]`) if you want both.

**Currently always-floating** (floating-only, no workspace assignment):

| App | app-id |
| --- | --- |
| TextEdit | `com.apple.TextEdit` |
| Bitwarden | `com.bitwarden.desktop` |
| Claude | `com.anthropic.claudefordesktop` |
| Passwords | `com.apple.Passwords` |

## SketchyBar integration
[[06-sketchybar|SketchyBar]] draws the workspace indicator AeroSpace itself lacks. Two hooks connect them:
- **`exec-on-workspace-change`** + **`on-focus-changed`** (top-level) both osascript-refresh the whole simple-bar (widget id `simple-bar-index-jsx` — this simple-bar version is one widget; the old `…spaces-widget…` id refreshed nothing, which is why the process widget lagged until 2026-07-15). The focus hook is what makes the active-app name update instantly; a user widget in `simplebarrc` echoes the focused workspace letter `(#)` off the same refreshes. *(The SketchyBar `--trigger` era of this hook is archived with the bar.)*
- **`outer.top = 48`** reserves the top strip so tiled windows sit *below* the 32px bar instead of covering it (48 also lines window tops up with the widget column).

The bar draws one chip per occupied workspace plus the focused one (mauve), rebuilt on each change. See [[06-sketchybar|SketchyBar]] for the item/plugin side.

## Future use
Add more `on-window-detected` rules to route apps to dedicated workspaces, `after-startup-command` to lay out a session on login, or per-monitor workspace assignment for the iMac's external display. Pairs with Raycast — Raycast launches, AeroSpace arranges.

## Evicted from `ref-desk` (2026-08-14 card audit)

Three post-mortems that lived on the desk ref card as prose. A ref card is
keybinds plus runnable syntax; the *why* belongs here.

### Panels wear another app's bundle id

Some windows wear another app's bundle id. A rule written for the app catches
the panel too — only a title guard separates them.

| the trap | fact |
| --- | --- |
| Quick Look | reports as `com.apple.finder` — an XPC service on Finder's behalf |
| the tell | window title is literally `Quick Look` — NOT the previewed filename, so stable |
| the symptom | spacebar-preview jumped monitors and took that monitor's workspace with it |
| the cause | Finder's `move-node-to-workspace W` fired on the panel; a workspace lives on ONE monitor, so both moved |
| the guard | `if.window-title-regex-substring` rule ABOVE the app rule — first match wins |
| find any panel | `list-windows`, not `list-apps` — a panel is not an app, it has no entry there |

The panel must be OPEN when you query it — it is transient, gone when you
dismiss it.

### Displays — do not give a snapping app these chords

Do NOT give a snapping app `ctrl-alt-cmd-←/→`. A TILED window belongs to a
workspace and a workspace to ONE monitor, so an app that moves the frame gets
re-tiled home — it flashes onto the other display and snaps back, which reads
as rejection. Only floating windows escape it. `move-node-to-monitor` moves the
node in AeroSpace's own model, so it sticks. Diagnosed 2026-07-31 against Magnet.

### Namespace — AeroSpace owns ctrl-alt

AeroSpace owns `ctrl-alt`. Magnet squatted on 11 of those chords and lost every
one — whoever registers first wins, so its snaps just silently did nothing. Do
not repeat that; give Rectangle its own band.

| chord | already taken by AeroSpace |
| --- | --- |
| `ctrl-alt-h j k l` | focus ← ↓ ↑ → |
| `ctrl-alt-LETTER` | workspace switch, 26 of them |
| `ctrl-alt-1–9` | workspace 1–9 |
| `ctrl-alt-cmd-← →` | window → prev / next display |
| `cmd-alt-g s d m u` | grid · stack · dock · menubar |

Free bands worth using: `ctrl-shift` · `cmd-ctrl` · `ctrl-alt-shift-LETTER`.
Daily lookup: `ref-desk rectangle namespace`.
