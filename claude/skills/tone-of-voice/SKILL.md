---
name: tone-of-voice
description: Author or review text in Kolkrabbi's voice — two registers, one router. Brand register (public-facing copy - site, brand book, press, marketing) from apps/brand's Brand Voice Guide; docs register (documentation prose) from kol-website's Writing Guidelines voice section. Use when writing or reviewing user-facing copy or docs prose, auditing a page's text for voice conformance, or when the user says "tone of voice", "voice check", "does this sound like us". Review is report-only; rewrites need an act-verb.
---

# tone-of-voice — Kolkrabbi's two registers

**A summary is never the source.** This skill routes to the guides and carries
the enforcement procedure; the guides themselves are canon — read them at their
paths every time this loads:

| Register | Canon | Scope of the citation |
|---|---|---|
| **Brand** | `~/dev/projects/kol-website/apps/brand/src/brand/data/brand-voice-guide.md` | The whole document |
| **Docs** | `~/dev/projects/kol-website/docs/documentation/00-docs/01-writing-guidelines.md` | **§ Voice and Tone + § Language Rules ONLY** — see the staleness flag |

⚠ **Staleness flag (2026-08-06):** the Writing Guidelines' *structural* half —
M.m.p numbering, `version:` frontmatter, the `docs/system/` folder layout —
predates the 2026-07-05 docs reorg and is superseded by the kol-docs framework
(`/kol-docs-md`, `/kol-docs-fm`). Do not enforce it. Only the voice/language
sections are live register content. If the guides disagree with each other,
surface the conflict as a finding — never silently merge them.

## Pick the register

- **Brand register** — anything a visitor or client reads: site copy, brand-book
  pages, press material, marketing, product copy, social.
- **Docs register** — documentation prose: docs vaults, READMEs, guides,
  code-adjacent writing.
- **UI microcopy** (labels, buttons, empty states) — brand register's vocabulary
  with the docs register's directness. Casing is authored at the call site,
  never transformed by a component.

## The shared core (both registers, always)

- Active voice. Direct statements — "Do X", never "It is recommended to do X".
- No hype, no filler adjectives ("amazing", "outstanding", "world-class"),
  no marketing fluff.
- Precise terminology over vague reach; jargon only with purpose.

## Brand register — the distilled shape

Clear · structured · quietly confident · craft-driven · human. Tone spectrum:
professional high, technical medium, artistic medium, humour low and dry,
marketing very low. Short → medium → long sentence cadence, one idea per
sentence, parallel structure in lists. Prefer the design vocabulary the guide
lists (identity, system, structure, logic, framework, foundation, modularity,
grid, component, continuity, cohesion, clarity); avoid trend-driven wording and
over-emotional language. Show the thinking, not just the outcome.

## Docs register — the distilled shape

Active, direct, confident; professional but approachable. Second person
("you"), imperative mood ("Create a component"). Never wishy-washy ("maybe",
"perhaps", "might want to"). Code, files, commands and properties in backticks.

## Review procedure (report-only)

1. Name the register and say why it applies.
2. Read the text against the applicable guide — dos, don'ts, vocabulary,
   cadence.
3. Findings as a table: **location · the quote · the rule it breaks (cited to
   the guide) · suggested rewrite**. Zero findings is a complete answer.
4. Stop. Applying rewrites needs an explicit act-verb from the user.

For a standalone review pass, spawn the **kol-voice-agent** — it carries this
same contract as a subagent.

## Known drift (audit targets, not settled facts)

`kol-website/apps/brand/src/pages/brand/Tone.jsx` is hand-authored and reads
from neither guide. The guide in `apps/brand/src/brand/data/` is the canonical brand source
(moved from kol-studio `data/studio/` 2026-10-27, beside `branded-assets.js` and `info.js`).
