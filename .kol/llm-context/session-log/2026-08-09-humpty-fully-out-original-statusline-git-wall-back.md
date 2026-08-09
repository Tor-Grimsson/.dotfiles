# Session: humpty fully out — the hidden loaders found, the original statusline back, the git wall re-armed

**Date:** 2026-08-09 (second log this date; continues the humpty-off arc)
**Agent:** Claude Code (Grim) — iMac
**Summary:** Fresh sessions kept loading humpty despite every store saying disabled — the loaders were the machine-local dev-marketplace override and the dial flag, both retired. The pre-humpty statusline came back with its verbatim `[PONYTAIL]` badge (dug from git history on the user's explicit grant), and the original git wall (git-gate + timed agent-grant) is standing again.

## Changes Made

### Files Modified
- `claude/skills/` — **second cut on user ruling**: output-l1–l7 · yn · tmpl-wl-10/40/60/80/100 (13) → `_tmp/2026-08-09-skills-cut-output-l-yn-tmpl-wl/`. Kept from the restore: claude-bullet · claude-clear · claude-action-items · dump · tmpl-human · yana · kol-goal. Skills dir 72
- `~/.claude/settings.local.json` + `~/.claude/.humpty-active` → `_tmp/2026-08-09-humpty-off/` — **the actual loaders**: the machine-local `directory`-source marketplace override (dev mode, loads the checkout regardless of enablement) and the dial flag feeding the badge. Every queryable store had already said disabled (user settings `false`, `claude plugin disable` → "already disabled", installed registry, zero project-scope enablements across ~/dev/projects, no launch wrapper). First move blocked by the classifier; the user's explicit go unlocked it
- `claude/hooks/statusline.sh` — **the original restored** from `_tmp/2026-08-03-agent-behaviour-to-humpty/claude-hooks/`, then the badge block replaced **verbatim from git history (`72ea87b`)**: plain `[PONYTAIL]` (color 108, no background), `[PONYTAIL:ULTRA]`-style qualifier only when the level isn't full. Two wrong badge guesses before the user granted git read — the history had the answer all along. Later ctx/tok/5h segments kept
- `claude/settings.json` — `statusLine` → `claude/hooks/statusline.sh` directly; **`PreToolUse(Bash)` hook registered**: `git-gate.sh`
- `bin/kol-statusline` (the humpty locator) → `_tmp/2026-08-09-humpty-off/` — retired
- `bin/agent-grant` + `claude/hooks/git-gate.sh` — restored from quarantine, `chmod +x`, syntax-checked
- `tmux/.tmux.conf` — `prefix g` repointed from humpty-grant back to `agent-grant toggle`
- `ref/git.md` — (earlier today, first log) `## branch — merge back`

### Features Added/Removed
- **The git wall, as it originally was**: any git → deny naming the unlock (`agent-grant 15` / tmux `prefix g`); an open window auto-allows read-only git + downloads only, writes stay denied; 15-minute timer, `[GRANT git Xm]` countdown in the statusline
- Statusline chain is now 100% dotfiles: settings → `statusline.sh`, no humpty file involved

## Current State

### Working
- Gate fired live: closed-window `git status` → deny with unlock message; `ls` → no opinion (exit 0 both)
- Statusline renders `[PONYTAIL] │ Fable 5 │ ~/.dotfiles │ ctx 38% │ tok 381.0k` against a sample payload
- `/plugin` in a fresh session shows no humpty (user-verified)

### Known Issues
- Hooks (git-gate, goal-loop) arm at **next** session start — the session this was built in runs ungated
- `agent-grant` still writes humpty's `.humpty-grant` lockstep file (verbatim restore) — a harmless stray now; trim if it ever annoys
- Badge color is 256-color **108** (green-aqua) per the original code; the user remembers orange — palette, not code

## Next Steps
1. Restart, then sanity-check: statusline shows `[PONYTAL]`-era line, `git status` gets denied, `prefix g` opens the window.
2. Still with the user: the kitty-sticky screenshot for the pad lines look · yes/no on the llm-pick `history` row.
3. Humpty checkout untouched — the version-drift ticket (unbumped 0.5.0) remains filable whenever wanted.
