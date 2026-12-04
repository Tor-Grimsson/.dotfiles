---
title: Drop Claude's memory
description: Claude's built-in memory (`~/.claude/projects/<repo>/memory/`) is written to and not read. Take the notes out, switch the writing off, and remove what tells agents to use it. llm-context is the memory.
_template:
  version: 1
  path: .kol/llm-plan/06-drop-claude-memory.md
  sync: skip
---

# Plan — Drop Claude's memory

**Raised:** 2026-12-03, in chat. Points verbatim: "it doesnt work, that is just a fact" · "I have myown memory system its called llm context, dont need 'memory'" · "we should just _tmp this whole thing and disable memory as an option to write in this folder".
**Status:** W1 and W2.1 built — 2026-12-03. Open: restart the running sessions (2.2), his rulings in W3, the iMac.
**Shape:** W › phase › list.
**Laws carried:** never delete, out of the way means `_local/retired/` · settings are gated, he opens the window · nothing in another repo changes except through its own session.
**How a phase closes:** measurable acceptance line first, then a new session started and looked at.

## What is true today

| Thing | Where | State |
|---|---|---|
| The built-in memory | `~/.claude/projects/<repo>/memory/`, one per repo | 20 folders, 355 files, 335 notes. Moved out today (W1) |
| The switch | `autoMemoryEnabled` in `claude/settings.json` (the global settings, shared by both machines) | Still on. Read from the installed version: "When false, Claude will not read from or write to the auto-memory directory" |
| Sessions running now | kol-ds-ui, kol-atlas, kol-fxr, kol-branding, kol-foundry, kol-website | Memory is still on for them until they restart, and they will make new folders if they save a note |
| A second memory, hand-kept | `claude/memory/` in dotfiles, linked to `~/.claude/memory`, 29 notes | Not the built-in one. Not touched |
| A third, designed and half built | `.kol/llm-memory/` in kol-ds-ui, kol-website, kol-chess; docs in `docs/operations/systems/claude-memory/` (4 docs) and `agent-system/04-memory.md` | Not touched |

## W1 — The notes out of the way — ✅ done 2026-12-03

### 1.1 — Move every repo's memory folder to retired

- All 20 folders moved to `_local/trash/002-claude-project-memory/<project folder name>/memory/` (first retired, then trashed the same day on his word), with a row in `_local/retired/INDEX.md`. They were real folders, no links into repos were broken.
- To undo: move each `memory/` back under `~/.claude/projects/<same name>/`.
- **Acceptance:** 0 `memory/` folders under `~/.claude/projects/`. Met at the time of the move.

## W2 — Switch the writing off

### 2.1 — The setting — ✅ built 2026-12-03 (line added; the new-session check is still to be seen)

- Add `"autoMemoryEnabled": false` to `claude/settings.json`. One line. It is the global file, so it holds in every repo and on the iMac once that machine has the change.
- Blocked on him: the file is gated. He runs `config-grant 15`, then I make the edit.
- **Acceptance:** in a new session, asked "what number did I tell you to remember", the agent does not know it, and asked to remember a thing it writes no file under `~/.claude/projects/`.

### 2.2 — The sessions already running

- They keep memory on until restarted. Nothing to build: he restarts them when he likes.
- After they are all restarted, anything they wrote in between is moved into the same retired folder.
- **Acceptance:** 0 `memory/` folders under `~/.claude/projects/` one day after the last restart.

## W3 — What tells agents to use memory — TALK

### 3.1 — The hand-kept global notes, `claude/memory/`

- 29 notes. About 24 repeat rules already in `claude/CLAUDE.md`. About 5 are facts written nowhere else: which username is which machine, where Workbox is, research agents on the cheaper model, no API key in the shell, "Resume" without the accent.
- He rules: is this folder part of what goes. My call: yes. The 5 facts go into `claude/CLAUDE.md` as one short list, the folder goes to `_local/retired/`.

### 3.2 — The designed memory system

- `.kol/llm-memory/` in three repos and five docs describing a per-repo memory with a global tier. It was built to fix the built-in memory, and it rests on it.
- He rules: does it go too. My call: yes, since llm-context already does the job. The docs are retired here; each repo's `.kol/llm-memory/` is retired by that repo's own session.

### 3.3 — Mentions in skills

- `repo-layout` and `voyager` mention memory. Read each and cut the line if it sends an agent to write a note.
- **Acceptance:** `grep -ril "llm-memory\|projects/.*memory\|MEMORY.md" claude/skills claude/agents` returns nothing that instructs a write.

## W4 — The iMac — PARKED: not on that machine

### 4.1 — Its memory folders

- The setting reaches the iMac through the repo. Its own `~/.claude/projects/*/memory/` folders are moved to its `_local/retired/` the next time a session runs there on his word.
