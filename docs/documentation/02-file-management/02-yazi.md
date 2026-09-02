---
title: Yazi
type: reference
status: active
updated: 2026-07-02
description: Blazing-fast terminal file manager (Rust, async I/O, inline image/video previews). Configured here as a media cockpit — `y` drops the shell into wherever you quit.
aliases:
  - yazi
  - y
tags:
  - domain/files
  - pattern/tui
  - integration/brew-formula
links:
  website: https://github.com/sxyazi/yazi
  repo: https://github.com/sxyazi/yazi
  manual: https://yazi-rs.github.io/
  brew: https://formulae.brew.sh/formula/yazi
covers:
  - The y() cd-on-quit wrapper
  - Preview dependencies (what each filetype needs)
  - Tracked config files, plugins, and theming (terminal-inherited)
  - Default + custom keybindings, and practical workflows
related:
  - "[[01-cli-cheatsheet|CLI cheatsheet]]"
  - "[[17-yazi-cheatsheet|Yazi cheatsheet (beginner)]]"
  - "[[03-broot|broot]]"
  - "[[01-tree|tree]]"
  - "[[13-zoxide|zoxide]]"
  - "[[15-mdcat|mdcat]]"
  - "[[10-neovim-config|Neovim config (IDE setup)]]"
---

## Summary
Full-screen terminal file manager: Miller-column layout (parent · current · preview), async previews that never block, Vim-style keys, first-class bulk rename and selection. The `y` shell function launches it and `cd`s the shell to wherever you quit — so yazi doubles as a visual `cd`.

This install is tuned for media work: large high-quality image/video previews, the **gruvbox-dark** flavor for colors, and four plugins.

## Preview dependencies
Previews are handed off to external tools. Yazi degrades gracefully — a missing tool just means that filetype shows no preview.

| Preview | Backend | Brew dep | Status |
|---|---|---|---|
| Text + syntax | built-in | — | ✓ |
| **Markdown** (rendered) | mdcat (via the `mdcat` plugin) | `mdcat` | ✓ |
| Images (PNG/JPG/GIF/WebP) | built-in (iTerm2 image protocol) | — | ✓ |
| HEIC / JPEG-XL / fonts | ImageMagick ≥ 7.1.1 | `imagemagick` | ✓ (7.1.2) |
| **Video** (frame thumbnail) | ffmpeg | `ffmpeg` | ✓ |
| PDF | poppler | `poppler` | ✓ (`pdftoppm`) |
| JSON | jq | `jq` | ✓ |
| **Archives** (browse/extract inside) | 7-Zip | `sevenzip` | **missing** |
| **SVG** | resvg | `resvg` | **missing** |

