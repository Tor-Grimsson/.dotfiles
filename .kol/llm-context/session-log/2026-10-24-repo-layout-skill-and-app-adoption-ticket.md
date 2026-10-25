# Session: /repo-layout skill and the app adoption ticket

**Date:** 2026-10-24
**Agent:** Grim (Claude)
**Summary:** New `/repo-layout site|app` skill puts a repo's hand-rolled layout on the shipped KOL frame; the missing app adoption playbook was ticketed to kol-ds-ui, shipped, and wired back in.

## Changes Made

### Files Modified
- `claude/skills/repo-layout/SKILL.md` (new) — `site` → SiteLayout (kol-framework), `app` → AppShell (kol-shell). The user picks; a bare call asks. Reads kol-ds-ui's adoption playbooks live, retires the local layout to `_tmp/`, walks at 1440 and 390. Hub and Studio out of scope (layout + presets).
- `ref/skill.md` § build — `/repo-layout` row.
- `lobby/outbox/AppAdoptionPlaybook.md` + `lobby/INDEX.md` — receipt filed, returned closed, remainder done.
- kol-ds-ui `lobby/inbox/AppAdoptionPlaybook.md` + its `INDEX.md` — the ticket (kol-ds-ui closed it with `docs/operations/07-apps-tier/09-app-adoption.md`).

### Features Added/Removed
- `/repo-layout` skill.

## Current State

### Working
- Both frames have a playbook: `08-site-adoption.md`, `09-app-adoption.md`. `ref --lint` and `bin/lobby --lint` clean. The lobby watch caught the return live.

### Known Issues
- `/repo-layout` not yet run on a real repo.

## Next Steps
1. Run `/repo-layout` on the first consumer repo.
