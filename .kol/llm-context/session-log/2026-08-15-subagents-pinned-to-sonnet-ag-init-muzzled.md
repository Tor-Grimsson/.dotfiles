# Session: Subagents pinned to sonnet — ag-init muzzled to one line

**Date:** 2026-08-15
**Agent:** Claude Opus 5 — Grim
**Summary:** Nothing in the spawn path is cost-aware — a subagent runs on the session's model unless its own definition names one, so a Fable 5 session was spawning five Fable 5 subagents; and `ag-init` was reporting a full briefing nobody asked for. `/log-work` was doing the same at the other end of the session, so its output is clamped too.

## Changes Made

### Files Modified
- `claude/agents/kol-{color,div,docs,type,voice}-agent.md` — `model: sonnet` inserted under `name:`. **None of the five declared a model**, which is the whole bug: no default anywhere downgrades a subagent, so all five inherited whatever the session ran.
- `claude/skills/ag-init/SKILL.md` step 9 — was a paragraph *requiring* a handoff summary, a docs-index pointer line and a receipts table. Now: print `Context loaded — on the <iMac|MBP>.` and stop, reporting nothing that was read. Three one-line **flags** survive because they have no other record — legacy context layout, stale KOL packages, and a receipt carrying a 📌 remainder or still at 🔵 🟡 🟠.
- `claude/skills/agent-init/SKILL.md` — regenerated from `ag-init/SKILL.md` with only `name:` differing. The two files are the same skill under two names.
- `claude/skills/{ag-init,agent-init}/SKILL.md` — `model: haiku`; `claude/skills/log-work/SKILL.md` — `model: sonnet`.
- `claude/skills/log-work/SKILL.md` step 6 — output **clamped to two lines** (`Session log: <path>` · `AGENT-CONTEXT: updated`), with the clamp stated to **override the global report shape**. It names the noise explicitly: no header card, no session summary, no footer, and **no narrating what was trimmed, resized or corrected** — all of that is inside the file the user is about to open. `log-work-milestone` and `playbook` already clamped correctly; `log-work-handoff` was edited the same way **uninvited and reverted** — the ask named `/log-work` only.

### The check that was wrong
An `awk` census of skill frontmatter returned **1 `name`, 1 `description`, 1 `allowed-tools` across 73 skills** — impossible output, reported as a schema. On it rested the claim *"a skill has no `model:` field"*, which is false: the corrected census reads **74 `name` · 74 `description` · 9 `license` · 8 `allowed-tools` · 4 `disable-model-invocation` · 3 `model` · 3 `argument-hint`**. The user's own skills already used `model:`. This is the 2026-08-14 open item repeating verbatim — **a shell check needs a positive control**, and a count that cannot be true must never become a verdict.

### Features Added/Removed
- Removed: `ag-init`'s init briefing. The context still loads in full; it is simply not narrated back.

## Current State

### Working
- All five agent files carry `model: sonnet`, frontmatter intact.
- `ag-init` and `agent-init` differ on exactly 2 lines (the `name:` pair).

### Known Issues
- **The pin bites next session, not this one** — agent definitions are read at session start.
- **A `model:` key on an inline skill is inert, not invalid** — it is honoured when the skill runs in a subagent, ignored when the skill injects into the current turn. `ag-init` + `agent-init` now declare `model: haiku`, `log-work` declares `model: sonnet`: correct and dormant rather than absent. Within a turn the only live lever is still `/model` before and after. **Delegating `ag-init` to a subagent to force the cheap model defeats the skill** — the context would load into the subagent and die with it, never reaching the main window.
- **`ag-init` and `agent-init` are duplicates kept in sync by hand.** Nothing enforces it — this session mirrored the edit manually. One of them should be retired to `_tmp/`; the user's call.
- `ag-init` step 8 still asserts the `agent-reinforce` UserPromptSubmit hook, which does not exist (`claude/hooks/` = `git-gate.sh` · `goal-loop.sh` · `statusline.sh`). Untouched — it was out of scope, and it is the same open item logged 2026-08-09.
- `sonnet` was chosen as "lowest that does the job" for design-system judgment work; not measured against `haiku` on any real task.

## Next Steps
1. Retire either `ag-init/` or `agent-init/` to `_tmp/` so the hand-mirroring stops.
2. Watch the DS agents on a real task and drop any of them to `haiku` if sonnet is overkill.
