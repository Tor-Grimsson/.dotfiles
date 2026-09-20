# Session: hard-mirror-remote git recipe documented

**Date:** 2026-09-20
**Agent:** Claude (Opus 5, MBP)
**Summary:** Folded a user-supplied `fetch` + `reset --hard` + `clean -fd` recipe into the git reference doc and ref card; answered a few lookup questions (kol-website in the repo-map, `monitor.kolkrabbi.io`, `agent-grant` vs `config-grant`).

## Changes Made

### Files Modified
- `docs/documentation/17-git/01-git.md` — new "Discard everything — hard-mirror the remote" subsection under Undo (3-step table + reflog-gap warning); `updated` bumped.
- `ref/git.md` — new `hard-mirror remote` card block; `clean -fd` / `clean -nd` / `reset --hard origin/X` rows added to the `## flags` block.

### Features Added/Removed
- None — documentation only.

## Current State

### Working
- `ref --lint` clean at 27 cards.

### Known Issues
- None found this session.

## Next Steps
1. User asked to check `github.com/Tor-Grimsson/repo-mono` for an umami-style metrics subdomain — not completed (gh unauthenticated locally, WebFetch call was interrupted). Still open.
