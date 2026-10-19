# Session: scp card, kol-mirror copy, KeyboardCleanTool

**Date:** 2026-10-15 (work 2026-10-09 → 10-15)
**Agent:** Grim (Claude)
**Summary:** Helped attach to iMac tmux and copy kol-mirror's `.kol` + `docs` from the iMac, carded `scp`, and added KeyboardCleanTool to the brewfile and catalog.

## Changes Made

### Files Modified
- `ref/remote.md` — new `## scp — copy files folder transfer` section: what scp / `-r` mean, the iMac → MBP example, the Kitty TERM prefix, and links being copied as files (`rsync -a` keeps them)
- `brewfile-gui` — `cask "keyboardcleantool"` under Cleanup
- `docs/documentation/09-productivity-desktop/09-keyboardcleantool.md` — new reference doc; category INDEX row; root INDEX count 6 → 7

### Outside this repo
- `~/dev/projects/kol-mirror/` — `.kol` + `docs` copied from the iMac's kol-mirror (rsync, links kept). A wrong first copy of kol-monitor's sits in `kol-mirror/_tmp/2026-10-13-monitor-copies/` and `_tmp/2026-10-13-obsidian-scp-copies/`
- Memory `help-means-tell-not-do` — when the user drives a task and asks how, give the command, don't run it

## Current State

### Working
- `ref remote scp` renders; `ref --lint` 28 cards clean. KeyboardCleanTool is installed on the MBP

### Known Issues
- iMac tmux attach from Kitty needs `TERM=xterm-256color` (or one `kitten ssh` to copy terminfo); the attach line for the iMac is not on a card

## Next Steps
None.
