---
title: Grants & gates — the permission windows
type: reference
status: active
updated: 2026-08-24
description: The three time-boxed permission windows (agent-grant, config-grant, publish-grant), the gate hooks that read them, and the six hook scripts registered in settings.json right now. Covers the two deliberate asymmetries and the hook-snapshot trap.
aliases:
  - grants-and-gates
  - config-grant
  - publish-grant
tags:
  - project/dotfiles
  - domain/ai/llm
related:
  - "[[04-hooks-and-tools|hooks & tools]]"
  - "[[operations/systems/claude-harness/INDEX|Claude & Agents]]"
  - "[[operations/systems/agent-system/11-grant|11 — grant (design record)]]"
---

# Grants & gates

The agent is denied version control, config edits and (by classifier) publishing. Each denial has a **key**: a time-boxed window whose flag file lives in `~/.claude/`, read by a `PreToolUse` hook.

A window is scoped in **time**, never in content — no gate reads a diff or a tarball.

## The three windows

| Window | Flag file | Opens | Turned by | Default |
|---|---|---|---|---|
| `agent-grant` | `~/.claude/.agent-grant` | read-only version control + downloads (`wget`/`curl`) | **hand** — `agent-grant [min]`, tmux `prefix g` | 15 min |
| `config-grant` | `~/.claude/.config-grant` | config `Write`/`Edit` **and** `pnpm publish` | **hand** — `config-grant [min]` | 15 min |
| `publish-grant` | `~/.claude/.publish-grant` | `pnpm publish` **only** | **machine** — `lobby-inbox.sh` on a ticket hit; slid forward by each allowed publish | 2 h |

Three separate files on purpose. Opening read access to history must never also hand over the permission file, and a ticket landing in an inbox must never open the config half.

## The two asymmetries

Both live in `config-gate.sh` and both are design, not oversight.

| Asymmetry | What it means |
|---|---|
| **Publish is *no opinion* when shut** | Window open → `allow`. Window **closed → nothing**, not `deny` — publish falls through to the normal classifier exactly as before the hook existed. The window only ever *adds* power; a gate that made publishing harder would be a regression. Config `Write`/`Edit` is the opposite: shut → **deny**. |
| **`.publish-grant` does not open config** | It is stamped by a hook when a file appears in a registered `inbox/`. If it opened the config half, any dropped file would grant the agent write access to its own permissions. |

## Commands

Both hand-turned grants share one CLI shape.

```sh
config-grant          # open (or extend) — default 15 min
config-grant 45       # 45 minutes
config-grant off      # revoke now
config-grant status   # time left · exit 1 when closed
config-grant toggle   # keybind helper: closed to open 15m · open to revoke

agent-grant 30        # same shape; tmux prefix g = toggle
```

| Arg | Does |
|---|---|
| `[minutes]` | open or extend, default 15 |
| `off` | revoke — removes the flag file |
| `status` | remaining minutes; **exit 1** when closed |
| `toggle` | closed → open 15m · open → revoke |

There is no `publish-grant` command. That window is opened by a hook, not by hand.

## What counts as configuration

`config-gate.sh`'s `CONFIG` list — a `Write`/`Edit` matching any of these needs an open `config-grant`:

- `~/.claude/settings.json` · `settings.local.json` · the `~/.dotfiles/claude/settings.json` symlink target
- `~/.claude/keybindings.json` · any `.mcp.json`
- `claude/hooks/*.sh` (both the live path and the symlink target)
- `claude/agents/*.md` (both paths)
- any `CLAUDE.md`
- `bin/agent-grant` · `bin/config-grant`

The hooks and the grant scripts are in the list deliberately: **a gate the agent can edit is not a gate.**

## The live hooks

Six scripts, seven registrations in `claude/settings.json`. Verified 2026-08-24.

