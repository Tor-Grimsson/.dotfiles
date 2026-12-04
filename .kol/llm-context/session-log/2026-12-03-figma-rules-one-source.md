# Session: Figma rules, one source

**Date:** 2026-12-03
**Agent:** Claude (Fable 5.2, MBP)
**Summary:** Every KOL Figma rule now lives once, in `claude/skills/kol-figma/`; the copies in the agent and the skill are gone and four rule docs came over from kol-ds-ui (plan 05).

## Changes Made

### Files Modified
- claude/agents/kol-figma-agent.md — its 16-law copy and the 28 icon rules cut; points at `LAW.md` and `ICONS.md`
- claude/skills/kol-figma/SKILL.md — the second law list replaced by a law-to-audit-rule lookup and a map of the folder
- claude/skills/kol-figma/ICONS.md (new) — the icon rules, moved whole
- claude/skills/kol-figma/PAGE-SETUP.md, FILE-SETUP.md, ICON-WORK.md, ICON-FORMS.md (new) — from kol-ds-ui `docs/operations/10-figma/`
- claude/skills/kol-figma/scripts/one-source.sh (new) — fails when a law or icon rule is restated, or a rule is pointed at in another repo
- LAW.md law 24, kol-ds, kol-icon, audit.js comment, claude/memory/MEMORY.md — repointed
- .kol/llm-plan/05-figma-one-source.md (new) — the plan, statuses marked
- `_local/` made in dotfiles; originals kept in `_local/retired/001-figma-rule-copies/`
- Also this session, after the earlier log: `/arc` rules gained "nothing loose in `retired/`, related files may share a folder"

## Current State

### Working
- `one-source.sh` is clean; the old agent file restated 15 laws.
- The `figma-law` hook hands `LAW.md` (24 laws) to Figma calls and kol-figma-agent launches.

### Known Issues
- kol-ds-ui still holds its four original docs, so those rules exist twice until its session retires them and leaves pointers. Asked twice, no reply yet. Goal file is marked blocked on this.
- The `figma-law` hook also fires on `ListAgents` (its matcher catches the word Agent), injecting the whole law for nothing.
- Figma audit ticket `figma-audit-preset-exception-general` still awaits a live run.

## Next Steps
1. When kol-ds-ui confirms, mark plan 05 W3.2 built and the goal done.

## Amended — 2026-12-03

- kol-ds-ui retired its four originals to `_local/retired/130-figma-rule-docs/` and left pointers at the old paths. Plan 05 is fully built; the goal is closed.
