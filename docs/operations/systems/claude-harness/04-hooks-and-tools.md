---
title: Hooks & tools
type: reference
status: active
updated: 2026-08-24
description: The wiring around the agent layer — settings.json config (permissions, plugins, voice/effort/tui), Claude Code plugins (ponytail, rust-analyzer-lsp), MCP tools (playwright, glif) registered via bootstrap, and the record of the retired behavioural hooks. The live hook set lives in 08 — grants & gates.
aliases:
  - hooks-and-tools
tags:
  - project/dotfiles
  - domain/ai/llm
  - integration/claude-plugin
related:
  - "[[08-grants-and-gates|grants & gates]]"
  - "[[02-skills|skills]]"
  - "[[12-ponytail|ponytail]]"
  - "[[operations/systems/claude-harness/INDEX|Claude & Agents]]"
---

# Hooks & tools

The harness-executed wiring around the [[02-skills|skills]] and [[03-agents|subagents]]: hooks, plugins, MCP tools, and the `settings.json` config that binds them.

## Hooks

Hooks are shell commands the **harness** runs on lifecycle events (not the agent). All are global (dotfiles), so they apply in every repo.

> **⚠ Corrected 2026-08-15 — the three behavioural hooks below are RETIRED, not live.**
> `agent-reinforce.sh` · `doc-sync-reminder.sh` · `footer-gate.sh` (and `rm-gate.sh`) were moved to
> `_tmp/2026-08-03-agent-behaviour-to-humpty/claude-hooks/` when agent behaviour was handed to
> **humpty** — and humpty was **uninstalled on 2026-08-09**, so nothing replaced them.
> Everything in this section marked retired is history — read it as *what was*, not
> *what runs*. The scripts are intact in `_tmp/` if any of them is to come back.
>
> **The live set is now six scripts across seven registrations** and has its own doc:
> [[08-grants-and-gates|08 — grants & gates]], which is also the only write-up of the
> `agent-grant` / `config-grant` / `publish-grant` windows they enforce.

**Live:**

- **`SessionStart`** → `hooks/bulletin.sh` (2026-09-01) — prints the `## 📢 BULLETIN` entries posted in the last 7 days (three in full, the rest as headlines) in any repo whose root carries an `LLM_RULES.md`. It reads the **canonical** file in dotfiles, never the repo's copy, so a repo holding a stale regular-file copy instead of the symlink still gets the real broadcast. Built because the claim that "every agent reads `LLM_RULES.md` at init" had never been true: no hook injected it, CLAUDE.md auto-discovery does not pick it up, and neither init skill listed it — a kol-website session said so out loud the day after an entry was posted. `/ag-init` and `/agent-init` step 1b now read it too; the hook is what covers every other boot path.

- **`PostToolUse(Write|Edit)`** → `hooks/lobby-peer.sh` (2026-08-15) — fires when a file is written into any **registered lobby's `inbox/`** and names the three obligations with real paths: the ledger row, the outbox receipt, and **`ListAgents` + `SendMessage` to the destination repo's live session**. That third step is new — before it, a filed ticket waited for someone to boot that repo and run `/ag-init`. Reads `files/folders.md` § `lobby`, so new lobbies are covered without a code change. Fail-open, silent on every other write.
- **`statusLine`** → `hooks/statusline.sh` — renders the prompt status line: ponytail-mode badge · model · `~`-relative cwd · context-window usage · token usage · plan rate-limit (5h session / 7d weekly %, with reset time). Repo-owned (it **replaced** the ponytail plugin's own statusline script); the ponytail badge logic is **mirrored** (not sourced) so a plugin update can't silently break it.

**Retired 2026-08-03 to `_tmp/` — kept below for the record, none of these run:**

- **`PostToolUse(Edit|Write)`** → `hooks/doc-sync-reminder.sh` (2026-07-08) — after an edit, if the file is declared in a doc's `sources:` frontmatter (in the current repo's `docs/documentation/`), reminds the agent to update that doc the same turn. Precise (fires only for tracked files), fail-open. No-ops in repos without a `docs/documentation/` tree. **Blind spot:** it checks the *current* repo's docs, so editing dotfiles docs from another repo's session isn't caught.
- **`UserPromptSubmit`** → `hooks/agent-reinforce.sh` (2026-07-08) — injects report-shape + standing-rules + no-git reinforcement on a cadence (full on turn 1, compact every ~3 turns), keyed by session_id; text in `hooks/reinforce-{full,compact}.txt`. **Replaced** the old 4-skill `agent-reinforce` bundle (`agent-output-format` + `-rules` + `-memory` + the bundler); re-grounds mid-session, which the skills couldn't. This is *soft* — it fires at turn start and drifts by turn end, which is why the footer rule also gets a hard Stop gate:
- **`Stop`** → `hooks/footer-gate.sh` (2026-07-09) — HARD gate on the end-of-message footer discipline. When a reply finishes it reads the last assistant message from the transcript and **blocks** (forces a re-emit) if the trailing lines break the rule: content after the footer line, a trailing offer ("want me to…"), or a bare status/recap line ("X untouched", "created/updated at") sitting in the last ~8 lines instead of folded into the footer. Loop-safe (respects `stop_hook_active` → blocks at most once per stop-chain), fail-open, and exempts one-liners + anything inside the footer line itself. Born 2026-07-09 after the soft reminder repeatedly failed to stop trailing summaries.