| Event | Matcher | Script | Does |
|---|---|---|---|
| `PreToolUse` | `Bash` | `git-gate.sh` | version-control commands denied unless `agent-grant` is open; open → read-only verbs + downloads allowed, **writes stay denied**, odd mixtures fall back to `ask` |
| `PreToolUse` | `Bash` | `config-gate.sh` | `pnpm publish` → allow on either grant flag; shut → no opinion |
| `PreToolUse` | `Write\|Edit` | `config-gate.sh` | a `CONFIG` path → allow on `config-grant`, else deny naming the unlock command |
| `Stop` | *(all)* | `goal-loop.sh` | blocks the stop while a `/kol-goal` is active — scoped to the session that set it |
| `PostToolUse` | `Write\|Edit` | `lobby-peer.sh` | a write into a registered lobby's `inbox/` → names the three filing obligations (ledger row · outbox receipt · `SendMessage` to the destination's live session) |
| `PostToolUse` | `Bash` | `lobby-return.sh` | `pnpm publish` inside a repo with a registered lobby → tells the **filer** their ticket shipped |
| `SessionStart` | *(all)* | `lobby-inbox.sh` | a non-empty registered `inbox/` → injects the queue and directs the session to start on it; **also stamps `.publish-grant`** |
| `SessionStart` | *(all)* | `bulletin.sh` | repo root carries an `LLM_RULES.md` → injects BULLETIN entries from the last 7 days, read from the canonical file in dotfiles. Read-only, stamps nothing |

`statusLine` → `hooks/statusline.sh` sits in the same file but is **not** a hook — it renders the prompt line.

All fail open: parse trouble → `exit 0` → normal permission flow.

## Traps

| Trap | Fact |
|---|---|
| **Hook config is a snapshot** | It is read at **session start**. A hook registered mid-session does **not** fire until a restart. This once cost a full session's misdiagnosis, written up as *"the window is too tight"* when the hook simply was not loaded. |
| **`lobby-inbox.sh` is not read-only** | Its name says arrival announcement; it also stamps a 2h publish window. Anything reading it as inert is wrong. |
| **A 🗄️ collection stamps nothing** | Collection entries are skipped before the stamp, so a collection-only inbox neither announces nor opens the window. |
| **Both gates judge by substring, not by verb** | `git-gate.sh` arms on the bare word `git` anywhere in the command, but since 2026-08-26 it **strips heredoc bodies before judging** — a doc whose table has a `| git |` cell or whose prose line starts with `git` no longer reads as a git call (writing this doc through `cat > file <<EOF` was denied for exactly that). Bodies piped into `bash`/`sh` stay in; a `git` on a real command line still gates. `config-gate.sh` is unchanged. Same disease as `lobby/archive/humpty-gates-misfire-on-docs-and-command-text.md`, closed here. |
| **Substitutions bail both gates** | `$(…)`, backticks and `<(…)` make a command opaque, so the gate declines to allow it — it falls through to the classifier (`git-gate.sh` downgrades to `ask`). |
| **`agent-grant` still writes `.humpty-grant`** | Lockstep with humpty's own gate, which was **uninstalled 2026-08-09**. Vestigial — harmless, but it is not doing anything. |
| **`status` exits 1 when closed** | Deliberate, for keybind and script use. Don't read a non-zero exit as an error. |

## Why a window at all

An agent that can rewrite its own permissions has none. The window is the user's key, turned by hand, and it **expires on its own if they forget** — which is the property a permanent allow rule cannot have.

The one exception is `publish-grant`, and it exists because a hand-turned 15-minute clock never lines up with a pipeline that fires when a ticket arrives. The arrival opens the window; the power it opens is narrow enough that a dropped file cannot abuse it.

## Related
- [[04-hooks-and-tools|Hooks & tools]] — the rest of the harness wiring: `settings.json`, plugins, MCP
- [[operations/systems/agent-system/11-grant|11 · grant]] — the **design record** of the original window (superseded; kept for the reasoning)
- [[operations/systems/lobby/INDEX|lobby]] — the queue the publish window tracks