Only two gaps: `brew install sevenzip resvg` (see [[02-yazi#Setup|Setup]]). `fd` / `ripgrep` / `fzf` / `zoxide` (used for in-yazi find & jump) are all already present.

## Config files
All live in `~/.dotfiles/yazi/`, symlinked as a whole dir to `~/.config/yazi` (like nvim). Edit either path — same files.

| File | Controls |
|---|---|
| `yazi.toml` | layout, sort, preview size/quality — the **full yazi default** inlined for reference; overrides marked `# ← custom` |
| `keymap.toml` | keybindings — the **full default keymap** inlined for reference; customs marked `# ← custom` |
| `theme.toml` | **gruvbox-dark** flavor active. catppuccin-mocha stays vendored as a commented `[flavor]` option; comment the whole block out to inherit the terminal palette instead |
| `init.lua` | Lua startup — sets up `full-border`, and adds a `Status:children_add` child showing md-preview's mode on a hovered `.md`. See [[operations/systems/terminality/14-statuslines\|Statuslines]] §4 |
| `package.toml` | plugin/flavor manifest used by `ya pkg` (pins each to a revision) |
| `plugins/` `flavors/` | the vendored plugin & flavor repos (tracked, so a fresh machine needs no re-fetch) |

## Setup
On this machine it's already wired. For a fresh machine:

1. **Symlink** (bootstrap does this): `ln -sfn ~/.dotfiles/yazi ~/.config/yazi`
2. **Preview deps**: `brew install sevenzip resvg` (the rest ride along with the Brewfile)
3. **Plugins** are vendored in the repo, so nothing to fetch. To re-sync or update them later: `ya pkg install` (deploy from `package.toml`) or `ya pkg upgrade` (bump revisions).
4. **`y` function** is in `shell/.zshrc` — new shell or `source ~/.zshrc`.

## Launch

```sh
y                 # launch in the iMac projects dir (falls back to cwd elsewhere), cd on quit
y ~/Downloads     # launch at a path, cd on quit
yazi              # raw launch (no cd-on-quit)
```

`y` (in `shell/.zshrc`) writes yazi's exit directory to a temp file and `cd`s the shell there — navigate visually, the shell follows.

**From inside Neovim:** `<leader>fy` opens yazi in a floating window at the current file (`yazi.nvim`) — picking a file returns you to that buffer. See [[10-neovim-config|Neovim config]].

## Keys — built-in
The stock bindings you'll use most (unchanged):

| Key | Action |
|---|---|
| `h` `j` `k` `l` | parent · down · up · enter/open |
| `H` `L` | back / forward in history |
| `gg` `G` | top / bottom |
| `K` `J` | scroll the preview up / down |
| `<Space>` | toggle selection + move down |
| `v` / `V` | visual select / unselect mode |
| `<C-a>` / `<C-r>` | select all / invert selection |
| `y` `x` `p` | yank (copy) · yank (cut) · paste |
| `d` / `D` | trash / delete permanently |
| `a` `r` | create (end with `/` for a dir) · rename |
| `.` | toggle hidden files |
| `f` | filter the current listing (type to narrow; `Esc` clears) |
| `/` `?` | find by name — jump as you type (`n` / `N` repeat) |
| `s` `S` | search the tree — by name (fd) / by content (rg) |
| `z` `Z` | jump via fzf (file/dir) / zoxide (frecent dir) |
| `<Tab>` | spot info (metadata) for the hovered file |
| `:` `q` `~` | command · quit · help |

## Keys — custom
Added in `keymap.toml`:

| Key | Action |
|---|---|
| `<Enter>` | **smart-enter** — enter a dir or open a file (one key for both) |
| `T` | **maximize the preview** (full-screen an image/video); press again to restore |
| `<C-y>` | **Quick Look** the hovered/selected file(s) (macOS `qlmanage`) |
| `M` | render the markdown file **full-screen with mdcat** (`-p` pager + inline iTerm2 images) — a bigger read than the preview pane; `q` returns to yazi |
| `g h` | → `~` |
| `g p` | → `~/dev/projects` |
| `g d` | → `~/Downloads` |
| `g D` | → `~/Desktop` |
| `g .` | → `~/.dotfiles` |
| `g t` | → `~/_temp` |
| `, n` `, N` | **sort** natural ↑ / ↓ — the default (`2, 10, 100`, not `10, 100, 2`) |
| `, a` `, A` | sort alphabetical ↑ / ↓ |
| `, e` `, E` | sort by extension ↑ / ↓ |
| `, s` `, S` | sort by size ↑ / ↓ — also switches the linemode to `size` |
| `, m` `, M` | sort by modified time ↑ / ↓ — also switches the linemode to `mtime` |
| `, b` `, B` | sort by birth (created) time ↑ / ↓ — also switches the linemode to `btime` |
| `, r` | sort random |
| `, d` | **reset** sort + linemode back to defaults (natural + `size`) |
| `m s/p/b/m/o/n` | linemode (the right-hand info column): size · permissions · btime · mtime · owner · none |

> A `,` sort key sets the sort **for the session only** — it outranks `sort_by = "natural"` in `yazi.toml` until you restart or press `, d`. The time/size sorts also flip the linemode with them, so files can look like they "jump around" (they're sorted by size/date, not name) while directories stay put — yazi doesn't compute directory sizes, so they tie and fall back to natural. `, d` undoes the whole thing.

## Plugins
Installed with `ya pkg add`, vendored under `plugins/` + `flavors/`, pinned in `package.toml` — except `mdcat`, which is hand-written and so carries no `package.toml` entry.

| Plugin | Does | Trigger |
|---|---|---|
| `smart-enter` | Enter dir / open file with one key | `<Enter>` |
| `toggle-pane` | maximize/hide a pane (respects the `ratio`) | `T` (max-preview); `:plugin toggle-pane <mode>` for others |
| `full-border` | rounded borders around the panes | automatic (`init.lua`) |
| `piper` | runs any command and shows its stdout as the preview | **this is the `.md` previewer** — `yazi.toml:162`, `piper -- md-preview "$1"`. Matched by extension, not mime, because yazi tags `.md` as `text/plain` |
| `mdcat` | hand-written previewer, **superseded 2026-08-03** and left in place | none — it is no longer wired to anything. See below |

> **Markdown previewing moved to [[scripts/md-preview\|md-preview]] via piper (2026-08-03).** `plugins/mdcat.yazi/` is still vendored but **no longer wired** — `yazi.toml:162` points at `piper -- md-preview "$1"` instead. The reason for the move is the one thing neither renderer can do: mdcat *and* glow both parse a leading `---` block as metadata and discard it, with no flag to keep it, so a vault doc's frontmatter — the half worth seeing at a glance — was invisible. `md-preview` prints the frontmatter itself and hands only the body to mdcat, and adds two switchable alternates (`prefix v` cycles `full` → `mdcat` → `glow`). The retired plugin is still worth reading for its width handling: it passes `--columns <pane-width>`, which `md-preview` did not do until 2026-08-04 and which is why previews were clipped. The `glow` **binary stays installed** — scripts, Quick Actions and one of the three modes use it.
| `gruvbox-dark` (active), `catppuccin-mocha` (flavors) | **gruvbox-dark** paints the UI; catppuccin-mocha stays vendored + commented. Switch by swapping the `[flavor]` block | `theme.toml` |

## Reloading after a config edit
yazi has **no config hot-reload** — the process must restart. `prefix y` (tmux) does it in place: `q` quits yazi and writes `--cwd-file` so the shell lands in the same directory, then `y .` relaunches there. The two sends must be separated by a short delay or the relaunch arrives while yazi still holds the tty and lands as literal text at the prompt.

`respawn-pane -k` is the wrong tool: the zshrc `y` wrapper means yazi runs *inside* zsh, so respawning gives a fresh shell rather than a fresh yazi. And tmux keys never reach inside a popup, so `prefix y` is pane-only — for the `prefix C-y` popup, close it and press `C-y` again, which re-reads the config anyway.

The `prefix v` preview mode is **not** affected: it is read per render from a state file, so it takes effect in a running yazi.

The **dot** in `y .` is load-bearing: it skips the iMac's `$HOME/thatComp--iMac` default so that one `.tmux.conf` runs on both machines. (Evicted from `ref/yazi.md` 2026-08-14, which now carries only the four keybind rows.)

## Opening markdown
The `.md` rule at `yazi.toml:84` is `use = [ "edit", "markdown", "open", "reveal" ]`, so `O` (open-with) offers `$EDITOR`, the three `markdown` openers, the macOS default app, and Reveal.

| Opener | Runs |
|---|---|
| `md-preview (as previewed)` | `md-preview %s1 \| less -R` — full screen in the **same** mode the preview pane is showing |
| `glow (pager)` · `mdcat (pager)` | the plain renderers |
| `Open` | the macOS default app. **Added 2026-08-05** — the `.md` rule was the only file-opening rule that omitted it |

The pager opener is also the answer to wide tables: neither renderer shrinks a markdown table to the pane width, and yazi has no horizontal preview scroll — but `less` scrolls sideways with the arrow keys.

## Preview rendering — color and width

Evicted from `ref/yazi.md` § `md-preview` 2026-08-14; the card keeps the mode table and the state-file line.

**Color.** Both renderers DROP color when output is not a terminal, and yazi always captures the pane — so mdcat needs `--ansi` and glow needs `CLICOLOR_FORCE=1`. Without them the preview renders flat grey.

**Width is not a setting.** `piper` exports `w` (the pane's column count) into the script, which passes it on as mdcat `--columns` and glow `-w`. Without it both render at their own default and anything wider is **clipped** — there is no horizontal scroll in the preview pane to get it back. Wide **tables** overflow regardless: neither renderer shrinks a table to fit, which is what the `less -R` full-screen opener is for. `notes-shell` explains `$w`.

## Workflows
- **Move files between two dirs** — `<Space>` to mark several (or `y`/`x` to copy/cut), navigate to the target with `h`/`l`, `p` to drop. Tabs (`t` new tab, `1`–`9` switch) let you keep source and target open at once.
- **Bulk rename** — select files, `r`. Yazi opens the names in `$EDITOR` (nvim); edit the list, save, quit — every change applies at once.
- **Review media fast** — hover a video or image, `T` to full-screen the preview, `j`/`k` to step through the folder, `T` again to restore. `<C-y>` for a full Quick Look.
- **Find then act** — `s` (search by name, fd) / `S` (by content, rg), or `/` (jump to a name in this dir), to land on a file, then operate on it.
- **Browse → cd** — launch with `y`, walk the tree, `q` — the shell is now in that directory.

## Why installed
The interactive file manager for day-to-day terminal work — browse, preview, move, bulk-rename without leaving the shell or reaching for Finder. The async core stays instant on large or network dirs where other TUI managers stall. Pairs with [[13-zoxide|zoxide]] (`z` to jump near, `y` to browse there).

## Biggest win
Async, non-blocking previews **plus** cd-on-quit: you navigate visually and the shell follows, so yazi is a fast visual `cd` as much as a file manager. Inline image/video/PDF previews remove most reasons to open Finder.

## Future use
Per-filetype openers (e.g. route `.psd` through an [[img-from-psd|img-from-psd]] action); a `git` plugin for status flags in the list; more `ya pkg` plugins (chmod, mount, archive browsing) as the need shows up. Add them via `ya pkg add` — they vendor into the repo automatically.
