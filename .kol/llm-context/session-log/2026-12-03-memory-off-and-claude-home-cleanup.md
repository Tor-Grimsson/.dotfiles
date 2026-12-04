# Session: Memory off, session recordings and dotfiles _tmp cleared

**Date:** 2026-12-03
**Agent:** Claude (Fable 5.2, MBP)
**Summary:** Claude's built-in memory is switched off and its notes are gone; old session recordings left `~/.claude/projects`; dotfiles' `_tmp/` and `_archive/` were sorted into `_local/`.

## Changes Made

### Files Modified
- claude/settings.json — `"autoMemoryEnabled": false` (global, both machines once synced)
- claude/hooks/figma-law.sh — fires only on Figma calls and kol-figma-agent launches (it also fired on ListAgents)
- brewfile-gui, TOOLING.md — `font-meslo-lg-nerd-font` commented out as removed from the Mac
- docs/operations/systems/claude-harness/09-local-folder.md, claude/skills/arc/SKILL.md — no empty `_tmp/` or `_screenshots/` left at the repo root; the emptied folder goes to `_local/trash/`
- docs for sketchybar and `agent-system/04-memory.md` — paths repointed
- .kol/llm-plan/06-drop-claude-memory.md, 07-retire-session-recordings.md (new)

### Moved
- All 20 `~/.claude/projects/*/memory/` folders (355 files): retired, then trashed on his word
- 80 session recordings older than a week (6.3 GB) out of `~/.claude/projects` (now 2.4 GB): trashed on his word; a sample zipped to only 53%
- Dotfiles `_tmp/` (16 entries) and the tracked `_archive/` sorted with `/arc`: nine folders in `_local/retired/` (1.2 MB), the rest trashed. Record in `_local/SORTED.md` and `_local/retired/INDEX.md`
- He emptied `_local/trash/` himself

## Current State

### Working
- New sessions start with memory off. Not yet seen in a fresh session; the check is asking what number he said to remember (33344334): it should not know.
- `_local/` is the only out-of-repo folder at the dotfiles root.

### Known Issues
- Sessions already running keep memory on until restarted and may write new `memory/` folders.
- `_archive/sketchybar` left the repo, so the iMac's copy goes on its next sync.
- `claude/memory/` (29 hand-kept notes) and the `.kol/llm-memory` design with its docs are untouched; plan 06 W3 waits on his ruling.
- Dead humpty files in `~/.claude` (`.humpty-gate`, `.humpty-active`, `.humpty-grant`, `.caveman-active`) and two humpty lines in `bin/agent-grant`: proposed, not answered.
- Claude Code deletes recordings past 30 days by itself; plan 07 W3 waits on his ruling.
- Figma audit fix still awaits a live run.

## Next Steps
1. Restart the running sessions, then check no `memory/` folder came back.
2. His rulings on plan 06 W3 and plan 07 W3.

## Amended — 2026-12-03

- Memory off is confirmed: a fresh session asked whether it has a memory folder answered no.
- A session that was open before the switch (kol-foundry) wrote two notes and removed them on his word; its leftover `memory/` folder went to `_local/trash/`. Zero memory folders on the MBP.
- Still to do, his: restart the sessions that were open before the switch (kol-foundry, kol-ds-ui, kol-atlas, kol-fxr, kol-branding, kol-website).
