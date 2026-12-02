# database — explainer notes

Filter: `note-database <word …>` · what the database pieces MEAN — the
vault setup is the worked example.

## the pieces — engine, ui, builder

Three tools, one job each. Nothing needs a server or an account — the
whole database is one local file, `~/.cache/vault.duckdb`. Lose it,
rebuild it: `vault-db` recreates it from the repo every run.

| piece    | is                                     |
|----------|----------------------------------------|
| DuckDB   | the ENGINE — stores rows, runs SQL     |
| sqlit    | the UI — browse tables, type queries   |
| vault-db | the BUILDER — frontmatter → rows       |

## the words — table, row, column, query

A table is a spreadsheet with rules: every row has the same columns.

| word   | means                                  |
|--------|----------------------------------------|
| table  | one grid — ours is `docs`              |
| row    | one record — here, one doc             |
| column | one field — `title`, `status`, `words` |
| query  | a question, written in SQL             |
| schema | the column list and their types        |

## sql — reading a query

`select shelf, count(*) from docs group by shelf` reads as: *from the
docs table, bunch the rows by shelf; for each bunch show name and size.*

| clause     | says                                 |
|------------|--------------------------------------|
| select …   | which columns the answer shows       |
| from docs  | which table to ask                   |
| where …    | keep only rows that match            |
| group by … | bunch rows before counting           |
| order by … | sort the answer                      |
| limit n    | first n rows only                    |

[e] — as typed, in sqlit or `duckdb ~/.cache/vault.duckdb`:

```sql
select title, updated from docs where updated < '2026-07-01' order by updated limit 15;
```

## the loop — rebuild, browse

close the file in sqlit before re-running vault-db — one writer at a time

[e] — as typed:

```sh
vault-db
sqlit --db-type duckdb --file-path=$HOME/.cache/vault.duckdb
```

----
doc: docs/documentation/04-dev-languages/16-duckdb.md
