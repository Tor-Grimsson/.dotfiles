---
title: sqlit
type: reference
status: active
updated: 2026-08-06
description: Terminal UI for SQL databases — one keyboard-driven client for 28 engines (SQLite, DuckDB, PostgreSQL, MySQL, Supabase, …). Installed as sqlit-tui via uv; also queries headless for scripts.
aliases:
  - sqlit
  - sqlit-tui
tags:
  - domain/dev
  - pattern/tui
  - integration/uv-tool
links:
  docs: https://github.com/Maxteabag/sqlit
covers:
  - The TUI connection flow and the headless `query` subcommand
  - Opening a file database (DuckDB/SQLite) from the command line
  - The uv driver-injection gotcha for non-SQLite engines
related:
  - "[[07-jq|jq]]"
  - "[[09-llm|llm]]"
---

## Summary
`sqlit` is a keyboard-driven terminal client for SQL databases — browse tables, run queries, save connections. Version 1.5.2, Python/Textual, **28 engines** in one tool: SQLite, DuckDB, PostgreSQL, MySQL, MariaDB, Supabase, MotherDuck, Cloudflare D1, Turso, ClickHouse and more.

The entry point to a database without a GUI app. (The chess.kolkrabbi.io games are **PGN files, not a database** — they'd need parsing into one first.)

## Dependencies

| Command | Does | Needs |
| --- | --- | --- |
| `sqlit` | The TUI, plus headless subcommands | Nothing extra for SQLite |
| `sqlit` on other engines | DuckDB, Postgres, … | That engine's Python driver — see Gotchas |

## Setup

Installed via `uv tool install sqlit-tui` — recorded in `bootstrap-cli.sh` next to the other uv CLIs. Two executables land: `sqlit` and `sqlit-tui` (same thing).

```sh
uv tool install sqlit-tui
```

## Commands

```sh
# The TUI — connection manager first
sqlit

# Try it with zero setup — built-in demo data
sqlit --mock sqlite-demo

# Open a file database straight into the UI (temporary connection, auto-connects)
sqlit --db-type duckdb --file-path games.duckdb
sqlit --db-type sqlite --file-path app.db

# Headless query against a SAVED connection — for scripts and pipes
sqlit query -c chess -q "select * from games limit 10" -o json

# Discover databases running in Docker containers
sqlit docker
```

## Flags

| Flag | Does |
| --- | --- |
| `--db-type <engine>` | Temporary connection type — auto-connects in the UI |
| `--file-path <file>` | The file for file-based engines (sqlite, duckdb) |
| `--password-stdin` | Read the password from stdin — keeps it out of history |
| `-c <name>` | Open a saved connection by name |
| `query -q / -f` | Headless: inline SQL / a .sql file |
| `query -o {table,csv,json}` | Headless output format (default table) |
| `query -l <n>` | Row cap (default 1000, `0` = unlimited) |
| `--theme <name>` | UI theme |

## Why installed
A CLI-first entry to databases: one client for every engine instead of one GUI per vendor, and it opens the DuckDB/SQLite files already on disk without a server.

## Biggest win
`sqlit query -o json` makes any saved connection scriptable — SQL in, JSON out, pipeable into `jq`.

## Gotchas

- **Only SQLite works out of the box.** Other engines need their Python driver; the app offers to install missing drivers itself, but it detects pip/pipx — under **uv** the reliable path is injection: `uv tool install sqlit-tui --with duckdb` (or `psycopg2-binary` for Postgres).
- **`--password` lands in shell history** — use `--password-stdin`.
- **Supabase is an engine here too** — but access was closed 2026-08-06; DuckDB/Postgres are the open-source lane.
