---
title: agent-grim — the live Claude-session roster
type: reference
status: active
updated: 2026-09-03
audience: internal
aliases:
  - agent-grim
  - agent-pick
tags:
  - project/dotfiles
  - domain/scripts
related:
  - "[[INDEX|Scripts]]"
  - "[[operations/systems/claude-harness/04-hooks-and-tools|Hooks & tools]]"
  - "[[documentation/09-productivity-desktop/07-ubersicht|Übersicht — the desk widget]]"
---

# agent-grim

Every Claude session open on this desk, which ones are **waiting on you** — blocked on a permission prompt, or stopped to ask a question — and one keypress to land in it. Feeds the `agent grim` panel in the kol-desk widget and the `prefix Ctrl+J` popup.

## Dependencies

| command | does | needs |
|---|---|---|
| `agent-grim list` | the roster | `tmux`, `ps`, `python3` |
| `agent-grim go <pane>` | jump to a session | `tmux`; `aerospace` optional (focus) |
| `agent-grim open`/`close`/`attention`/`clear` | state, from hooks | `python3` |
| `agent-pick` | the roster as a picker | `fzf`, `column` |

## Commands

| you run | you get |
|---|---|
| `agent-grim` | the roster — `state repo window detail age pane`, TSV |
| `agent-grim go %37` | switch tmux to that pane, focus workspace `T` |
| `agent-pick` | the picker — `●` blocked · `◐` asked you · `○` quiet · `1`–`9` jump · Enter jump |
| `prefix Ctrl+J` | that picker in a tmux popup |
| `cmd-alt-r` | repaint the desk widget |

Hook modes (`open` · `close` · `attention` · `clear`) read a Claude hook payload on **stdin** and are not meant to be typed.

## The roster is discovered, not remembered

`list` asks **tmux** which panes exist and **ps** which ttys are running `claude`; the intersection *is* the list of open agents. Hook records only carry **state** — which session is waiting on you, and why.

That inversion is the design, and it was earned. The first cut built the roster from `SessionStart` records, which meant:

- every agent already running when the hook was installed was **invisible** — five of six on this desk;
- any missed `SessionEnd` (a closed terminal, a slept machine) left a **ghost forever**.

Discovery cannot miss a session and cannot keep a dead one. It costs **one** `tmux list-panes -a` and **one** `ps -ao` per call — not one probe per pane, which at ~30 panes and the widget's 10 s poll would be 180 processes a minute.

## Two ways to be waiting — states, not a filter

`Notification` raises two messages, and both mean *this one is waiting on you*. They differ in urgency, not in kind, so each gets its own state:

| message | state | colour | mark |
|---|---|---|---|
| `Claude needs your permission to use <Tool>` | `attention` | alert | `●` |
| `Claude is waiting for your input` | `waiting` | accent | `◐` |
| — | `idle` | muted | `○` |

**The first cut dropped the second one** and called it noise, because it also fires on a session merely left alone. That threw away the case the tool was built for: an agent that stops to ask a question. A kol-ds-ui agent did exactly that and nothing reached the desk (2026-09-03). A signal that is inconvenient to disambiguate is still a signal — the answer is a second state, not a filter.

The clear is `PostToolUse` + `Stop`, never `UserPromptSubmit`: approving a prompt is not a user prompt, so that event never fires for it — the tool simply runs. `Stop` is not redundant with `PostToolUse`, because a **denied** prompt never reaches a tool call.

A record is **created on demand** by `attention`. Requiring `open` to have run first meant no pre-existing session could ever raise a flag.

## Traps

| trap | why |
|---|---|
| **A GUI caller has no PATH** | Übersicht hands a process `/usr/bin:/bin`, where `tmux` and `aerospace` do not exist. `go` is fully `|| true`-guarded so a click can never break, which meant it did nothing *and* exited 0. `PATH` is now set **inside the script**, both brew prefixes, so the widget and `prefix Ctrl+J` cannot diverge. (ARCHITECTURE §1 — never hardcode *one* prefix.) |
| **`list` must not guard on the state dir** | it is absent on a fresh machine and after a cache clear; guarding on it printed *no sessions open* with five agents running |
| **Inability to verify is not evidence** | an earlier cut deleted every record when the pane list came back empty, which is exactly what a missing `tmux` looks like |
| **`python3 -c`, never a heredoc** | a heredoc **is** stdin, so `json.load(sys.stdin)` would parse the script and the hook payload would never be read — silently, with the write reporting success |

## Files

| path | role |
|---|---|
| `bin/agent-grim` | the engine — roster, state, jump |
| `bin/agent-pick` | fzf picker over `agent-grim list` |
| `claude/hooks/agent-grim.sh` | shim, registered on five events (config-gated) |
| `~/.cache/kol-agent-grim/<session>.json` | state only, never the roster |
| `ubersicht/kol-desk.widget/index.jsx` | the `agent grim` panel |

`agent-pick` and the widget both read `agent-grim list`, so the two views cannot drift.
