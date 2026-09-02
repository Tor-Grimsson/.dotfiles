# Session: Ticket arrivals scoped to this repo, and the watch's first real batch

**Date:** 2026-09-01
**Agent:** Claude (Opus 5, iMac)
**Summary:** The estate-wide watch went live and immediately proved both halves — it also proved that emitting OTHER repos' inbox arrivals is noise, which the user ruled out; receipts stay estate-wide, tickets are now this repo's only.

## Changes Made

### Files Modified
- `bin/lobby` — `watch_estate()` resolves `mine` from cwd again (the way `watch_lobby()` used to) and the `T:` branch drops anything whose owner is not this repo. The `R:` branch is untouched and stays estate-wide. The comment states the split as the reason it exists: **a receipt is yours wherever you sit because you filed it; a ticket landing in someone else's inbox is their queue, and their boot hook announces it when they get there.** Usage text rewritten to match.
- `claude/skills/ag-init/SKILL.md` — step 6b no longer tells the agent to "report it, start it only if it is this repo's". Other repos' queues are never emitted at all.
- `ref/lobby.md` — the `--watch` row now reads "a receipt back from ANY lobby · a ticket landing in THIS inbox". Lint 25 clean.

### Features Added/Removed
- **Removed:** inbox-arrival emission for repos other than the one the session is in.

## Current State

### Working
- The watch ran the whole session and carried **16 receipts** back from kol-ds-ui without anyone going repo to repo — 13 for kol-website, 3 for kol-chess. That is the thing the user asked for on 2026-08-31, working unprompted.
- Consolidated for kol-website: `kol-component ≥0.149.0` · `kol-theme ≥0.116.0` · `kol-workshop ≥0.25.0`, then delete each ticket's stopgap; seven want a re-check on a real phone. For kol-chess: `kol-chess ≥0.10.0` · `kol-shell ≥0.31.0` · `kol-theme ≥0.112.0` · `kol-component ≥0.148.0`.
- kol-ds-ui shipped `kol-chess@0.10.0` during the session, and kol-chess's own `vite.config.js` gained an `onnxruntime-web` exclusion — both from other sessions, both noted, neither touched here.

### Known Issues
- **Two receipts disagree about one file.** `CardFeatureZoomScale` says KEEP `apps/web/hooks/useMobileActiveCard.js` because the shared attention state had not shipped; `CardSetInViewAttention` then shipped it and says DELETE the hook, its call in `Home.jsx`, and the `.is-viewing` block. The newer one wins, but only above `kol-component@0.149.0` — whoever works kol-website reads them in order or deletes the hook too early.
- **I narrated three kol-ds-ui ticket arrivals before the user stopped me**, and the defect was in the step wording I had written the same day ("report it, start it only if it is this repo's"). Reporting a queue this session cannot act on is the same noise as the DS-version churn cut hours earlier. **The rule is now in the code, not in a sentence an agent has to remember.**
- The user asked what the auto-mode setup screen was and how to reopen it: **`/auto-mode-setup`**, and it takes a scope answer — run it once wide rather than per repo. Nothing in this repo changed for it, and it does not touch the no-git / no-provisioning rules, which come from CLAUDE.md and the hooks.

## Next Steps
1. kol-website: one pass — three bumps, delete the stopgaps, then the phone re-checks.
2. kol-chess: four bumps; `ShellRailNoDrawerOnMobile` says confirm on device BEFORE deleting `src/MobileNav.jsx`.
3. First real linked-dev case with `kol-link`, still unrun.
