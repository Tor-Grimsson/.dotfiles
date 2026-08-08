---
title: vault-db
type: reference
status: active
updated: 2026-08-06
description: Build a DuckDB database from the docs/ vault's frontmatter — one row per doc (path, shelf, category, title, type, status, updated, tags, words). The learning dataset for sqlit; rebuilt from scratch on every run.
tags:
  - project/dotfiles
  - domain/scripts
  - pattern/cli
related:
  - "[[INDEX|Scripts index]]"
  - "[[documentation/04-dev-languages/16-duckdb|DuckDB]]"
  - "[[documentation/04-dev-languages/15-sqlit|sqlit]]"
---

# vault-db

`bin/vault-db` walks `docs/**/*.md`, reads each file's frontmatter, and loads one row per doc into a DuckDB file — real, self-owned data to learn SQL on.

| command | does | needs |
|---|---|---|
| `vault-db` | rebuild `~/.cache/vault.duckdb` (326 docs at birth) | fd · yq · jq · duckdb |
| `vault-db <path>` | build to another file | same |

## How it reads

fd lists the files (skips `.obsidian`, `_*`), **yq `--front-matter=extract`** parses each doc's YAML (the same mechanism `au-tag.sh` uses), jq shapes one NDJSON row, `read_json_auto` loads it. No hand-rolled parser.

## The table

`docs(path, shelf, category, title, type, status, updated, description, tags[], words)` — `shelf` and `category` come from the path (`documentation/04-dev-languages/…`), `words` is a plain `wc -w`.

## Using it

```sh
vault-db
sqlit --db-type duckdb --file-path ~/.cache/vault.duckdb
duckdb ~/.cache/vault.duckdb -c "select shelf, count(*) from docs group by shelf"
```

Derived data — the `.duckdb` lives in `~/.cache`, never in the repo, and every run replaces the table. Close it in sqlit before rebuilding: one writer at a time.
