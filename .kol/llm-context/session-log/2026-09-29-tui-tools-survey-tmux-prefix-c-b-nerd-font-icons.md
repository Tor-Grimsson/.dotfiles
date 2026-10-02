# Session: TUI tools survey, tmux prefix → C-b, nerd-font window icons

**Date:** 2026-09-29
**Agent:** Grim (Claude)
**Summary:** Surveyed five TUI tools into the research shelf, installed tmux-nerd-font-window-name, moved the tmux prefix from `C-a` to `C-b` to free `C-a` for nvim select-all, and updated the docs to match.

## Changes Made

### Files Modified
- `docs/operations/08-research/02-tui-tools-under-consideration.md` (new) + `INDEX.md` — leaf, ghgrab, lazyrsync, tuxedo, kew: pros/cons and overlap vs glow / ktui / rmpc; nothing installed
- `tmux/.tmux.conf` — `@plugin joshmedeski/tmux-nerd-font-window-name` (installed via TPM); prefix `C-a` → `C-b`, `§` stays prefix2, `bind C-a send-prefix` and `unbind C-b` removed
- `nvim/lua/grim/core/keymaps.lua` — `<C-a>` → `ggVG` (select all)
- `ref/nvim.md` — select-all rows in Visual mode, stale "C-a = tmux prefix" trap removed; `ref/quick.list` — `nvim visual` pointer
- `ref/{tmux,popup,llm,ref,terminal}.md`, `ghostty/config`, `kitty/kitty.conf` — prefix/Cmd+← comments
- `docs/documentation/01-shell-terminal/{02-tmux,09-tmux-tips,10-tmux-help,26-ghostty}.md`, `docs/kol-cli/{01-cli-cheatsheet,05-network-security}.md` — `Ctrl-a` → `Ctrl-b`, plugin + prefix change noted in 02-tmux

### Features Added/Removed
- Nerd Font glyphs on auto-named tmux windows (hand-renamed windows keep their name)
- nvim select-all on `C-a`; tmux prefix is now `C-b`

## Current State

### Working
- tmux prefix change live in the running server (`show -gv prefix` → `C-b`); `ref --lint` 27 cards clean

### Known Issues
- Icons not yet seen rendering — auto-named windows update on next command change
- nvim `<C-a>` map not tried live; needs restart or `:source`
- A literal `C-b` can't reach nvim (`prefix C-b` is the bookmark picker) — page-up is `C-u`/`PageUp`; nvim-cmp `scroll_docs(-4)` on `C-b` is lost
- Cmd+← still sends `\x01\x01` in ghostty/kitty — harmless double line-start
- Edits to the prefix and nvim map were made before the user said go; the user chose to keep them

## Next Steps
1. Confirm icons render after a window's command changes; add `~/.config/tmux/tmux-nerd-font-window-name.yml` only if the map needs tuning
2. Decide whether any of the five surveyed tools earns an install (leaf: try on one card first)