`commands/` and `output-styles/` exist (symlinked) but are empty.

## settings.json

| Key | Value / effect |
|---|---|
| `permissions.allow` | read-only Bash allowlist (`ls`, `cat`, `find`, `head`, `tail`, `du`, `file`, `stat`, …) + `mcp__playwright`, `mcp__glif` |
| `permissions.deny` | **empty.** The static deny rules were replaced by `git-gate.sh`, so the block can be lifted at runtime by a grant window — see [[08-grants-and-gates\|08]] |
| `statusLine` | the statusline hook above |
| `hooks` | **eight scripts, thirteen registrations** — `git-gate` · `config-gate` (×2) · `goal-loop` · `lobby-peer` · `lobby-return` · `lobby-inbox` · `bulletin` (2026-09-01) · `agent-grim` (×5, 2026-09-03: `SessionStart`→open, `SessionEnd`→close, `Notification`→attention, `PostToolUse`+`Stop`→clear — supplies **state only** to the *agent grim* panel and `prefix C-j` — the roster itself is discovered from tmux + ps by `bin/agent-grim`, so an agent that was already running when this was installed still appears. Logic lives in the ungated `bin/agent-grim`; the hook is a shim. Spec: [[scripts/23-agent-grim|23-agent-grim]]. Its first cut, `agent-waiting`, is in `_tmp/2026-09-03-agent-waiting-superseded/`). Full table in [[08-grants-and-gates\|08]] (verified 2026-08-24). The doc-sync-reminder · agent-reinforce · footer-gate trio above was retired 2026-08-03 and never re-registered |
| `enabledPlugins` | `ponytail@ponytail`, `rust-analyzer-lsp@claude-plugins-official` |
| `extraKnownMarketplaces` | `ponytail` → GitHub `DietrichGebert/ponytail` |
| `alwaysThinkingEnabled` | `true` |
| `effortLevel` | `xhigh` |
| `tui` | `fullscreen` |
| `voice` | `enabled`, `mode: hold` (push-to-talk) |

## Plugins

Claude Code plugins are enabled in `settings.json` + declared marketplaces:

- **`ponytail`** — the laziness layer; always-on via a SessionStart hook (default mode `full`). Full write-up: [[12-ponytail|ponytail]].
- **`rust-analyzer-lsp`** — official LSP plugin for Rust.

Plugin runtime state (cloned marketplace repos under `~/.claude/plugins/`) is **not** tracked; `bootstrap.sh` reproduces the *intent* (enabled list + marketplace) the same way it does for MCP.

## MCP tools

MCP servers give the agent extra tools. Registration lives in `~/.claude.json` (user scope) — **not** `settings.json`, where `mcpServers` is ignored — so `bootstrap.sh` reproduces them with `claude mcp add --scope user`:

| Server | Command | Notes |
|---|---|---|
| `playwright` | `npx @playwright/mcp --headless` | browser automation (drive/screenshot pages) |
| `glif` | `npx @glifxyz/glif-mcp-server` | GLIF image generation; needs `GLIF_API_TOKEN` exported (open item — not yet wired to the vault→env hookup) |

Account-level **claude.ai-connected** MCPs (Gmail, Calendar, Drive, figma-dev-mode) may appear in a session but are **not** repo-tracked and can be absent in headless/cron runs.

## Related
- [[01-agent-context-protocol|Agent-context protocol]] · [[02-skills|Skills]] · [[03-agents|Subagents]]
