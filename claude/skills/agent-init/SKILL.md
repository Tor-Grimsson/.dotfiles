---
name: agent-init
description: Load the repo's agent context for a new session — ARCHITECTURE, AGENT-CONTEXT, latest session log, the docs index, and any lobby receipts owed back to this repo
allowed-tools: Read, Glob, Bash, Skill
---

# Agent Initialization

Load the agent-context protocol for the current repo. Works in any repo that carries it.

## Locate the context directory

Check in order, use the first that exists:

1. `.kol/llm-context/` (**the current convention** — machinery at repo root, hidden)
2. `.claude/llm-context/` (legacy, vault-style merged into the Claude dir)
3. `.llm-context/` (legacy, at repo root)
4. `docs/llm-context/` (legacy, scaffolded-repo style)

If none exists, say "No agent context found here (looked for `.kol/llm-context/`, `.claude/llm-context/`, `.llm-context/` and `docs/llm-context/`)." and stop.

## Steps

1. Run `uname -m` to name the machine — `arm64` = Apple-Silicon **MBP**, `x86_64` = Intel **iMac**. Detect it; never ask which machine.
1b. **Read `LLM_RULES.md` at the repo root** (skip silently if absent). Its `## 📢 BULLETIN` section is how the estate announces anything an agent must know *before* it starts. A `SessionStart` hook now injects fresh entries too, so this step is the belt to that hook's braces — read it anyway; the hook only prints the last 7 days.
2. Read `<ctx>/ARCHITECTURE.md` — load-bearing decisions and constraints
3. Read `<ctx>/AGENT-CONTEXT.md` — current project state. Then, if `docs/documentation/INDEX.md` exists, read it (and `docs/INDEX.md` if present) — the vault index. This is **awareness, not study**: it maps what the repo has documented so the laws can be found by name before anything is improvised. `.kol/` carries history and state; `docs/` carries the rules. No index → silent, no error, no mention.
4. Find the most recent session log in `<ctx>/session-log/` (sort by date) and read it
5. Check `<ctx>/session-bridge/` for `handoff-*.md`. If the newest handoff's timestamp is newer than the newest session log, read it too — it carries in-flight state the log doesn't. Otherwise skip.
6. **KOL-update check** (guard: only if `package.json` declares an `@kolkrabbi/*` dependency — otherwise skip silently). Check for newer published versions: `pnpm outdated --config.minimum-release-age=0 "@kolkrabbi/*"` if `pnpm-lock.yaml` exists (**the flag is not optional** — pnpm 11 hides anything published in the last 24 hours and the DS publishes several times a day), else `npm outdated "@kolkrabbi/*"`. Registry unreachable (offline) → note it in one line, move on. **Report only — never bump or install in this step.**
7. **Receipts — what this repo filed elsewhere** (guard: only if `lobby/outbox/` exists — otherwise skip silently). Read every stub. Two classes matter and nothing else does: a receipt whose **`Remainder here:` is not `none`** (📌 — the destination closed the ticket and left work **here**), and one still at 🔵 🟡 🟠 (filed, no news — so it does not get re-filed today). A 🟢 with `Remainder here: none` is history; stay silent on it. **Report only** — never start the remainder, never change a state, and never call anything "open" the ledger has not. Protocol: `~/.dotfiles/docs/operations/systems/lobby/02-lifecycle.md` § The return receipt.
8. Say **one line**: "Context loaded — on the **\<iMac|MBP\>**." Then stop. **Report nothing you read** — no summary of the session log, the handoff, the docs index, the open items or the repo state, in any shape. It is all in context; the user asks when he wants it. Only three **flags** may follow, one short line each and only when true: a **legacy** context location (2–4) → "Legacy layout — run `/kol-migrate-structure`"; stale KOL packages from step 6 (`name current→latest`, ask before bumping — apply **only on explicit OK**); a step-7 receipt carrying a 📌 remainder or still at 🔵 🟡 🟠. A flag is one line, never a table, never a paragraph.
9. **STOP and WAIT** — do not start any work until the user specifies a task

If you find yourself proposing something that contradicts ARCHITECTURE.md, flag the contradiction to the user before acting. Those rules can be broken — but only deliberately.
