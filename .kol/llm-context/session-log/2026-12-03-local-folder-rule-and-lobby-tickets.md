# Session: _local folder rule, archive ledger, lobby tickets

**Date:** 2026-12-03
**Agent:** Claude (Fable 5.2, MBP)
**Summary:** `_local/` (retired, tmp, screenshots, trash) replaced `_tmp/` as the estate rule and got a written procedure; three lobby tickets closed, one left waiting on a Figma run.

## Changes Made

### Files Modified
- docs/operations/systems/claude-harness/09-local-folder.md (new) — the layout, the README text every repo copies, the archive-session sort, the retired index and archive ledger
- claude/CLAUDE.md — Repo hygiene rewritten for `_local/`; tmp is purgatory, trash is what can be deleted; points at 09
- claude/skills/kol-docs-md, scaffold-docs-system — `docs/documentation/` and `docs/operations/` hold only `NN-<topic>/` folders plus INDEX
- docs/operations/06-explorations/ — the loose doc moved in as `01-bookmark-sidebar.md` with an INDEX; links updated
- `_tmp/` wording swapped for `_local/` across 18 skills, agents and docs; `.gitignore` has both lines
- bin/bucket-tree.sh — writes to `docs/operations/systems/cdn` (was a retired path); knows the private `kol-print-master` bucket; trees re-snapshotted
- claude/skills/kol-figma/scripts/audit.js — preset exception is structural (LAW 15), no longer a name regex
- kol-foundry joined the lobby (its `lobby/` folders, ledger, registry rows here)
- kol-fxr `_local/README.md` — tmp and trash rows corrected

## Current State

### Working
- Normal work: scratch in `_local/tmp/`, pictures for the user in `_local/screenshots/`, things taken out of the tree in `_local/retired/` with an index row.
- Archive session (only on his word): each entry is retired or trash, the agent makes the call (code and anything worth a second look is kept; playwright pictures, recordings, tool output, throwaway data are trash). He makes the zip and moves it to `/Volumes/dev/_local-dev-archive/` on the iMac; the agent writes only the record.
- kol-ds-ui and kol-branding were sorted today by their own sessions.

### Known Issues
- Figma audit fix is syntax-checked only; the live run hit the Figma tool call limit. Ticket `figma-audit-preset-exception-general` stays open.
- Dotfiles' own `_tmp/` is unsorted.
- kol-fxr's archive restarted numbering at 001 and is named `retired.zip`, both against the rule; put to the user by that session.
- No written rule for heavy media or binaries under `docs/` (kol-branding has a repo-only ruling).

## Next Steps
1. Re-run the kol-figma audit on `◇ metrics--kol-ds-ui` page 01 Parts; expect 0 `sheet-wrapper` errors, then close the ticket.

## Amended — 2026-12-03

- New skill `/arc` (`claude/skills/arc/SKILL.md`): runs the archive session on a repo's `_local/`; `/arc ledger` writes the archive record after he has zipped. Listed in `ref/skill.md`, `02-skills.md`, the harness INDEX and `claude/CLAUDE.md`.
- `09-local-folder.md` settled: the agent decides retired or trash itself in an archive session; he makes the zip and moves it; the agent writes only the record.
