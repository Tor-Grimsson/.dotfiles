---
title: Skills
type: reference
status: active
updated: 2026-10-28
description: What Claude Code skills are, how they're sourced from kol-system (ARCHITECTURE §4) vs local-authored, the whole-dir symlink mechanism, and the 39 installed skills grouped by job.
aliases:
  - skills
tags:
  - project/dotfiles
  - domain/ai/llm
related:
  - "[[01-agent-context-protocol|agent-context protocol]]"
  - "[[03-agents|subagents]]"
  - "[[operations/systems/claude-harness/INDEX|Claude & Agents]]"
---

# Skills

A **skill** is a bundle of instructions (a `SKILL.md` + optional assets) that Claude Code loads on demand — invoked with `/<name>` or auto-triggered by its `description`. They live in `claude/skills/<name>/` and are symlinked into `~/.claude/skills/`.

## Sourcing (ARCHITECTURE §4)

Canonical source is `~/dev/projects/kol-system/claude/skills/` + `.../_framework/`. Curated copies live here in `claude/skills/`. The `kol-docs-fm`/`-md` skills (+ the `scaffold-docs-system` skill, which absorbed the old `kol-docs-lib`) each read their own **`kol-docs-{fm,md,lib}`** package (`claude/packages/`) so they have no external dependency — the repo stays portable to a machine without kol-system.

**No automated re-sync skill exists** (`init-agent-context-sync` was quarantined 2026-07-05 — zero real-world use found across 6+ repos; talking through an update and hand-editing the target repo proved simpler than the automated path). Re-pulling from kol-system, or pushing a template/framework change out to an already-scaffolded repo, is a manual/conversational step now.

