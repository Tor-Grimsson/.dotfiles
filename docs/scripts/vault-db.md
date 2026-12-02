---
title: vault-db
type: reference
status: active
updated: 2026-10-27
description: Build a DuckDB database from the repo's markdown — docs/, .kol/, ref/ and note/ — one row per file (scope, path, shelf, category, title, type, status, updated, tags, words, body). Searched by doc-find. The learning dataset for sqlit; rebuilt from scratch on every run.
tags:
  - project/dotfiles
  - domain/scripts
  - pattern/cli
related:
  - "[[INDEX|Scripts index]]"
  - "[[documentation/04-dev-languages/16-duckdb|DuckDB]]"
  - "[[documentation/04-dev-languages/15-sqlit|sqlit]]"
  - "[[operations/systems/search/INDEX|search system]]"
  - "[[operations/systems/search/01-apps#doc-find|doc-find]]"
---

# vault-db

`bin/vault-db` walks the markdown in `docs/`, `.kol/`, `ref/` and `note/`, reads each file's frontmatter, and loads one row per doc into a DuckDB file — real, self-owned data to learn SQL on.

| command | does | needs |
|---|---|---|
| `vault-db` | rebuild `~/.cache/vault.duckdb` (326 docs at birth) | fd · yq · jq · duckdb |
| `vault-db <path>` | build to another file | same |
| `doc-find [words]` | search it, full pane: docs by hit count → Enter → the matching lines → Enter → nvim at that line · Ctrl+S scope · Ctrl+Y → reveal in yazi | fzf · glow · bat · rg · duckdb · ya |

## How it reads

fd lists the files (skips `.obsidian`, `_*`), **yq `--front-matter=extract`** parses each doc's YAML (the same mechanism `au-tag.sh` uses), jq shapes one NDJSON row, `read_json_auto` loads it. No hand-rolled parser.

## The table

`docs(scope, path, shelf, category, title, type, status, updated, description, tags[], words, body)` — `scope` is the folder it came from (`docs` · `.kol` · `ref` · `note`), `path` is relative to `~/.dotfiles`, `shelf` and `category` come from the path inside the scope (`documentation/04-dev-languages/…`), `title` falls back to the first `# ` heading, then the filename, `words` is a plain `wc -w`, `body` is the text below the frontmatter.

## Using it

```sh
vault-db
sqlit --db-type duckdb --file-path=$HOME/.cache/vault.duckdb
duckdb ~/.cache/vault.duckdb -c "select shelf, count(*) from docs group by shelf"
```

Derived data — the `.duckdb` lives in `~/.cache`, never in the repo, and every run replaces the table. Close it in sqlit before rebuilding or running `doc-find`: while sqlit holds the file, nothing else can open it.

## doc-find

The reading side has its own page: [[operations/systems/search/01-apps#doc-find|doc-find]].
