---
title: Output formats
type: reference
status: active
updated: 2026-07-05
description: The canonical reply skeleton + a gallery of named, worked reply layouts (one-liner, build report, findings, recommendation, staged) — the at-a-glance visual reference for how Grim's text output is shaped. Rules live in 05-working-rules; the persona in 06-claude.
aliases:
  - output-formats
  - reply-layouts
  - message-formats
sources:
  - claude/CLAUDE.md
tags:
  - project/dotfiles
  - domain/ai/llm
related:
  - "[[05-working-rules|working rules]]"
  - "[[06-claude|the Grim persona]]"
  - "[[INDEX|claude & agents]]"
  - "[[02-skills|skills]]"
---

# Output formats

`05-working-rules` *states* the Report-shape rules and `06-claude` describes the voice; this doc *shows* them — the reply skeleton plus a gallery of named layouts so the shape is legible at a glance. Refer to a layout by name ("use the build-report layout"). Source of the rules is `claude/CLAUDE.md` → **Report shape**.

The `agent-reinforce` **UserPromptSubmit hook** (2026-07-08, replacing the old `agent-output-format` skill bundle) condensed these same rules into a re-grounding checkpoint injected on a cadence. **It is retired** — moved to `_tmp/2026-08-03-agent-behaviour-to-humpty/claude-hooks/` when agent behaviour went to humpty, which was itself uninstalled 2026-08-09. **Nothing re-grounds the report shape mid-session today**; this doc and `claude/CLAUDE.md` are the only carriers, both read at turn 1 and never again. (Corrected 2026-08-15 — four skills asserted the hook was live.)

## The skeleton — v2 (current, 2026-08-01)

Every substantive reply opens with a **fenced header card**, then the body. One-liners skip the card (see the first gallery entry). The header must be fenced — it's the only construct that keeps blank-line spacing (why, in the next section).

````text
```
DD/MM/YY


__________
__________


Title of response
```

<1–2 sentence plain-language lead, ≤60 words — the human gist, said out loud>

**One-line bold sub-title**

<a TABLE only if there are ≥2 rows of the same kind>
<ONE record → an aligned Label: block instead, one line per label, never wrapped>
<at most ONE line of follow-up after a block>

Docs: (3) · Llm/context: (2) · Caveats: (1)
````

The **header card** is one fenced block, in order: date (`DD/MM/YY`) · two blank lines · two `____` rule lines · two blank lines · the title as the **last line inside the fence**. The title must be last (a trailing blank line gets trimmed, which loses the bottom breather). The body starts below the fence.

### What v2 changed

| Rule | v1 (parked) | v2 |
|---|---|---|
| **Git** | `git: untouched` was a legal footer token | **Banned outright.** Never in prose, never as a token, never at all |
| **Footer counts** | `docs: 3 · caveats: 1` | **`Docs: (3) · Caveats: (1)`** — capitalised label, count in parens |
| **Case** | drifted to lowercase cells and labels | **Sentence case everywhere** — cells, labels, list items |
| **One record** | rendered as a one-row table | **Aligned `Label:` block** — a one-row table burns a full box border and wraps every cell |
| **Sub-titles** | prose sentence introducing a block | **ONE bold line**, nothing after it |
| **Follow-up** | a paragraph under a block | **ONE line max** — more belongs in the doc |
| **Closing phrase** | ended `say "show noise" to expand` | cut 2026-08-01 — the line ends on its last count |

The one-record rule, shown:

```
Ticket: mode-self-arms-from-its-own-docs → humpty
State:  🟢 Verified 2026-07-31, gate removed 2026-08-01
Left:   📌 claude/skills/yona/SKILL.md:23 is false
```

> **If a value doesn't fit one line, cut the value — never wrap it.** Paths, commands and counts are protected; the explanation wrapped around them is not. A wrapped cell in a box table is the single biggest source of the noise this version exists to remove.

## The skeleton — v1 (PARKED 2026-08-01)

Kept for the record; **superseded by v2 above**. Do not write replies to this shape.

````text
footer: docs: N · llm/context: N · caveats: N · git: untouched · say "show noise" to expand
````

v1 footer tokens were terse counts + status, `·`-separated, lowercase, and the line **always ended with `say "show noise" to expand`**. Both the git token and the closing phrase are now defects.

## Whitespace & separators — why the header is fenced

Blank-line spacing does not survive rendering **unless it's inside a code fence** — which is exactly why the header card is fenced:

