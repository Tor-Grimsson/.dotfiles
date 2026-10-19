---
title: Prune the machinery
description: From the 2026-10-08 workflow assessment. The agent apparatus (skills, memories, rules, ledgers) has outgrown the user's working memory and the agent's attention. Five steps to shrink it, fix contradictions, and keep it small.
_template:
  version: 1
  path: .kol/llm-plan/04-prune-the-machinery.md
  sync: skip
---

# Prune the machinery

**Goal:** fewer rules that all get followed, instead of many rules that all get half-followed.

**State:** DONE 2026-10-19 — 38 skills and 40 never-loaded memories retired to `_tmp/`, the four contradictions fixed, plain-words and paperwork-size rules written.

**Why:** 80 skills, 37 global feedback memories, about 13 `tmpl-*` reply-format skills, and rules that contradict each other across files. On 2026-10-05 the user said *"I have so many protocols going on I mentally cant get into every nook and crany."* The most repeated correction ("be more clear") produced more tools, not a better rule.

**Ground rules for the session:** nothing is deleted, everything leaves the tree through `_tmp/<date>-<what>/`. Each step ends with a short table for the user to approve before anything moves.

---

## 1. Prune skills: unused → `_tmp/`

- Count invocations per skill over the last 30 days from the transcripts in `~/.claude/projects/*/*.jsonl` (look for `<command-name>/<skill></command-name>` and Skill tool calls).
- Table: skill · uses in 30d · proposal (keep / merge into X / retire).
- Look closely at the reply-format family: `tmpl-*`, `simply`, `dump`, `what`, `bullet`, `claude-action-items`. If their purpose is "be clear", one good rule in `CLAUDE.md` should replace most of them.
- The mode family (`jana` / `yana` / `rosa` / `yona` / `nala`): `yana` is an alias of `jana`. Keep the ones that are actually used.
- Done when: the user has approved the table and the retired skills sit in `_tmp/`.

## 2. Merge memories, with a cap of about 15

- Sources: `claude/memory/` (global), plus each `~/.claude/projects/<repo>/memory/` reachable on this machine.
- Group the memories by theme. Clarity, lead-first, terse, no-options, footer, rank-or-noise and two-subjects are all one theme: "say it plainly, answer first, stop".
- Fold each theme into one `CLAUDE.md` rule, or into one memory if it needs its **Why**. Retire the merged files to `_tmp/`, and update `MEMORY.md`.
- Done when: the global memory count is ≤15 and every retired memory's rule exists in exactly one place.

## 3. Give every rule one home

Known contradictions; `CLAUDE.md` wins by default:

| Rule | `CLAUDE.md` says | Other file says |
|---|---|---|
| Removing code | never delete, move it to `_tmp/` | `LLM_RULES.md` (Code Style): "Remove unused code — Delete completely" |
| Session logs | never log unprompted | `LLM_RULES.md:108`: "When you complete significant work: create a new session log" |
| Ticket states | (user ruling 2026-10-05) do it, close it, never mention it again | the `lobby-inbox.sh` session-start text says "Ledger states stay the user's call"; `lobby-hygiene` law 4 says the same |

- `LLM_RULES.md` is the shared symlinked template, so fix it at its source (`claude/packages/scaffold/03-scaffold-llm-context/LLM_RULES.md`), which reaches every repo.
- Grep for any more conflicts while there (`delete`, `log`, `commit`, `options`).
- Done when: each rule above reads the same everywhere it appears.

## 4. Require plain words in replies

- Add one rule to `CLAUDE.md`: no internal labels in replies to the user — ticket states and emoji, hook names, "boot", "receipt", "remainder", grant windows. Describe the thing in plain words instead.
- Done when: the rule is in `CLAUDE.md` and the next session's replies don't use those words.

## 5. Size paperwork to the work

- Lobby: a one-line fix gets a one-line ledger row, and the History table gets one short line per event, not a paragraph. Write this into `lobby-hygiene` and `docs/operations/systems/lobby/02-lifecycle.md`.
- Session logs: the `log-work` format already says to be brief, so just check the skill text doesn't invite more.
- Done when: both texts state the size rule.

---

## Kill criteria

If step 1 shows most skills are used weekly, the problem is rule quality, not rule count. Skip to steps 2–4.
