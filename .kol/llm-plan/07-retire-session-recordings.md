---
title: Retire the session recordings
description: `~/.claude/projects/` holds a recording of every Claude session, 8.3 GB on the MBP. Keep the last week so current work can be resumed, retire the rest.
_template:
  version: 1
  path: .kol/llm-plan/07-retire-session-recordings.md
  sync: skip
---

# Plan — Retire the session recordings

**Raised:** 2026-12-03, in chat. Points verbatim: "what are projects? 8.3gb? I think we can retire it ?"
**Status:** W1 built — 2026-12-03 (80 sessions, 6.3 GB moved; 35 sessions and 2.4 GB stay). W2 closed: he ruled the recordings are not needed, so they went to `_local/trash/003-claude-session-recordings/` (a sample zipped to only 53%, about 3.4 GB). Number 003 in `retired/` stays unused. Open: he empties trash, his ruling in W3, the iMac.
**Shape:** W › phase › list.
**Laws carried:** never delete, out of the way means `_local/retired/` · he makes the zip and moves the archive, the agent writes only the record · a running session's files are not touched · settings are gated, he opens the window.
**How a phase closes:** measurable acceptance line first, then a look at the folder.

## What it is

`~/.claude/projects/` has one folder per repo. Inside is a recording of every session run there: everything said, every command and its output. Claude Code uses it for two things: resuming an old session, and letting a long session look back at its own earlier part.

| | Size |
|---|---|
| Whole folder | 8.3 GB, 6,918 files, 22 repos |
| Work done by helper agents inside sessions | 5.0 GB |
| The sessions themselves | 3.5 GB |
| Saved command output | 0.4 GB |
| Written today | 0.9 GB |
| 1 to 7 days old | 1.7 GB |
| 7 to 30 days old | 6.3 GB |
| Older than 30 days | 0.06 GB |

Almost nothing is older than 30 days because Claude Code deletes recordings past 30 days by itself. That is its default, set nowhere in `claude/settings.json`.

Eight sessions are being recorded right now (dotfiles, kol-ds-ui, kol-atlas, kol-fxr, kol-branding, kol-foundry, kol-website, kol-hq).

## W1 — Retire what is older than a week

### 1.1 — Move the old sessions out — ✅ built 2026-12-03

- A session is one `<id>.jsonl` file plus a folder of the same name. Both move together, to `_local/retired/003-claude-session-recordings/<repo folder name>/`.
- Only sessions with nothing written in the last 7 days move. The last week stays, so everything in progress can still be resumed.
- One row in `_local/retired/INDEX.md`.
- What is lost: resuming a session older than a week. Nothing else reads these.
- **Acceptance:** `~/.claude/projects/` is under 3 GB (2.4 GB), and no session left has gone a week without a write. A kept session may hold older files of its own: the oldest file left is from 2026-11-19, inside a session still in use.

## W2 — The archive — closed 2026-12-03: not archived, it is trash

### 2.1 — Off the MBP

- He zips `003-claude-session-recordings` and moves it to `/Volumes/dev/_local-dev-archive/` on the iMac. About 6.3 GB before zipping; text, so it should shrink a lot.
- The agent writes the record: dotfiles has no archive ledger yet, so `docs/operations/NN-archive/` is made with its first row.
- **Acceptance:** the ledger row names the zip, its size and where it is kept.

## W3 — Stop it growing back — TALK

### 3.1 — How long Claude Code keeps recordings

- Today it keeps 30 days and then deletes on its own, without asking and without retiring. That is why this folder never passes about 8 GB.
- He rules between two things: leave it at 30 days and run W1 again when the folder is large, or set `cleanupPeriodDays` to 7 in `claude/settings.json` so it stays near 2.5 GB with no work, at the price that Claude Code deletes week-old recordings for good.
- My call: leave it at 30 and retire by hand. A deletion nobody sees is the thing the rules exist to prevent.

### 3.2 — Helper agents are most of the weight

- 5 of the 8.3 GB is helper-agent work, most of it in kol-ds-ui (3.9 GB) and kol-atlas (2.2 GB). Nothing to build; it is the cost of running many agents, and W1 clears it weekly.

## W4 — The iMac — PARKED: not on that machine

### 4.1 — Same pass there

- Its own `~/.claude/projects/` is retired the next time a session runs there on his word.