**Local-authored exceptions** (hand-written in dotfiles, so they *won't* ride a kol-system re-sync): `export-specs`, `lobby` + `lobby-list`/`-ds`/`-icon`/`-hygiene`/`-dotfiles`/`-humpty`/`-web`, `kol-bucket-r2`, `kol-bucket-b2` (the last renamed from the old `kol-bucket`), `kol-cdn-overview`, `kol-docs-overview`, `kol-press-research`, `kol-docs-fm`/`-md` + `scaffold-docs-system` (forked from upstream `kol-docs`), `kol-type-conform`, `quadrant-sync`, `claude-clear`, `claude-bullet`, `keys-add`, `claude-npm`, `claude-kol-ds`, `log-work-playbook`, `log-work-milestone`, `kol-appliant`, `kol-goal`, `kol-goal-artifact`, `frame-specs`, `scaffold-dev-stack` (headless base). Fine for personal-workflow skills; move canonical copies upstream if they ever need sharing. (The former `agent-output-format` / `agent-reinforce-rules` / `agent-reinforce-memory` / `agent-reinforce` skills became the global `agent-reinforce` UserPromptSubmit hook, 2026-07-08.)

> **Divergence note:** the former upstream `init-scaffold` (KOL-wired) now lives here as `scaffold-dev-stack-kol`, and the plain-base skill is `scaffold-dev-stack`. A kol-system re-sync still ships an upstream `init-scaffold` — reconcile it into `scaffold-dev-stack-kol`, don't let it clobber the headless base or reintroduce the old name.

> **Divergence note:** the upstream single `kol-docs` skill was split locally into a russian-doll trio — `kol-docs-fm` (frontmatter) ⊂ `kol-docs-md` (one whole doc) ⊂ `scaffold-docs-system` (whole repo docs system, formerly `kol-docs-lib`) — each reading its own `kol-docs-{fm,md,lib}` package (the old `kol-docs-framework` was split into them and retired). A kol-system re-sync still ships a single `kol-docs`; reconcile it into `kol-docs-md`, don't let it re-add the old name.

## Symlink mechanism

`bootstrap.sh` does `ln -sfn claude/skills ~/.claude/skills` — a **whole-directory** symlink. So a new skill subdir is live the moment its files exist; **no `bootstrap.sh` edit needed**. Same for `agents/`, `hooks/`, `commands/`, `output-styles/`.

Skill *dependencies* (CLI helpers a skill shells out to) live in `claude/packages/` and are copied to `~/.local/bin` by bootstrap.

## The installed set (42)

**2026-07-05 rename/restructure:** the naming logic switched from an accidental `init-`/`kol-` prefix to grouping by *what gets scaffolded* — `scaffold-*` for building fresh, plain skill-specific names otherwise. `init-agent-context-sync` and `kol-migrate-structure` were quarantined to `_tmp/` (repo root) rather than renamed — no real-world use found for either, and `migrate-structure` had zero supporting evidence either way once asked directly. **`kol-migrate-structure` was restored the same day** — promoted back out of `_tmp/` into `claude/skills/`. `init-agent-context-sync` remains quarantined (nothing under `_tmp/` is tracked, `.gitignore`'d).

| Group | Skills |
|---|---|
| **Agent-context & reinforcement** (10) | `agent-init` (renamed from `init-agent` 2026-07-05) · `log-work` · `log-work-handoff` · `log-work-playbook` (append a live work-journal entry to `.kol/llm-context/playbook/` — terse, real-timestamped, append-only; the mid-work sibling of `log-work`) · `log-work-milestone` (capstone log that closes a process/arc — resolves/parks open threads instead of listing them; the closure sibling of `log-work`) · `scaffold-llm-context` (was `init-agent-context` — now *only* `.kol/llm-context/` + the `LLM_RULES.md` symlink) · `scaffold-docs-system` (was `kol-docs-lib` — now also owns `.kol/docs-framework/` scaffolding, absorbed from the old `init-agent-context`) · `scaffold-dev-stack` · `scaffold-dev-stack-kol` · `kol-migrate-structure` (converge a legacy `docs/llm-context`/`.claude/llm-context`/`.llm-context` layout onto `.kol/` — an **orchestrator**: relocates old content, then delegates the boot symlink to `scaffold-llm-context` + framework/docs to `scaffold-docs-system`, 2026-07-08; no longer reimplements them). **Reinforcement is no longer a skill** — report shape + standing rules + no-git now inject via the global `agent-reinforce` **UserPromptSubmit hook** (`claude/hooks/agent-reinforce.sh`, 2026-07-08; full on turn 1, compact every ~5 turns), which re-grounds mid-session where the old 4-skill bundle couldn't |
| **Docs** (3) | `kol-docs-fm` (frontmatter only) ⊂ `kol-docs-md` (one whole doc — 9 archetypes, folder law) ⊂ `scaffold-docs-system` (above — whole repo docs system). Each reads its own `kol-docs-{fm,md,lib}` package. `kol-docs-overview` — orientation-only front door: the **whole** repo structure in one read — `.kol/` (llm-context agent state + the symlinked `LLM_RULES` boot file), the `docs/` vault (subject + operations), the `.obsidian` model, what's seeded from dotfiles, and **who-owns-what** across the scaffolders (broadened from docs-only 2026-07-08), no authoring |
| **Buckets** (3) | `kol-bucket-b2` (Backblaze CDN) · `kol-bucket-r2` (Cloudflare R2 / kol-media) — both action (ls/tree/upload/sync/rm). `kol-cdn-overview` — orientation-only sibling: where things live, no commands |
| **Design system / brand** (8) | **`kol-figma`** — the KOL Figma protocol, and since 2026-12-03 (plan 05) the **only** home of every Figma rule: `LAW.md` (the numbered laws, handed to every Figma call and every kol-figma-agent launch by the `figma-law` hook), `PAGE-SETUP.md`, `FILE-SETUP.md`, `ICONS.md`, `ICON-WORK.md`, `ICON-FORMS.md`. The agent file and `SKILL.md` point at law numbers and never restate one; `scripts/one-source.sh` fails on a second copy. The four setup and icon docs came over from kol-ds-ui `docs/operations/10-figma/` · `lobby-ds` — stage a component into the DS lobby as a spec · `lobby-icon` — promote a repo's icon UP into kol-icon-set: clean (currentColor, strip export junk, normalise name), check (stroke-weight, keyline, false/expanded stroke, name collision), drop into the set. The icon-SVG sibling of `lobby-ds` — emits the cleaned SVG, not a spec, since an icon needs no re-authoring · `kol-icon` — the same clean + checks as `lobby-icon` (currentColor, junk strip, names, 1.5 stroke, 18–20 keyline fit, centring, read-only collision check) but stops there: stages SVGs in `_tmp/icons/<batch>/` with a `report.md` and a review artifact, never writes to kol-ds-ui. Review first, `/lobby-icon` only on the user's word · `kol-press-research` — press/mention/timeline research emitting brand-manifest entries (judgment half of the `kol-scrape` CLI) · `kol-type-conform` — enforce the KOL type protocol (JetBrains mono, the wrap/no-wrap line-height fault line) on ported or authored code · `claude-kol-ds` — mandatory orientation gate: read EVERY theme+framework CSS file (the `kol-theme.css` `@import` cascade) + foundations docs and produce a design-system overview *before* any edit/answer in kol-design-system · **`quadrant-sync`** — the pinpoint protocol for UI work: agree on WHAT element, WHERE it lives, WHO owns it and HOW it can change *before* touching code. A handle named `data-handle` on a div that already exists, a chess-style grid whose cells are **fractions of that element** (so a coordinate survives a reflow where a pixel offset does not), and one sync line both sides restate — `StageModuleGroup @ 1440w · e8 → h7`. Born 2026-08-29 from ten messages spent moving one button, none of them wrong about CSS and all of them about different elements. Its laws: the grid goes on what the **user** named (the owner is reported, never substituted) · divisions are per-axis, since equal counts on an unequal box give rectangles · `square` is one-shot, because recomputing on reflow silently changes what a coordinate means · a cell says *where*, never *what CSS to change*. Works in plain text; the overlay is optional — `<QuadrantSync>` in **`@kolkrabbi/kol-component` ≥ 0.130.0**, a dev-only import. The prototype it was argued out in is published at `claude.ai/code/artifact/c9299214-133f-49d1-a1fd-a8b8b8b2f7e3` — the durable pointer, since the local copy sits in `_tmp/2026-08-29-quadrant-sync-prototype/` and `_tmp/` is gitignored, so it exists only on the machine that built it (iMac) |
| **Media / art** (6) | `glif-art` · `algorithmic-art` · `export-specs` · `frame-specs` (the size law for design frames: widths 400 · 800 · 1200 · 1400 · 1600 · 2000, height Hug or a named fixed format — slide 1920×1080, sheet 1200×800, A4, social; references snap to a row, 2026-10-28) · `kol-goal-artifact` (reference → frame: approved brief table first, then a `/kol-goal` with one box per frame, each ticked only after a rendered side-by-side with the reference shows no differences; loads frame-specs + figma-design-to-code + artifact-design, 2026-10-28) · `vcap-capture` |
| **GSAP animation** (8) | `gsap-core` · `-frameworks` · `-performance` · `-plugins` · `-react` · `-scrolltrigger` · `-timeline` · `-utils` |
| **Utility** (8) | `arc` (2026-12-03: the archive session on a repo's `_local/`. `/arc` sorts `_local/tmp/` and an old root `_tmp/` or `_screenshots/` into retired or trash and writes `SORTED.md` plus the retired index; `/arc ledger` writes the archive record in the repo's docs after he has zipped. Never deletes, zips or moves an archive. Procedure: [[09-local-folder\|09]]. Local-authored) · `ref-admin` (maintain the ref cards — add/fix an entry in `ref/*.md` / `files/folders.md` the right way; replaced keys-add + files-add 2026-07-29; renamed from `ref-add` 2026-08-02) · `claude-npm` (check a JS project's deps for updates — detect the PM, run `outdated`, report current→wanted→latest; read-only) · `kol-appliant` (bring a tool up to / audit it against the kol-appliant doc standard) · `kol-goal` (the "ralph loop" — a goal the `goal-loop` Stop hook won't let you stop on until `/kol-goal done`. **`- [ ]` lines in the goal file ARE the list**: `done` with any box unticked is refused, the goal flips back to `active`, and the next item is re-injected by name — added 2026-08-01 after three separate sessions closed a multi-item goal on item 1. A file with no checkboxes behaves exactly as before, and `blocked` + the iteration cap still release. **`/kol-goal-force`** additionally polices the *exits*: it reads the last assistant message and refuses a turn that ends by handing the decision back, and refuses a `blocked:` whose reason is a preference rather than an absent capability. The iteration cap and `stop_hook_active` are never policed — a loop that can't be escaped at the cap is the 2026-07-31 deadlock) · the **`lobby-*` family** (8: `lobby` router · `lobby-list` read · `lobby-dotfiles`/`-humpty`/`-web`/`-ds` writers · `lobby-icon` · `lobby-hygiene` audit — the cross-repo ticket system, spec at `docs/operations/systems/lobby/`) · `kolds` (one word = the kol-ds-ui design system: repo, 15 packages, consumers, rules) · `kolds-ref` (cite an existing token/component before proposing anything new) |

### The `tmpl-` family — output contracts (built 2026-07-30)

One namespace for "how the reply must be shaped". Printable surface: `ref-skill`.

| skill | contract |
|---|---|
| `tmpl-present` | present the updated understanding + steps to success, then STOP for approval — build nothing |
| `tmpl-ask` | four lines: ask · state · blocker · need. Never "shall I proceed?" |
| `tmpl-human` | write for a tired human — ≤3-line paragraphs, one idea per line, tables for parallel facts |
| `tmpl-uncanny` | stop performing human — no apology, validation, sympathy, or enthusiasm |
| `tmpl-hl` | high-level shape only, then walk one piece at a time |
| `tmpl-wl-100 / -80 / -60 / -40 / -10` | a **standing** body budget (~250 / 200 / 150 / 100 / 25 words) that does NOT decay; overflow folds into the footer. Anti-bypass clauses: no reply-splitting, no "one more thing", no overflow in code blocks |
| `tmpl-stfu` | family name for the humpty `stfu` clamp (plugin-owned; this is the local alias) |
| `tmpl-bullet` · `tmpl-clear` | renamed from `claude-bullet` / `claude-clear`; the old names still answer |
| `tmpl-proposal` | stage a visual side-by-side for approval (pre-existing) |
| `dump` | research printed unparsed with the verdict buried — re-emit verdict-first |

**Modes** (what the agent may *do* this turn, as opposed to how it writes): `jana`/`j`/`yana` = answer only, zero tools · `rosa` = research with tools, change nothing · `r` = short answer, 1–2 sentences per item, read-only lookups only, no action · `peer <repo>` = ask that repo's live session, report its reply in 2–4 lines, stop · `kol-goal` = can't stop until done.

Ported to `kol-dumpty/humpty/lobby/tmpl-family.md` — the muzzle repo owns the question of whether `tmpl-wl-*` becomes a hook-enforced budget rather than an honour system.

Count check: 12 + 3 + 3 + 5 + 4 + 8 + 4 = 39.

## Adding a skill

Create `claude/skills/<name>/SKILL.md` with `name` + `description` frontmatter. It's live immediately (whole-dir symlink). Local-authored skills should note in their session log that they won't ride the kol-system re-sync.

## Related
- [[03-agents|Subagents]] — the other capability layer (separate context windows, invoked via the Task tool).
- [[04-hooks-and-tools|Hooks & tools]] — the wiring (statusline, plugins, MCP) around the skills.
