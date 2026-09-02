# Session: The receipt watch, and the parser that manufactured stale 📌s

**Date:** 2026-08-30
**Agent:** Claude (Opus 5, iMac)
**Summary:** Closed the ag-init release-age ticket, built `lobby --watch` + `/ag-init` step 7b so a returned receipt wakes a live session, and fixed the `bin/lobby` field reader that had been reporting owed work that closed 27 days earlier.

## Changes Made

### Files Modified
- `claude/skills/ag-init/SKILL.md:29` — `pnpm outdated --config.minimum-release-age=0 "@kolkrabbi/*"`. Step **7b** added: arm `Monitor` with `~/.dotfiles/bin/lobby --watch`, `persistent: true`, unconditionally, report nothing.
- `claude/skills/agent-init/SKILL.md` — edited, then **reverted on the user's instruction**. It is a deliberate copy and stays different; `alias cl='claude /ag-init'` (`shell/.zshrc:168`) means ag-init is the live boot path.
- `bin/lobby` — new `--watch` (+ `receipt_pending`, `watch_stamps`, `watch_pending`, `watch_lobby`), usage row, dispatch case. **`receipt_field` rewritten** — last match wins, and both bold shapes are matched.
- `ref/lobby.md` — `lobby --watch` rows in `## lobby — scripts` and `## lobby — the receipt`. Lint 25 clean.
- `lobby/inbox/ag-init-kol-check-blind-to-fresh-versions.md` — `## ✅ RESOLUTION — 2026-08-30` appended.
- `lobby/INDEX.md` — queue row 🔵 → 🟠 `addressed`; Filed-elsewhere row 📌 → 🟢; two History lines.
- `lobby/outbox/mode-self-arms-from-its-own-docs.md` — the closing `Remainder here: none.` lifted out of a paragraph onto its own line.

### Features Added/Removed
- **`lobby --watch`** — polls this repo's `outbox/` on `LOBBY_WATCH_INTERVAL` (60s), prints one line per receipt that changed (`LOBBY RECEIPT — <slug> ← <dest> · <state> · owed: <what>`), and **exits when nothing is pending**, so arming it in a quiet repo costs one process and no notification. Pending = no `Last known`, or one still at 🔵 🟡 🟠; a 🔴 is an answer, not a wait.
- It is the **filer's** half of the pipeline. `lobby-return.sh` step 4 SendMessages a live session in the filing repo — but only if one happened to be live at close time. Otherwise the receipt sat until someone booted that repo and ran `/ag-init`. That was the block.

## Current State

### Working
- `--watch` **verified firing**, not just verified silent: run from kol-ds-ui at a 2s interval, `touch` on a pending stub emitted exactly one line. Background PID killed, `pgrep` confirms no orphan.
- `bin/lobby --lint` clean (six sections, every ledger); `bin/ref --lint` clean at 25.
- dotfiles owed **2 → 0** — both were false.

### Known Issues
- **The stale 📌 was a parser bug, not bookkeeping.** `receipt_field` read the **first** `**Key:** value` line and exited. A receipt is append-only: the header states the field on filing day, the closing block restates it. So it always read the filing-day value and never the answer — and it only knew one of the two bold shapes, missing the `**Remainder here: none.**` a closer actually writes. Every `/ag-init` since 2026-08-03 flagged `yona/SKILL.md:23` as owed after it was fixed.
- **Fixing it surfaced real owed work elsewhere** — kol-fxr 0→1 (`RailSettingsDisclosure`, 🔴 needs-ruling), kol-r2b2 21→22, kol-website 64→65. Those are other repos' rows; not touched.
- **DoD 3 of the ticket is unverifiable here** — a live `/ag-init` in a repo pinning a KOL version younger than a day. dotfiles has no `package.json`. State left 🟠, not 🟢.
- A receipt whose closing block buries `Remainder here:` mid-paragraph is still unreadable by any parser. `kol-website/lobby/outbox/tone-of-voice-skill-and-agent.md` does exactly that and reads as "not returned yet".

## Next Steps
1. Boot kol-client-hrafn and confirm step 6 now lists the stale KOL pins — the last DoD item.
2. Rule on `kol-fxr/RailSettingsDisclosure` (🔴 needs-ruling since 2026-08-28) — the parser fix made it visible.
3. Consider whether `lobby --lint` should also reject a receipt that states `Remainder here:` only inside a paragraph.
