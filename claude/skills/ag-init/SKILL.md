---
name: ag-init
description: Load the repo's agent context for a new session — ARCHITECTURE, AGENT-CONTEXT, latest session log, the docs index, any lobby receipts owed back to this repo, and whether this repo's @kolkrabbi/* packages are behind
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
1b. **Read `LLM_RULES.md` at the repo root** (skip silently if absent). It is a **symlink to one shared file**, so its `## 📢 BULLETIN` section is how the estate announces anything an agent must know *before* it starts — a breaking package change, a retired convention, a new law. **Nothing else reads this file**: no hook injects it and CLAUDE.md auto-discovery does not pick it up, so if this step is skipped the announcement reaches no one. (Found 2026-09-01: a kol-website session answered *"I didn't read LLM_RULES.md — the ag-init skill doesn't list it"*, the day after a bulletin was posted to it. The claim that "every agent reads it at init" had never been true.) Report nothing from it unless a BULLETIN entry applies to work in this repo.
2. Read `<ctx>/ARCHITECTURE.md` — load-bearing decisions and constraints
3. Read `<ctx>/AGENT-CONTEXT.md` — current project state. Then, if `docs/documentation/INDEX.md` exists, read it (and `docs/INDEX.md` if present) — the vault index. This is **awareness, not study**: it maps what the repo has documented so the laws can be found by name before anything is improvised. `.kol/` carries history and state; `docs/` carries the rules. No index → silent, no error, no mention.
4. Find the most recent session log in `<ctx>/session-log/` (sort by date) and read it
5. Check `<ctx>/session-bridge/` for `handoff-*.md`. If the newest handoff's timestamp is newer than the newest session log, read it too — it carries in-flight state the log doesn't. Otherwise skip.
6. **Receipts — what this repo filed elsewhere** (guard: only if `lobby/outbox/` exists — otherwise skip silently). Read every stub. One class matters and nothing else does: a receipt whose **`Remainder here:` is not `none`** (📌 — the destination closed the ticket and left work **here**). Anything with `Remainder here: none` is silent — a 🟢 is history, and one still at 🔵 🟡 🟠 is waiting on another repo: nothing changes until that repo replies, so it is known (do not re-file it) and never reported. **Report only** — never start the remainder, never change a state, and never call anything "open" the ledger has not. Protocol: `~/.dotfiles/docs/operations/systems/lobby/02-lifecycle.md` § The return receipt.
6b. **Arm the lobby watch** (guard: only if `lobby/` exists — otherwise skip silently). Call the `Monitor` tool with `command: ~/.dotfiles/bin/lobby --watch`, `persistent: true`, description `lobby tickets + receipts`. **Arm it unconditionally, and it stays armed for the whole session** — one process asleep on a 60s timer is nothing next to a ticket that moves mid-session and finds no watcher. It watches **this repo, both directions** — and *out* means the whole life of a ticket this repo filed, not only its answer: `LOBBY OUT — <slug> → <dest> · inbox → done` fires the moment the destination moves it, which is news well before anyone writes a return — another repo's receipts and tickets are watched by that repo's own session: `LOBBY RECEIPT — <repo>: <slug> ← <dest> · <state> · owed: <what>` is a ticket that repo filed coming back answered (read the receipt, act on the remainder); `LOBBY TICKET — <slug> → <repo> · queued` is one landing in **this** repo's inbox (other repos' queues are theirs and are never emitted — their own boot hook announces them). Without the watch, movement waits for a boot to be noticed, which is the block this step exists to remove. **Report nothing about arming it.** **Re-arming is silent too:** the Monitor expires every 30 min — on each expiry notice, call `Monitor` again with the same arguments and write **no text at all**, not even "re-armed" or a recap of what fired. A re-arm line lands after the last real answer and buries it (user, 2026-10-17: *"ANSWER THE QUESTION in a way I can understand without scrolling"*). The last visible message must always be the answer.
6c. **KOL package check** (guard: only if a `package.json` at or above the cwd lists `@kolkrabbi/*` — otherwise skip silently). Run `pnpm outdated --config.minimum-release-age=0 "@kolkrabbi/*"` when a `pnpm-lock.yaml` exists, else `npm outdated "@kolkrabbi/*"`. In a monorepo run it in the **app's** folder (`kol-website/apps/web`), not the repo root. **The release-age flag is not optional** — pnpm 11 hides anything published in the last 24 hours and the design system publishes several times a day, so without it a repo that is a day behind reports clean. This is the same command `/scan` runs; on-demand and at-boot must never disagree. (Cut 2026-08-31 as boot churn, **restored 2026-09-02 on the user's instruction** — he wants this repo's own package state at boot, not only when he asks. Do not cut it again.)
7. Say **one line**: "Context loaded — on the **\<iMac|MBP\>**." Then stop. **Report nothing you read** — no summary of the session log, the docs index, the open items or the repo state, in any shape. It is all in context; the user asks when he wants it. **The one exception is a handoff step 5 read** (newer than the newest log): say so in one line naming the file and its **next intended action** — a handoff exists because the log does not carry in-flight state, and hiding it defeats step 5. **Never tell the user what to do about publish/push state or his own protocol (`/upig`)** — the agent cannot know it. Only three **flags** may follow, one short line each and only when true: a **legacy** context location (2–4) → "Legacy layout — run `/kol-migrate-structure`"; a step-6 receipt carrying a 📌 remainder; **stale `@kolkrabbi/*` from step 6c**, as bare `name current → latest` lines and nothing else — up to date, or no KOL packages here, says nothing at all. A flag is one line, never a table, never a paragraph — the package flag is one line per stale package.
8. **STOP and WAIT** — do not start any work until the user specifies a task

If you find yourself proposing something that contradicts ARCHITECTURE.md, flag the contradiction to the user before acting. Those rules can be broken — but only deliberately.
