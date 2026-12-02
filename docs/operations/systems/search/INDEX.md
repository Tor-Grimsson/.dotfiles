---
title: Search — finding things on two Macs
type: reference
status: active
updated: 2026-10-29
description: The home for search — which question goes to which tool (jump, file name, text, docs, drives), why fzf filters a list rather than searching, why the fast tools build their list ahead of time (vault-db → doc-find, drive-index → ff), and Spotlight's place. Apps in 01-apps, tool flags and examples in 02-tools.
tags:
  - project/dotfiles
  - domain/tooling
related:
  - "[[operations/systems/INDEX|systems/]]"
  - "[[operations/systems/search/01-apps|search apps]]"
  - "[[operations/systems/search/02-tools|search tools]]"
---

# Search

| Page | Holds |
|---|---|
| this page | the FAQ, and how the pieces fit |
| [[operations/systems/search/01-apps\|01-apps]] | `file-find` · `doc-find` — the full-screen apps: keys, examples |
| [[operations/systems/search/02-tools\|02-tools]] | `fd` · `rg` · `grep` · `find` · `mdfind` · `fzf` · `z` · `ff` — flags and examples |

## FAQ — start here

| I know… | Type | More |
|---|---|---|
| part of the name | `fd WORD` | [[operations/systems/search/02-tools#fd — files and folders by name\|fd]] |
| part of the name, it's a folder | `fd -t d WORD` | [[operations/systems/search/02-tools#fd — files and folders by name\|fd]] |
| the exact name | `fd -g NAME.ext` | [[operations/systems/search/02-tools#fd — files and folders by name\|fd]] |
| two words from the name, any order | `fd \| fzf -f "WORD WORD"` | [[operations/systems/search/02-tools#fzf — narrow any list\|fzf]] |
| the type | `fd -e pdf WORD` | [[operations/systems/search/02-tools#fd — files and folders by name\|fd]] |
| roughly where it is | `fd WORD ~/Documents` | [[operations/systems/search/02-tools#fd — files and folders by name\|fd]] |
| it's hidden (starts with `.`) | `fd -H WORD` | [[operations/systems/search/02-tools#fd — files and folders by name\|fd]] |
| I touched it recently | `fd --changed-within 2d . FOLDER` | [[operations/systems/search/02-tools#fd — files and folders by name\|fd]] |
| it's on this Mac or a drive — show me | `file-find WORD` · Prefix + Ctrl+E | [[operations/systems/search/01-apps#file-find\|file-find]] |
| it's on this Mac or a drive — quick | `ff WORD` | [[operations/systems/search/02-tools#ff — quick pick, home + drives\|ff]] |
| it's somewhere Spotlight indexed | `mdfind -name WORD` | [[operations/systems/search/02-tools#mdfind — Spotlight from the terminal\|mdfind]] |
| a word inside the file | `rg -l WORD FOLDER` | [[operations/systems/search/02-tools#rg — text inside files\|rg]] |
| a word inside, not its case | `rg -il WORD FOLDER` | [[operations/systems/search/02-tools#rg — text inside files\|rg]] |
| it's in my docs or cards | `doc-find WORD` · Prefix + Ctrl+U | [[operations/systems/search/01-apps#doc-find\|doc-find]] |
| I've been in that folder | `z WORD` | [[operations/systems/search/02-tools#z — folders you've been in\|z]] |
| it's a folder below here | Alt+C | [[operations/systems/search/02-tools#fzf — narrow any list\|fzf]] |
| I want its path on the command line | Ctrl+T | [[operations/systems/search/02-tools#fzf — narrow any list\|fzf]] |
| it's a bookmarked folder | `to TAG` | [[scripts/20-files\|files / to]] |
| I typed the command before | Ctrl+R | [[operations/systems/search/02-tools#fzf — narrow any list\|fzf]] |
| a question about my docs, in SQL | `sqlit` · `duckdb` | [[scripts/vault-db\|vault-db]] |

`fd` and `rg` search from the folder you're in unless you give a folder. In the terminal: `ref-grep faq`.

## Name the question first

Most "search" is really "get me to the folder I already know". Navigating by memory of the tree is fine, and the jump tools (`z`, Alt+C, `to`) just make that memory faster. Searching is for the other cases: a file whose name you half know, text you remember writing, something on a drive you haven't opened in a year. Each of those has one tool. Reaching for the wrong one (fzf to *find* something, `rg` to find a *file name*) is why search feels weak.

## fzf searches nothing

fzf narrows a list as you type. Something else has to make the list:

| Producer | fzf picks | Result |
|---|---|---|
| `fd` (files below here) | Ctrl+T | path typed onto the command line |
| `fd -t d` (folders below here) | Alt+C | `cd` into it |
| shell history | Ctrl+R | the command, ready to run |
| zoxide's visited folders | `zi` | `cd` into it |
| the drive lists | `ff` | `cd` + open, or copy the path |
| the docs database | `doc-find` | the matching lines → nvim |

That is why it combines with everything: `fd | fzf`, `rg -l WORD | fzf`, `brew list | fzf`. A space in the query means "all these words, any order", matching is exact (set in `.zshrc`; `'word` for fuzzy), `!word` leaves it out.

## Build the list ahead of time

Walking a disk is slow; reading a list is instant. The fast tools here all write the list down once and search the written copy:

| Builds | When | Searched by |
|---|---|---|
| zoxide's database of folders you `cd` into | every `cd` | `z`, `zi` |
| Spotlight's index | constantly, by macOS | `mdfind`, ⌘Space |
| `vault-db` — the repo's markdown as a DuckDB table | when you run it | `doc-find`, `sqlit` |
| `drive-index` — every path in home and on each drive | nightly 04:30 (launchd) | `file-find`, `ff` |

The cost is freshness: a list only knows what existed when it was built. `vault-db` and `drive-index` rebuild on demand when that matters. The database work (DuckDB, sqlit, `vault-db`) and the drive index are the same idea at two sizes: the database keeps rows with fields you can ask about in SQL, the drive index keeps only paths.

## The drives and Spotlight

Spotlight's index is quick where it exists, but its UI is slow and it often skips external drives. `mdutil -s /Volumes/<drive>` says whether a drive is indexed. The iMac's drives are covered by `drive-index` instead, which works with a drive unplugged and from the MBP over tailscale. Details: [[operations/systems/search/01-apps|file-find]].

On the GUI side, [[documentation/09-productivity-desktop/01-raycast|Raycast]] is the launcher in front of Spotlight's index.
