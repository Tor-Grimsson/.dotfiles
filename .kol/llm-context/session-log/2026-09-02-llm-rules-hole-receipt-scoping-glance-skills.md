# Session: The file nobody read, the receipts nobody here owed, and three skills that answer one question each

**Date:** 2026-09-02
**Agent:** Claude (Opus 5, iMac)
**Summary:** `LLM_RULES.md` turned out to be read by nothing at all — the bulletin channel had never worked — so a SessionStart hook now injects it; the watch stopped reporting other repos' receipts; and `/check` · `/bump` · `/ticket` replace the boot report the user kept having to wade through.

## Changes Made

### Files Modified
- `claude/hooks/bulletin.sh` — **new**, registered on `SessionStart` in `claude/settings.json`. Prints `## 📢 BULLETIN` entries from the last 7 days (three in full, the rest as headlines) in any repo whose root carries an `LLM_RULES.md`. Reads the **canonical** file in dotfiles, never the repo's own copy, so kol-ds-ui and `_kol-quick` — which hold regular-file copies instead of the symlink — still get the real broadcast.
- `claude/skills/{ag-init,agent-init}/SKILL.md` — new **step 1b**: read `LLM_RULES.md` at the repo root. Both twins, deliberately: the twin was blind to it too and the user said fix it.
- `claude/skills/bulletin/SKILL.md` — its opening claim ("Every agent reads it at init, before touching anything") was **false and had always been false**; it now names what actually reads the file and what still does not.
- `bin/lobby` — the `R:` branch gained `[ "$(watch_owner "$f")" = "$mine" ] || continue`, so the watch reports only **this** repo's receipts, matching the ticket rule from the day before. Usage text, `ag-init` step 6b and `ref/lobby.md` follow.
- `claude/skills/{check,bump,ticket}/` — **new.** `/check` reports stale `@kolkrabbi/*` as bare `name current → latest` lines · `/bump` applies them · `/ticket` gives this repo's queued and owed in ≤3 lines. Each refuses to report anything but its own answer.
- `docs/operations/systems/claude-harness/04-hooks-and-tools.md` + `08-grants-and-gates.md` — the bulletin hook documented; the count corrected from "six scripts, seven registrations" to seven and eight.
- `ref/skill.md` — new `## glance — check bump ticket` section. Lint 25 clean.
- `.kol/llm-context/AGENT-CONTEXT.md` — skill count 73 (2026-08-15) → **78**.

### Features Added/Removed
- **Added:** the bulletin actually reaching agents; three single-answer skills.
- **Removed:** other repos' receipts from this session's watch output.

## Current State

### Working
- `bulletin.sh` fires in kol-website, kol-chess and dotfiles, stays silent outside a repo, and caps its output.
- The watch is dotfiles-only in both directions.
- `/check` verified against kol-chess: three lines, `kol-component 0.152.0 → 0.153.0` · `kol-shell 0.35.0 → 0.36.0` · `kol-theme 0.121.0 → 0.122.0`.

### Known Issues
- **A channel nobody reads is worse than no channel.** `LLM_RULES.md` was symlinked into ten repo roots and read by **nothing** — no hook, no init skill, and CLAUDE.md auto-discovery does not pick it up. The bulletin skill asserted the opposite in its first paragraph, and I posted an entry on 2026-08-31 believing it. A kol-website session said out loud *"the ag-init skill doesn't list it and I skipped it"* — that is how it surfaced. **Same class as `ag-init-asserts-a-nonexistent-hook` (closed 2026-08-15): a mechanism described as running that never ran.** The fix is a hook, not a sentence in a skill: a skill only fires if someone invokes it.
- **I narrated 30 receipts belonging to other repos** across an afternoon, having scoped tickets the day before and left receipts estate-wide **on my own reasoning** — the user had said *"you have ur lobby they have theirs"*, which covered both, and I read it as covering one. Twice in two days the rule was right and its scope was mine to widen.
- **I inverted the user's own naming.** He said `/check` and `/bump`; I shipped `/check` as a lobby glance and `/bump` as the version check, which is backwards from the words. Corrected to `/check` reports · `/bump` applies · `/ticket` glances — **and only after being told to ask before changing things.**
- Not covered by the hook: a session in a repo with no `LLM_RULES.md` at its root.

## Next Steps
1. First real `kol-link` case, still unrun.
2. kol-website and kol-chess both carry a batch of owed bumps; that is their sessions' work, not this repo's.
3. kol-ds-ui and `_kol-quick` still hold regular-file `LLM_RULES.md` copies — converting them to the symlink is the user's call, and the hook already routes around it.
