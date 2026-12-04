# LLM Rules

The boot file for any repo carrying the `.kol/` agent-context convention. **Generic** — every
project-specific fact lives in `.kol/llm-context/`, never here. One source at
`~/.dotfiles/claude/packages/scaffold/03-scaffold-llm-context/LLM_RULES.md`, symlinked into each repo root.

---

## ⚠️ STARTUP PROTOCOL — READ THIS FIRST

**When the user says "read `LLM_RULES.md`" (or on session start):**

1. **READ** `.kol/llm-context/ARCHITECTURE.md` — load-bearing decisions + constraints.
2. **READ** `.kol/llm-context/AGENT-CONTEXT.md` — current project state.
3. **READ** the latest session log in `.kol/llm-context/session-log/` (newest by date).
4. **CHECK** `.kol/llm-context/session-bridge/` for `handoff-*.md`. If the newest handoff is
   newer than the newest session log, **read it too** (same-date: handoff wins). Otherwise skip.
   Full protocol: `.kol/llm-context/session-bridge/README.md`.
5. **STOP** and say "Context loaded. What would you like me to work on?"
6. **WAIT** for the user to specify the task.

**Do not:** skip the context files · start before the user names a task · propose anything that
contradicts `ARCHITECTURE.md` without flagging the contradiction first.

If the user asks "Do you understand?" / "Outline the task?" — answer with a plan before acting.

---

## 📢 BULLETIN (dated — newest first; prune entries older than a month)

Announcements every repo must hear at init. This file is symlinked into each repo root, so
one entry here reaches every agent. Cite the version, name the old behaviour, say what a repo
must do.

- **2026-10-28 · kolkrabbi.io subdomains are one word, singular, naming the thing.** The app
  folder, hosting project and subdomain carry the same word (`apps/metric` · `kol-metric` ·
  `metric.kolkrabbi.io`); a renamed subdomain keeps its old name as a permanent redirect. A new
  app or subdomain follows it. Law + live table: kol-website `docs/operations/02-infrastructure/01-hosting-dns.md`.
- **2026-10-02 · `PageHeader` is in `kol-component`, not `kol-shell` (since `kol-shell@0.41.0`,
  2026-09-03).** Same component, same props; kol-shell does not re-export it, so a page that still
  imports it from kol-shell throws on load. Change the import to `@kolkrabbi/kol-component`.
- **2026-10-02 · `kol-hardware@0.4.0` — `Knob` and `Fader` no longer open `ParamSheet`.** A 500ms
  touch hold now calls `onHold({ label, value, min, max })`; render `ParamSheet` yourself from
  whatever holds the control. Without `onHold` a held touch is just a drag. Affects monitor,
  mirror, fxr. Needs `kol-component` ≥0.237.0 and `kol-theme` ≥0.163.0.

---

## 🔔 Protocol update — 2026-07-11

The documentation + llm-context protocol is now **unified** across kol-system repos (most have upgraded):

- **Plans** live in their own folder `.kol/llm-plan/` — one `NN-slug.md` per plan (`01-parking-lot.md` = backlog). Not a single `llm-context/plan.md`.
- **`history.md` → `HISTORY.md`** — uppercase marks it a system/protocol file.

---

## What lives where

Everything project-specific is under `.kol/llm-context/` — this file never carries it:

- `ARCHITECTURE.md` — the project's load-bearing rules + invariants.
- `AGENT-CONTEXT.md` — what the project is, current state, gotchas, contracts.
- `HISTORY.md` — the *why* (decisions, alternatives). · `.kol/llm-plan/` — speculative plans (one `NN-slug.md` per plan).
- `session-log/` — concluded sessions. · `session-bridge/` — in-flight handoffs.
- `.kol/docs-framework/` — the kol-docs spec this repo's `docs/` conform to.

---

## House rules (every repo, every agent)

- **Log only when asked.** Session logs + `AGENT-CONTEXT` updates happen via `/log-work` on
  explicit request — never as a reflex at task end.
- **The user owns git.** Never run git or commit unprompted; leave the tree ready for them.
- **No over-engineering.** Make only what's asked; edit over create; retire dead code to `_local/retired/`,
  never delete (no backwards-compat hacks); apply exact values when the user gives a concrete number.
- **Junk → gitignored `_local/`.** Scratch and working screenshots in `_local/tmp/`, retired files in `_local/retired/`; none of it hits the repo root.
- **Filenames.** Protocol files UPPERCASE (`LLM_RULES.md`, `ARCHITECTURE.md`, `AGENT-CONTEXT.md`,
  `HISTORY.md`, `README.md`, `SKILL.md`); content kebab-case (plans `llm-plan/NN-slug.md`, session logs).
