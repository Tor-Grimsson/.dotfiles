---
title: Search tools — flags and examples
type: reference
status: active
updated: 2026-10-29
description: Every terminal search tool in one page — fd, rg, grep, find, mdfind, fzf, zoxide, ff — each with its flags and real examples with their output.
tags:
  - project/dotfiles
  - domain/tooling
  - pattern/cli
related:
  - "[[operations/systems/search/INDEX|search]]"
  - "[[operations/systems/search/01-apps|search apps]]"
---

# Search tools

Real output, run from `~/.dotfiles`, trimmed to the first lines.

| Tool | Finds | Install doc |
|---|---|---|
| [[#fd — files and folders by name\|fd]] | names, below a folder | [[documentation/02-file-management/10-fd\|fd]] |
| [[#rg — text inside files\|rg]] | text inside files, fast | [[documentation/02-file-management/11-ripgrep\|ripgrep]] |
| [[#grep — text inside files, the classic\|grep]] | text inside files (yours is ugrep) | — |
| [[#find — names, the macOS built-in\|find]] | names, built into macOS | — |
| [[#mdfind — Spotlight from the terminal\|mdfind]] | names, anywhere Spotlight indexed | — |
| [[#fzf — narrow any list\|fzf]] | nothing — it filters a list as you type | [[documentation/02-file-management/12-fzf\|fzf]] |
| [[#z — folders you've been in\|z]] | folders you've `cd`'d into | [[documentation/02-file-management/13-zoxide\|zoxide]] |
| [[#ff — quick pick, home + drives\|ff]] | names, home + drives, no UI | [[operations/systems/search/01-apps\|apps]] |

## fd — files and folders by name

`fd [WORD] [FOLDER]` — partial and case-insensitive by default, skips hidden and gitignored.

| Flag | Means |
|---|---|
| `-t f` · `-t d` | files only · folders only |
| `-e pdf` | extension |
| `-g NAME` | exact name (glob) |
| `-H` | include hidden |
| `-I` | include gitignored |
| `-d 1` | only one level deep |
| `--changed-within 1d` | modified in the last day (`3h`, `2w` …) |
| `.` as WORD | any name — `fd . FOLDER` lists everything |

```sh
fd -t d lobby
```
```
claude/skills/lobby/
claude/skills/lobby-dotfiles/
claude/skills/lobby-ds/
```

```sh
fd -t f lobby
```
```
bin/lobby
bin/lobby-close
bin/ref-lobby
```

```sh
fd -g INDEX.md docs/operations/systems
```
```
docs/operations/systems/INDEX.md
docs/operations/systems/agent-system/INDEX.md
```

```sh
fd -e pdf atlas ~/Downloads
```
```
/Users/kolkrabbi/Downloads/temp/01-atlas-quote.pdf
/Users/kolkrabbi/Downloads/temp/02-atlas-overview.pdf
```

```sh
fd -e md --changed-within 1d . docs
```
```
docs/documentation/02-file-management/25-qlmarkdown.md
docs/operations/systems/INDEX.md
```

```sh
fd -H -d 1 zshrc ~
```
```
/Users/kolkrabbi/.zshrc
```

## rg — text inside files

`rg WORD [FOLDER]` — recursive, line numbers, skips hidden and gitignored.

| Flag | Means |
|---|---|
| `-l` | file names only |
| `-n` | line numbers |
| `-i` | ignore case |
| `-F` | literal text, no regex |
| `-w` | whole word |
| `-C 3` | 3 lines around each hit |
| `-t md` | only markdown files |

```sh
rg -l drive-index
```
```
docs/scripts/INDEX.md
note/search.md
docs/operations/systems/search/01-apps.md
```

```sh
rg -n "ff()" shell/.zshrc
```
```
365:  ff() {
```

```sh
rg -il "spotlight" docs/operations/systems
```
```
docs/operations/systems/search/01-apps.md
docs/operations/systems/search/INDEX.md
```

## grep — text inside files, the classic

`grep -rn WORD FOLDER` — needs `-r` to recurse. Your `grep` is ugrep (aliased). More: `ref-grep`.

| Flag | Means |
|---|---|
| `-r` | recurse into folders |
| `-n` | line numbers |
| `-i` | ignore case |
| `-l` | file names only |
| `-v` | lines NOT matching |
| `-w` | whole word |

```sh
grep -rl "drive-index" bin
```
```
bin/file-find
bin/drive-index
```

```sh
grep -rn "drive-index" note
```
```
note/search.md:60:Every night at 04:30 `drive-index` writes a list of every path in the
note/search.md:68:| drive-index       | rebuild the lists now                |
```

## find — names, the macOS built-in

`find FOLDER -name 'PATTERN'` — always there, slower and wordier than `fd`. Case-sensitive; `-iname` isn't.

| Flag | Means |
|---|---|
| `-name '*.md'` | name matches (use `*`) |
| `-iname` | same, ignore case |
| `-type f` · `-type d` | files · folders |
| `-path '*search*'` | the whole path matches |
| `-mtime -1` | modified in the last day |
| `-maxdepth 1` | only one level deep |

```sh
find bin -name "drive*" -type f
```
```
bin/drive-index
```

```sh
find docs -name "*.md" -path "*search*"
```
```
docs/documentation/01-shell-terminal/zsh-vi-mode/08-search-and-history.md
docs/operations/systems/search/INDEX.md
docs/operations/systems/search/01-apps.md
```

```sh
find docs -name "*.md" -mtime -1
```
```
docs/scripts/INDEX.md
docs/scripts/vault-db.md
docs/operations/systems/INDEX.md
```

## mdfind — Spotlight from the terminal

`mdfind -name WORD` — instant where Spotlight has indexed. Never sees hidden folders (`~/.dotfiles`), often skips external drives.

| Flag | Means |
|---|---|
| `-name X` | file name contains X |
| `-onlyin FOLDER` | only inside FOLDER |
| `-count` | just the number |
| `-live` | keep running, show new matches |

```sh
mdfind -onlyin ~/Downloads -name .pdf
```
```
/Users/kolkrabbi/Downloads/galdraskraeda-skugga-1940.pdf
/Users/kolkrabbi/Downloads/temp/11-atlas-timeline.pdf
```

```sh
mdutil -s /
```
```
/:
	Indexing enabled.
```

Same for a drive: `mdutil -s /Volumes/kol-ssd-4000`.

## fzf — narrow any list

Searches nothing itself: something prints a list, fzf narrows it as you type. Set to **exact** here (`--exact` in `.zshrc`): a word matches only where that text appears.

| Query word | Means |
|---|---|
| `lobby md` | both words, any order |
| `search` | exact text — also inside `research` |
| `'search` | fuzzy: the letters in order, scattered (`colorspace` matches `corpus`) |
| `^bin` · `md$` | starts with · ends with |
| `/$` | ends in `/` — folders only |
| `!/$` | files only |
| `!md` | leave out anything with `md` |

| Key | Does |
|---|---|
| Ctrl+T | pick a file below here → path typed on the command line |
| Alt+C | pick a folder below here → `cd` into it |
| Ctrl+R | pick a command from history |
| `**` Tab | pick a path in place (`nvim **` Tab) |

`fzf -f "WORDS"` prints the matches without the picker — used below to show results.

```sh
fd | fzf -f "lobby md"
```
```
lobby/INDEX.md
lobby/layout-01.md
```

```sh
fd -t d | fzf -f "search"
```
```
docs/operations/systems/search/
docs/operations/08-research/
```

```sh
fd | fzf -f "lobby /$"
```
```
lobby/
lobby/done/
lobby/inbox/
```

```sh
fd | fzf -f "lobby !/$ !md"
```
```
lobby/layout-01.png
bin/lobby
```

```sh
nvim $(fd -e md | fzf)
```
```
(pick a file → it opens in nvim)
```

## z — folders you've been in

zoxide remembers every folder you `cd` into; `z WORD` jumps to the best match.

| Command | Does |
|---|---|
| `z WORD` | jump to the best match |
| `z WORD WORD` | both words in the path |
| `zi WORD` | pick from the matches |
| `zoxide query WORD` | print the match, don't jump |

```sh
zoxide query dotf
```
```
/Users/kolkrabbi/.dotfiles
```

## ff — quick pick, home + drives

`ff [WORDS]` — fzf over the [[operations/systems/search/01-apps#The lists behind it|drive-index lists]], no preview. Same query words as fzf.

| ff picks | Does |
|---|---|
| a folder | `cd` into it |
| a file | `cd` to its folder, open the file |
| not on this Mac | print the path, copy it |

```sh
ff "aftra 2024"
```
```
(picker → Enter → you're in the folder)
```