- **Output (me → terminal).** The renderer **collapses a run of blank lines to a single gap** and **trims leading blanks** at message-top. Worse, a bare `---` at the top of a message does **not** become a horizontal rule here — it prints literally as `● ---` (glued to the response marker). So neither stacked blanks nor a bare rule give a reliable breather.
- **A fence is the only thing that holds spacing.** Inside a ``` block, every blank line and rule line is preserved **verbatim** — so the date, both blank-line breathers, and the two rule lines all render exactly. That's the whole reason the header is one fenced card.
- **The title must be the fence's last line.** A blank line at the very *end* of a code block gets trimmed, so a bottom breather with nothing after it vanishes. Putting the title last **inside** the fence holds that gap open.
- **Input (you → me).** I receive your newlines as text, but they **can normalize** on the way in — consecutive blanks may collapse. Fence anything where the exact spacing *is* the content.

### Seen side by side

**A — what you type** (a sketch: header, *two* blank lines, *two* rule lines, *two* blank lines). Fenced, so every blank is preserved and you can see them:

```
<header>


__________
__________


<title of response>
```

**B — what it renders to** (blank runs collapse to one gap; the two rule lines flatten to a single rule):

```
<header>

──────────

<title of response>
```

Column A (fenced) keeps every blank and every rule line; column B (the same thing **un-fenced**) collapses to one gap. That difference is the whole point — the header card is fenced so it stays in column A, where the breather survives.

**Rule of thumb:** the header breather lives in a fence (column A). Outside a fence, expect column B — one gap, and a bare `---` won't even render as a rule.

## Gallery

> Each reply is preceded by the fenced header card (§ The skeleton); the examples below focus on **body shape**, shown from the first line down. A leading `---` in an example just marks where the card goes.

### 1. One-liner — *exempt*

**When:** a single fact, a yes/no, a confirmation. No rule, no title, no footer — just the answer.

```text
Yes — `brew install raine/workmux/workmux` is correct; it's the fully-qualified tap/formula name and already lives in `brewfile-cli`.
```

### 2. Build / change report

**When:** files changed or a task ran. Files in a table, verification as checkboxes.

```text
---
**bootstrap split + resilience**

Split the installer on the CLI-vs-GUI line and made a failed formula skip-and-log instead of aborting the run.

| File | Change |
|---|---|
| `bootstrap-cli.sh` | new — CLI toolchain + symlinks, standalone-safe |
| `bootstrap.sh`     | sources the CLI half, then adds GUI/macOS |

- [x] `bash -n` clean on both
- [x] failed-formula parser verified
- [ ] real run on the remote box (yours to do)

footer: files: 2 · git: untouched
```

### 3. Findings / review

**When:** reporting bugs, risks, or a scan result. Severity-ranked table, most severe first.

```text
---
**Review — 3 findings**

Two real bugs, one nit. Ordered by severity.

| Sev  | Where                  | Issue |
|------|------------------------|-------|
| high | `bootstrap-cli.sh` set -e | one bad formula aborts the whole run |
| med  | `summarize()`          | `echo` prints raw `\342...` escapes, not glyphs |
| low  | header comment         | claims "nothing under ~/Library" but glow writes there |

footer: say "show noise" to expand
```

### 4. Recommendation — *Grim picks one*

**When:** "which should we do?" / "what do you suggest?" One choice, one reason, stop. No menu.

```text
Do the file split (`bootstrap-cli.sh`) over a `--cli` flag — it matches the `brewfile-cli`/`brewfile-gui` convention and avoids guarding ten blocks. Sound good?
```

### 5. Staged / explanatory

**When:** a bigger answer with distinct parts — a plan, a walkthrough, a how-to. Bold sub-heads, a blockquote for the one load-bearing warning.

```text
---
**Provisioning a foreign box**

Three steps; the CLI script does all of it.

**1. Packages** — `brew bundle --file=brewfile-cli` + the pipx/uv tools.
**2. Symlinks** — shell, tmux, nvim, yazi, `~/bin`.
**3. Verify** — `exec zsh`, confirm the prompt loads.

> Don't run `bootstrap.sh` on a foreign box — it rewrites macOS defaults and loads launchd agents.

footer: files/docs: 1
```

## Rules of thumb

- **Terse → structured is a spectrum.** A one-fact answer is layout 1; a multi-file task is layout 2/5. Match the layout to the payload — don't wrap a one-liner in a rule + title + footer.
- **Tables/checkboxes carry parallel facts.** What-changed / how-it-works / verified / files are rows, not a dozen bullets. A "how it works" + "verified" pair folds into one two-column table.
- **The footer is the only place for noise.** Caveats, file lists, and git/provisioning status live there as counts/tokens — never as trailing prose, never as a "didn't run git" sentence.
- **No trailing offers.** End on the last real point, or a single `Sound good?` when a recommendation needs a yes/no.

Full rule text: [[05-working-rules|working rules]]. Why it sounds this way: [[06-claude|the Grim persona]].
