# Session: The watch goes estate-wide, and the DS round trip gets a link

**Date:** 2026-08-31
**Agent:** Claude (Opus 5, iMac)
**Summary:** Closed both lobby tickets, widened `lobby --watch` to every registered lobby in both directions, cut the KOL-version check out of `/ag-init`, and built `bin/kol-link` so a consumer can run a KOL package from the kol-ds-ui source instead of waiting for a publish.

## Changes Made

### Files Modified
- `bin/lobby` — `watch_lobby()` → `watch_estate()`: walks the registry instead of resolving one lobby from cwd, and stamps **two** things per lobby — outbox `## RETURNED` counts (a receipt coming back) and inbox entry files (a ticket landing). New `watch_owner()` names the repo in each line. Outbox stamping is now ONE `xargs grep` per lobby, not one per file: 196 spawns per tick cost 1.57s, the single call costs 0.16s, and this runs forever on a 60s timer. 🗄️ collections skipped, same rule as `lobby-inbox.sh`.
- `bin/kol-link` — **new.** Points `node_modules/@kolkrabbi/<pkg>` at the kol-ds-ui source. `--status` · `--list` · `--off` · refuses a package the repo does not declare · checks the consumer's vite config and prints missing entries without editing it.
- `claude/skills/ag-init/SKILL.md` — step 6 (the `pnpm outdated "@kolkrabbi/*"` boot report) **cut**; `/claude-npm` already does it on demand and the DS publishes several times a day, so it was pure churn. Steps renumbered 7→6, 7b→6b, 8→7, 9→8; 6b rewritten for the estate-wide two-way watch; the flags line lost the stale-package flag.
- `claude/packages/scaffold/03-scaffold-llm-context/LLM_RULES.md` — BULLETIN entry for `kol-link` (user-invoked). Reaches the ten symlinked repos; **kol-ds-ui and `_kol-quick` hold local copies and will not see it.**
- `ref/lobby.md` — both `--watch` rows rewritten for the new scope. `ref/repo.md` — new `## kol-link — ds source links` block with an `[e]` example. Lint 25 clean.
- `docs/scripts/22-kol-link.md` — **new** reference doc; row added to `docs/scripts/INDEX.md`.
- `docs/operations/systems/lobby/02-lifecycle.md` — new `## Linked development — 🟠 while the source is on disk`: who edits (DS agent), who verifies (consumer), 🟠 while linked, 🟢 only on a published version checked once.
- `lobby/` — both tickets closed via `bin/lobby-close`, rows moved Queue → Closed, Queue now reads **Empty**. Receipt stub written at kol-fxr, which had none.
- `.kol/llm-context/AGENT-CONTEXT.md` — the `Last known` vs `## RETURNED` design call moved here from the closed ticket (lobby law: a decision is never a lobby row).

### Features Added/Removed
- **Two-way, estate-wide ticket monitoring.** One Monitor in any session now reports movement in all nine lobbies: `LOBBY RECEIPT — <repo>: <slug> ← <dest>` and `LOBBY TICKET — <slug> → <repo>`. The arrival half did not exist before — `lobby-inbox.sh` fires once at SessionStart, so a ticket landing mid-session was invisible until the next boot.
- **Linked development.** `kol-link component` in any consumer, `kol-link --off` to restore.
- **Removed:** the KOL-version report at boot.

## Current State

### Working
- Both watch directions verified by running them, twice — once naive, once after the single-grep rewrite. Cross-repo proof: the event happened in **kol-fxr** while the watch ran from **dotfiles**, and it emitted.
- `kol-link` verified in kol-chess (link → status → `--off`, restored **byte-identical**), in `kol-website/apps/web` (monorepo: run it in the app folder, it links into that app's `node_modules`), and against a scratch fixture with a deliberately broken vite config, which drew all three warnings.
- `bash -n` clean on both scripts; `help-lint` passes `kol-link`; `lobby --lint` and `ref --lint` clean; dotfiles queue 0, owed 0.

### Known Issues
- **`pnpm install` cannot undo a link, and finding that out cost kol-chess a package.** With the symlink present pnpm reads it as satisfied and says *Already up to date*; remove the link first and it **still** says that — lockfile and `.modules.yaml` both still match. `--force` changed nothing; deleting `.modules.yaml` changed nothing. The store entry was never gone, only the top-level link, and I restored it by hand from the `.pnpm` path. `--off` now restores from a record written at link time (`node_modules/.kol-link`) and never asks pnpm to notice.
- **A tool that cries wolf gets ignored on the day it is right.** The first vite check demanded the *linked* package be in `resolve.dedupe` and warned on chess's correct config. What needs deduping is what the linked package **drags in** — its react, its own `@kolkrabbi/*` deps, all resolved from the DS workspace.
- **I claimed kol-website does not use the DS.** It uses about ten packages; my grep went two folders deep and missed `apps/web` · `apps/studio` · `apps/brand` · `packages/content`. A negative result from a search whose depth was never checked is not a finding. The user corrected it.
- Seven of the eight consumer repos have never carried the vite config additions; the first link in each will print them.
- The watch only runs while a session is open. A launchd agent is the answer for notification with no session — not built, and not asked for.

## Next Steps
1. First real linked-dev case — pick a live DS ticket and run it linked end to end before publishing.
2. kol-ds-ui and `_kol-quick` hold local `LLM_RULES.md` copies; paste the bulletin entry there or convert them to the symlink (the user's call).
3. Decide the `Last known` vs `## RETURNED` duplication now sitting in AGENT-CONTEXT open items.
