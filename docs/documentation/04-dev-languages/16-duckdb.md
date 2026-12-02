---
title: DuckDB
type: reference
status: active
updated: 2026-08-06
description: In-process analytical SQL database — one binary, one file (or none), no server. Queries JSON/CSV/parquet files directly where they sit. The engine behind bin/vault-db and the open-source lane for learning SQL in sqlit.
aliases:
  - duckdb
tags:
  - domain/dev
  - pattern/cli
  - integration/brew-formula
links:
  docs: https://duckdb.org/docs/
covers:
  - Opening or creating a database file, and querying with -c
  - Querying JSON/CSV files in place — no import step
  - The vault-db / sqlit pairing
related:
  - "[[15-sqlit|sqlit]]"
  - "[[07-jq|jq]]"
---

## Summary
`duckdb` is a full SQL database in a single binary — no server, no accounts, no setup. A database is one file on disk (or nothing: in-memory by default). Version 1.5.5. Built for analytics: it queries JSON, CSV and parquet files **in place**, no import step.

## Dependencies

| Command | Does | Needs |
| --- | --- | --- |
| `duckdb` | SQL shell + scriptable `-c` | Nothing — standalone |
| `bin/vault-db` | Builds `~/.cache/vault.duckdb` from the docs vault | fd · yq · jq · duckdb, all installed |

## Setup

Installed via `brewfile-cli`. Nothing to configure.

```sh
brew install duckdb
```

## Commands

```sh
# Interactive SQL shell on a file database (created if missing)
duckdb ~/.cache/vault.duckdb

# One query, scriptable
duckdb ~/.cache/vault.duckdb -c "select shelf, count(*) from docs group by shelf"

# Query a JSON/CSV file directly — no database, no import
duckdb -c "select * from read_json_auto('data.json') limit 5"
duckdb -c "select * from read_csv_auto('data.csv') limit 5"

# The vault pairing — rebuild, then browse in sqlit
vault-db
sqlit --db-type duckdb --file-path=$HOME/.cache/vault.duckdb
```

## Flags

| Flag | Does |
| --- | --- |
| `-c "sql"` | Run one command and exit |
| `-noheader` | Drop the column-name row — for piping |
| `-list` / `-csv` / `-json` | Output format for scripts |
| *(no file)* | In-memory database — gone on exit |

## Why installed
The open-source lane after Supabase closed access (2026-08-06): SQL on real local data with zero infrastructure. `vault-db` turns the docs vault's frontmatter into a 326-row table — the learning dataset for [[15-sqlit|sqlit]].

## Biggest win
`read_json_auto` / `read_csv_auto` — any structured file on disk is instantly queryable, schema inferred. Most "load data into a database" ceremony just disappears.

## Gotchas

- **In-memory is the default.** Forget the filename and your tables vanish on exit — pass the `.duckdb` path.
- **In the shell, `.help` and `.tables` are dot-commands** (sqlite-style), not SQL — semicolons end SQL statements.
- **One writer at a time.** A `.duckdb` file open in sqlit is locked — close it there before `vault-db` rebuilds it.
