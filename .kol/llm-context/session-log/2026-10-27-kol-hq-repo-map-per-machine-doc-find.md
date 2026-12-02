# Session: kol-hq, per-machine repo map, doc-find

**Date:** 2026-10-27
**Agent:** Grim (Claude)
**Summary:** kol-hq stood up as the estate repo (lobby registered, repo map linked not copied); repo map split per machine; `doc-find` built — a full-pane DuckDB-backed search over docs/.kol/ref/note with a keywords box, drill to matching lines, scope and help popups.

## Changes Made

### Files Modified
- `bin/doc-find` (new) — fzf over `vault-db`'s table: search · keywords (tags, click to filter) · list, glow preview; Enter → matching lines → nvim at line; Ctrl+S scope popup, `?` keys popup (tmux popups via execute-silent so the app stays drawn), Ctrl+Y `ya emit-to 0 reveal`, Esc clears then backs out.
- `bin/vault-db` — indexes `docs/ .kol/ ref/ note/` with a `scope` column, `path` relative to `~/.dotfiles`, `body` column, title falls back to first H1 then filename; sqlit hint uses `--file-path=`.
- `bin/repo-map.sh` — one generated block per machine (`<!-- GENERATED:MBP -->` / `iMac`), each run splices only its own.
- `docs/operations/systems/repo-map/01-repos.md` — MBP block; old block relabelled iMac; kol-atlas (client) + kol-branding (research) rows; new **Leaving** section (`_kol-out/kol-r2b2` → now kol-website, `kol-acyr-website`, `kol-olina`).
- `files/folders.md`, `docs/operations/systems/lobby/01-registry.md` ("The sixteen"), `05-lookup.md` — kol-hq lobby registered; `~/dev/projects/kol-hq/lobby/` created with ledger.
- `note/tmux.md` + `bin/note-tmux` (new) — focus 2–3 panes of many (`pfx !` then `pfx >`); pointer line in `ref/tmux.md`.
- `ref/grep.md` — `doc-find` row in `search`.
- `docs/scripts/vault-db.md`, `docs/scripts/INDEX.md` — vault-db scopes/body + doc-find section.
- `note/database.md`, `docs/documentation/04-dev-languages/{15-sqlit,16-duckdb}.md` — sqlit `--file-path=$HOME/…` (space form trips sqlit's project-dir parser).
- `kitty/kitty.conf` + `docs/documentation/01-shell-terminal/26-ghostty.md` — `symbol_map` for ░▒▓ is a no-op: kitty draws block chars itself.
- `.kol/llm-context/ARCHITECTURE.md` §4 — skills source is `claude/skills/`; kol-system is frozen and gone.

### Features Added/Removed
- `doc-find`; kol-hq lobby; per-machine repo map; `note-tmux`.

## Current State

### Working
- doc-find verified in a throwaway tmux session (search, keyword click via simulated mouse, drill, nvim at line, Esc chain, scope + `?` popups through an attached client). `ref --lint` clean, `bin/lobby --lint` clean, repo-map drift clean on MBP.

### Known Issues
- `doc-find` can't open the database while sqlit holds it (DuckDB lock).
- kol-hq is not a git repo yet, so `repo-map.sh` doesn't list it.

## Next Steps
1. None queued.

## Amended — 2026-10-28

- `/voyager` skill built on the user's YES (relayed by kol-hq): `claude/skills/voyager/SKILL.md` + `claude/packages/kol-packages/voyager/` (`voyager.mjs` reads `kol-ds-ui/apps/voyager-fixture` live; `check.sh` passes). Lobby ticket `voyager-skill` closed, receipt returned to kol-hq.
- `ref/git.md` `## gh`: added the `gh repo edit --visibility` block under rename.
- QLMarkdown (Quick Look markdown preview in Finder) installed by the user; `brewfile-gui` row + `docs/documentation/02-file-management/25-qlmarkdown.md` + INDEX row.
- `brewfile-cli` PDF & images: added `tesseract` + `tesseract-lang` (OCR, installed 2026-10-28, was unlisted).
- Answered kol-website's lobby-normalisation question (outbox receipts stay flat in `outbox/`; Filed elsewhere = live/remainder rows only; History append-only, never trimmed locally).
