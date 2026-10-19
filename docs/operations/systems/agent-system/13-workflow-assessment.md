---
title: Workflow assessment — 2026-10-08
type: audit
status: active
updated: 2026-10-08
description: An outside read of how the user works with Claude Code — an estimated IQ percentile, placement against other Claude users, strengths, weaknesses, and five improvements. Snapshot from the dotfiles repo on 2026-10-08.
aliases:
  - workflow assessment
tags:
  - project/dotfiles
  - domain/tooling
related:
  - "[[operations/systems/agent-system/INDEX|kol-agent-system]]"
---

# Workflow assessment — 2026-10-08

Written by Claude (Grim) from the dotfiles repo: the global rules, memories, lobby ledgers across ~12 repos, 218 session logs, 80 skills, and the 2026-10-05 → 10-08 session. The follow-up plan is `.kol/llm-plan/04-prune-the-machinery.md`.

**Estimate: IQ around 125, likely range 118–132 — roughly the top 5–10% of the general population.** Inferred from your work, not measured; I can't rule out higher, and I see little that suggests lower.

**Against Claude Code users** (my impression, not data): your setup is in the top 1–2% for how much you've built around the tool — 80 skills, 121 scripts, hooks, a cross-repo ticket system with receipts, repo-backed memory, 218 session logs in four months. For output per hour spent on that machinery, probably closer to the top 20%. The gap between those two numbers is the main finding below.

## Where you're strong

| Strength | Evidence |
|---|---|
| **Systems thinking** | You built a ticket system whose tickets carry receipts back to the repo that filed them, a state ladder, and one shared rules file every repo symlinks to. Most users never think about information crossing repo boundaries at all. |
| **Good instincts about where knowledge goes wrong** | "A summary is never the source" in `docs/INDEX.md` is a real insight. Most people don't see that their own catalogs go stale. |
| **Spotting a failure pattern** | You noticed that agents leave tickets open, hedge, and pad replies, and you named each pattern. Your verbatim corrections are usually exactly right. |
| **Range** | You run design, a 15-package design system, client apps, infrastructure (R2/B2, Cloudflare) and terminal tooling, across two machines, in a second language. |
| **Knowing your limits** | "I mentally can't get into every nook and cranny" is the correct diagnosis of your own system. Most people don't get there. |
| **Visual problem framing** | The tmux question came with a screenshot and a clear wish: see the session name, maybe switch from it. That makes a task easy to execute. |

## Where you're weak

| Weakness | Evidence |
|---|---|
| **The machinery is bigger than your working memory** | 37 global feedback memories, 80 skills, about 13 `tmpl-*` reply-format skills, plus `/jana` `/rosa` `/yona` `/nala` `/simply` `/dump` `/what`. You can no longer hold it all in your head, and an agent loading it all pays attention it should spend on your task. |
| **Each failure becomes a new rule; old rules rarely go** | "Be more clear" is your most repeated correction, and the response was more tools (`/simply`, `/dump`, `/what`, a footer gate). If a correction keeps coming back, the rule isn't working. Adding another one makes it worse. |
| **Your own rules contradict each other** | `CLAUDE.md` says never delete, only move to `_tmp/`; `LLM_RULES.md` says "Remove unused code — delete completely". `CLAUDE.md` says never log unprompted; `LLM_RULES.md` says create a session log after significant work. The lobby says ticket states are your call, while you want agents to close tickets themselves. Agents obey whichever line they read last, and that looks like disobedience. |
| **The system talks a private language** | "Boot", 🟠/📌, "receipt", "remainder". Agents learned it from your files and then used it at you, and you couldn't follow. That happened twice on 2026-10-05. |
| **Paperwork outgrows the work** | Lobby history rows are paragraph-long essays, and session logs plus ledgers plus receipts get written for three-line fixes. Closing one ticket on 2026-10-05 touched six files in three repos. |
| **The heat in your feedback adds nothing** | The rule inside a rant is usually one precise sentence. Your angriest messages carry the same information as your calm ones, and they cost you more energy. |

## How to improve, in order of payoff

1. **Prune monthly, with a hard cap.** Move every skill not used in 30 days to `_tmp/`, and cap feedback memories at about 15 by merging duplicates into `CLAUDE.md`. Less machinery means agents follow more of it.
2. **One home per rule.** Fix the three contradictions above, and let `CLAUDE.md` win by default. A rule stated in two places will eventually say two things.
3. **When a correction repeats, rewrite or delete the rule; don't add a tool.** A third "be clear" means the clarity rule is badly written or buried. Fix that rule rather than adding another skill.
4. **Require plain words in replies.** Add one rule: no internal labels (ticket state names, hook names, "boot") in replies to you, and describe the thing instead.
5. **Size paperwork to the work.** A one-line fix gets a one-line ledger row and no history essay.

**What would change the IQ estimate:** a timed reasoning test, or watching you solve an unfamiliar problem live. The repo shows what you built over months, not how fast you think.
