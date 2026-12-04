---
title: Figma rules, one source
description: The KOL Figma rules are written three times in dotfiles and again in kol-ds-ui, and the copies disagree. One rules folder, here, that the skill, the agent and the hook all read.
_template:
  version: 1
  path: .kol/llm-plan/05-figma-one-source.md
  sync: skip
---

# Plan — Figma rules, one source

**Raised:** 2026-12-03, in chat. Points verbatim: "where is figma structure written down? here?" · "do they all bring the same source of truth?" · "the skill and agent lives here. so makes sence all rules live here? right?"
**Status:** W1, W2, W4 built — 2026-12-03. W3 built: kol-ds-ui's four originals are in its `_local/retired/130-figma-rule-docs/` and the old paths are pointers. Open: nothing.
**Shape:** W › phase › list.
**Laws carried:** never delete (a cut copy goes to `_local/retired/NNN-<what>/`) · his words in a rule stay verbatim · a doc that has a catalog entry is updated in the same change · nothing in kol-ds-ui changes except through its own session.
**How a phase closes:** measurable acceptance line first, gates green (`ref --lint`, `node --check` on the scripts), then a read-back of what an agent is actually handed.

## What is true today

| Where | Holds | State |
|---|---|---|
| `claude/skills/kol-figma/LAW.md` | 24 laws, his words | The source. A hook puts it in front of every Figma call and every kol-figma-agent launch |
| `claude/agents/kol-figma-agent.md` § 0 | a copy of the laws | 16 laws. 17 to 24 are missing. Law 16 says the opposite of the source (selected row: no fill, versus the white wash) |
| `claude/skills/kol-figma/SKILL.md` § Laws | a third list | 10 lines, other numbers, other words, each with its audit rule name |
| `claude/agents/kol-figma-agent.md` § Iconset rules | 28 icon rules | Exist nowhere else. A session that loads only the skill never sees them |
| kol-ds-ui `docs/operations/10-figma/` | file setup, page setup, icon work, icon forms, icon export, issues | Rules that live in another repo. Law 24, the skill and the agent all send the reader there |
| kol-ds-ui `docs/documentation/06-research/05-figma-file-setup.md` | research | Background, says so itself. Linked from nothing in the skill |

## W1 — One list of laws

### 1.1 — The agent stops carrying a copy — ✅ built 2026-12-03

- Cut § 0's sixteen laws out of `claude/agents/kol-figma-agent.md`; leave the instruction to read `LAW.md` and state which laws the brief touches. The cut text goes to `_local/retired/`.
- The hook already hands the agent the real list at launch, so nothing is lost.
- **Acceptance:** `grep -c '^[0-9]*\. \*\*' claude/agents/kol-figma-agent.md` counts 0 law lines in § 0, and a launch of kol-figma-agent shows 24 laws in its injected context.

### 1.2 — The skill's list becomes a lookup, not a second wording — ✅ built 2026-12-03

- Replace the skill's ten-line list with a table: law number, audit rule name. No rule text.
- Laws with no audit rule are listed as unchecked, so the gap is visible.
- **Acceptance:** every rule name in `scripts/audit.js` appears once in the table, and no sentence in the table restates a law (the table has two columns).

### 1.3 — Law 16, which is right — ✅ closed 2026-12-03, no ruling needed

- The source says a selected row gets the white wash; the agent's copy says a selected row shows its dot with no fill.
- Closed without a ruling: `LAW.md` itself records the answer ("Superseded 2026-11-12: selected shows its dot, no fill"), the audit already checks the white wash (`row-selected-filled`), and the agent file said the source wins on any difference.

## W2 — The icon rules get a home in the skill

### 2.1 — Move the 28 icon rules beside the laws — ✅ built 2026-12-03

- New file `claude/skills/kol-figma/ICONS.md`, the rules moved whole with his words.
- The agent and the skill each keep one line pointing at it.
- **Acceptance:** 28 numbered rules in `ICONS.md`, 0 in the agent file, and both the skill and the agent name the file.

## W3 — The rules that live in kol-ds-ui

### 3.1 — Which of the six docs are rules — ✅ ruled 2026-12-03 ("get it done")

- `06-page-setup.md` calls itself the one source for file and page setup; `01-file-setup.md`, `03-icon-work.md`, `05-icon-forms.md` and `04-icon-export.md` read as how-it-is-done; `02-issues.md` is his parked questions and is not a rule.
- He rules: do the rule docs move into `claude/skills/kol-figma/`, with kol-ds-ui keeping a pointer, or do they stay and the skill keeps pointing over.
- Moved: `06-page-setup`, `01-file-setup`, `03-icon-work`, `05-icon-forms`, as `PAGE-SETUP.md`, `FILE-SETUP.md`, `ICON-WORK.md`, `ICON-FORMS.md`. Stayed in kol-ds-ui: `04-icon-export` (that repo's export into `packages/icons`) and `02-issues` (his parked questions).

### 3.2 — Carry them over — ✅ built 2026-12-03

- Done by the kol-ds-ui session on a ticket, not from here: the docs come over, kol-ds-ui keeps `INDEX.md` and a pointer per moved doc, `_files/` moves with the doc that uses it.
- Law 24, the skill and the agent are repointed to the new paths in the same change.
- **Acceptance:** no path under `kol-ds-ui/docs/operations/10-figma/` is named as a rule source in `LAW.md`, `SKILL.md` or the agent, and every path they do name exists.

## W4 — Keeping it one

### 4.1 — A check that fails on a second copy — ✅ built 2026-12-03 (`scripts/one-source.sh`; 15 laws restated in the old agent file, clean now)

- One small script in `claude/skills/kol-figma/scripts/`: fails if a numbered law line from `LAW.md` appears in the agent file or the skill.
- Run it wherever the skill's audit is run, and name it in the skill's closing checklist.
- **Acceptance:** the script exits 1 on today's files and 0 after W1 and W2.

### 4.2 — The research doc is linked — ✅ built 2026-12-03

- One line in the skill naming `06-research/05-figma-file-setup.md` in kol-ds-ui as background, not law.
- **Acceptance:** the path appears once in `SKILL.md`.
