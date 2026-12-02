# Session: Search home, file-find, three lobby tickets, global memory

**Date:** 2026-10-30
**Agent:** Claude (Grim), MBP
**Summary:** Built a docs home for search plus file-find and the drive index, worked three lobby tickets (two closed, global memory parked), and made tmux swap and layout keys repeat.

## Changes Made

### Files Modified
- `bin/drive-index` (new): nightly path lists for home and every drive in `~/.cache/drive-index/`; `--sync` copies the iMac's lists, `--pick` feeds `ff`
- `bin/file-find` (new): full-screen fzf finder over those lists, with filters, preview by type, scope overlay and popup mode (`--pane`)
- `macos/launchd/com.kolkrabbi.drive-index.plist` (new) + `bootstrap.sh`: 04:30 nightly run
- `shell/.zshrc`: `--exact` in `FZF_DEFAULT_OPTS`, `ff()` and `file-find()` wrappers
- `bin/ref`: `ref <word>` searches every card's titles when the word isn't a card
- `tmux/.tmux.conf`: `Prefix + Ctrl+E` file-find popup, `Prefix + Ctrl+U` doc-find popup; `{` `}` `Space` now repeatable
- `docs/operations/systems/search/` (new): INDEX (FAQ + concepts), 01-apps (file-find, doc-find), 02-tools (fd, rg, grep, find, mdfind, fzf, z, ff with flags and real output)
- `note/search.md`, `ref/grep.md`, `ref/popup.md`, `ref/tmux.md`, `ref/ref.md`, `docs/documentation/02-file-management/12-fzf.md`, `docs/scripts/*`: rows and pointers for the above; tmux pane section tagged `swap move join`
- `docs/documentation/08-screen-capture/04-creative-tooling.md` (new, from kol-website; Remotion marked retired) + both INDEXes
- `docs/documentation/15-cloudflare/05-kol-media-setup.md`: § What's in it (kol-media's top-level lanes, pointers to the full tree)
- `claude/memory/` (new): 28 global memory files + `MEMORY.md`, linked as `~/.claude/memory`; `bootstrap-cli.sh` links it
- `lobby/`: creative-tooling-doc-home and r2-bucket-tree closed (receipts returned to kol-website); claude-global-memory parked in `archive/`

### Features Added/Removed
- 57 project memory files promoted or duplicated into global memory, retired to `_tmp/2026-10-30-memory-promoted/` (by repo; first-draft global wording in `global-v1/`)

## Current State

### Working
- file-find, ff, drive-index (home list ~3 s), popups, `ref <word>`, repeatable swap/layout keys (tested on throwaway tmux servers), `ref --lint` clean at 30 cards

### Known Issues
- Global memory isn't loaded yet: `claude/CLAUDE.md` needs the `@~/.claude/memory/MEMORY.md` import, blocked by the config gate (`config-grant 15`)
- Not verified: file-find mouse filters and Ctrl+S overlay by hand; the iMac has no drive lists until its plist is loaded

## Next Steps
1. With a config-grant window: add the import to `claude/CLAUDE.md`, check a fresh session sees the global index, close `claude-global-memory`

## Amended — 2026-10-31

- `tmux/.tmux.conf`: `Prefix + Space` (next layout) repeatable too; `ref/tmux.md` rows say so
- `ref/terminal.md` § kitty: `cmd+enter` new split (kitty window, not tmux), `ctrl+shift+w` close it
- `claude/memory/`: entries reworded per the user's review (separators, done tickets, brief summaries, non-destructive edits, references, variant)
