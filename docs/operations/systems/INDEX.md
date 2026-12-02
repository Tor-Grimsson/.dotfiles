---
title: Systems — the interconnected ones
type: index
status: active
updated: 2026-10-29
description: One folder per system that spans repos, machines or services — agent OS, agent memory, the Claude harness config, the docs framework, CDN buckets, terminality, the repo map, and the cross-repo lobby queue. Plain names, no sequencing; the shelf grows as the estate does.
tags:
  - project/dotfiles
  - domain/tooling
related:
  - "[[operations/INDEX|Operations]]"
  - "[[INDEX|docs root]]"
---

# Systems

A **system** here = something that spans more than one repo, machine or service, and therefore has no natural home inside any single one of them. The knowledge lives here in dotfiles; the thing itself lives wherever it runs.

No `NN-` prefixes on these folders — the shelf is deliberately sized to grow, and ordering by number would just churn. Files *inside* each system keep their numbering.

| System | Tracks | Where the thing lives |
|---|---|---|
| [[operations/systems/agent-system/INDEX\|agent-system]] | the agent operating system — init · context economy · journaling · memory · plans · docs framework · human tier · behavior · routing · naming | source repo `kol-dumpty/jabberwocky`; muzzle half in `kol-dumpty/humpty` |
| [[operations/systems/claude-memory/INDEX\|claude-memory]] | the shared agent-memory design — per-repo `.kol/llm-memory/`, the global tier, write-path symlinks | every repo + `kol-glass` as the lens |
| [[operations/systems/claude-harness/INDEX\|claude-harness]] | this repo's Claude config — agent-context protocol, skills, subagents, hooks, MCP | `claude/` → symlinked to `~/.claude/` |
| [[operations/systems/docs-framework/INDEX\|docs-framework]] | the kol-docs spec + scaffolding skills every repo's `docs/` conforms to | `claude/packages/`, applied in every repo |
| [[operations/systems/cdn/INDEX\|cdn]] | CDN bucket trees + drift — B2 `website`/`vault-media`, R2 `kol-media` | Backblaze B2 · Cloudflare R2 |
| [[operations/systems/terminality/INDEX\|terminality]] | the terminal-as-workstation initiative — cockpit, workspaces, the daily ritual, connected reach | the whole desk: tmux · nvim · aerospace · widgets |
| [[operations/systems/repo-map/INDEX\|repo-map]] | what every repo IS and how they connect — the map, the ASCII wiring diagram, drift against reality | `~/dev/projects/*` (29 repos) |
| [[operations/systems/lobby/INDEX\|lobby]] | the cross-repo ticket system — a `lobby/` inbox per repo, one ledger law, the `lobby-*` skills and `bin/lobby` | `lobby/` in dotfiles · humpty · kol-website · kol-ds-ui |
| [[operations/systems/headless-agents/INDEX\|headless-agents]] | **DRAFT** — running Claude without you: triggers (launchd `QueueDirectories`/`WatchPaths`, `entr`), the `claude -p` contract, use cases, and the safety floor | nothing wired yet; design only |
| [[operations/systems/apps-tier/INDEX\|apps-tier]] | a tool works before it is consumed — an `apps/*` tier in kol-ds-ui where each product runs over fake mutable data, so function is proved without a publish round trip | `kol-ds-ui` — media first, one app at a time |
| [[operations/systems/search/INDEX\|search]] | finding things on two Macs — which question goes to which tool (zoxide · fd · rg · fzf · mdfind · doc-find · ff), and why the fast ones build their list ahead of time | the shell (`.zshrc`), `bin/vault-db` · `doc-find` · `drive-index`, the iMac's drives |
| [[operations/systems/print/INDEX\|print]] | `/kol-print` — one markdown doc to a Kolkrabbi A4 PDF, DOCX and MD from any repo; the scale rule and the traps | `claude/packages/kol-packages/kol-print/` |

## The rule that keeps this honest

Each system documents the **map and the machinery** here; each repo keeps its **own depth** in its own `docs/`. Nothing is written twice — [[operations/systems/claude-memory/03-kol-glass-vault|kol-glass]] then makes both greppable in one vault.

## Shipped as concepts — 2026-08-03

Eight of the systems above (or parts of them) are additionally packaged as **adoptable
patterns** in `kol-dumpty/humpty/concepts/`. The rule: a thing ships as a concept **and
keeps its dotfiles copy**. Nothing here is single-homed, so an export never obsoletes
its source doc, and this table's "where the thing lives" column stays true.

| Concept | Dependency-in-use here | Ships as |
|---|---|---|
| Lobby | `lobby/` + `bin/lobby` + 8 `lobby-*` skills | `concepts/01-lobby` |
| Drop queue | `bin/agent-drop` + launchd plist | `concepts/02-drop-queue` |
| Journal | 7 skills — `ag-init`, `log-work*`, `playbook` | `concepts/03-journal` |
| Docs spec | `claude/packages/kol-docs/` — **the keystone** | `concepts/04-docs-spec` |
| Scaffold | `claude/packages/scaffold/` | `concepts/05-scaffold` |
| CDN | 3 `kol-bucket*` skills + the `bucket` CLI | `concepts/06-cdn` |
| Export specs | `export-specs` skill + `bin/img-canvas.sh` | `concepts/07-export-specs` |
| Publishing | `upig` + `claude-npm` | `concepts/08-publishing` |

**Status: specs only.** Each names its strip list; none is executed. `04` must ship
first — `05` points into it.

**Agent behaviour is NOT on this list** — it did not ship as a concept, it *moved*.
Seven hooks, the statusline and 35 skills went to the humpty plugin on 2026-08-03.
**Corrected 2026-08-24:** humpty was **uninstalled 2026-08-09**, so the behavioural
hooks are quarantined in `_tmp/` and run nowhere — but `claude/settings.json` carries
a `hooks` key again, holding a later set of six non-behavioural scripts
(gates + lobby pipeline). Live table:
`claude-harness/08-grants-and-gates.md`. See `agent-system/INDEX.md` for which docs
the 2026-08-03 move superseded.
