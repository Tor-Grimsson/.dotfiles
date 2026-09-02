# Session: lobby-inbox SessionStart hook — the receiving half of the lobby

**Date:** 2026-08-15
**Agent:** Claude (Haiku 4.5, iMac)
**Summary:** Built `claude/hooks/lobby-inbox.sh` — a SessionStart hook that injects a registered lobby's inbox queue into any session booting in that repo, so filed tickets auto-start instead of waiting for someone to run /lobby-list.

## Changes Made

### Files Modified
- `claude/hooks/lobby-inbox.sh` — NEW. SessionStart hook: parses the lobby registry (`files/folders.md § lobby`, same parser as `lobby-peer.sh`), matches the session's cwd to a registered lobby's repo root, and if `inbox/*.md` is non-empty prints the queue + a START-now directive (ledger path, entry paths, oldest-first, states stay the user's call). Fail-open, silent on empty inbox or unregistered repo.
- `claude/settings.json` — registered the hook under a new `"SessionStart"` block.

## Current State

### Working
- Positive control passed: a scratch lobby (`~/.cache/lobbytest`, cleaned up) with one ticket → the hook prints the queue. Negative control: dotfiles' empty inbox → silent.
- The lobby now has both halves: `lobby-peer.sh` fires in the FILING session (ledger row · receipt · SendMessage a live destination); `lobby-inbox.sh` fires in the RECEIVING session at boot.

### Known Issues
- Hooks load at session start — a session already live when a ticket lands is only reachable via lobby-peer's SendMessage step; the boot hook can't retro-fire.
- Registry parser accepts only `~`-prefixed path cells (inherited from lobby-peer.sh); an absolute-path row would be invisible to both hooks.
- The session's trigger case self-resolved: kol-ds-ui's two inbox tickets (ListingCardSpec, KolSourcesPnpmResolution) were picked up by the live session there and moved to `done/` at 03:46/03:50 — its earlier "inbox empty" answer predated their landing.
- Found at init, unrelated: `.kol/llm-context/session-log/` was empty despite AGENT-CONTEXT citing logs by name (this file is now its first entry on this machine).

## Next Steps
1. Restart the kol-ds-ui session (or any lobby-repo session) to load the new hook.
2. User's call: whether `SessionStart` should also fire on resume/clear (currently no matcher = all source types).
