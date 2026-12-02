---
title: Search apps — file-find · doc-find
type: reference
status: active
updated: 2026-10-29
description: The two full-screen search apps built here — file-find (any file or folder by name, home + drives, filters + preview) and doc-find (text in the repo's docs and cards, ranked, with tags). Keys, examples, setup, facts.
tags:
  - project/dotfiles
  - domain/tooling
  - pattern/cli
related:
  - "[[operations/systems/search/INDEX|search]]"
  - "[[operations/systems/search/02-tools|search tools]]"
  - "[[scripts/vault-db|vault-db]]"
---

# Search apps

| App | Finds | Data |
|---|---|---|
| `file-find [words]` · Prefix + Ctrl+E | any file or folder by name — home + drives | `~/.cache/drive-index/` (nightly) |
| `doc-find [words]` · Prefix + Ctrl+U | text in my docs and cards | `~/.cache/vault.duckdb` (`vault-db`) |

## file-find

```sh
file-find atlas pdf
```
```
all > atlas pdf                     108/62258
 filters
   folder  file  pdf  image  video  audio  md
/Users/kolkrabbi/Downloads/temp/04-atlas-plan.pdf
/Users/kolkrabbi/Downloads/temp/01-atlas-quote.pdf
…
```

| Part | Is |
|---|---|
| search | every word must be in the path, any order |
| filters | click to keep only that kind/type; click again to drop |
| results | with nothing typed: every path in index order (home first, so Downloads is on top) |
| right side | preview of the highlighted line, not an explorer |

| Key | Does |
|---|---|
| ↑ ↓ | move — the preview follows |
| Enter | open it (folder → Finder) |
| Ctrl+O | quit and `cd` to its folder (in the popup: the pane underneath) |
| Ctrl+S | scope: `home` · each drive · `imac/…` |
| Ctrl+Y | reveal in yazi |
| ? | keys |
| Esc | clear the search · quit |

| Preview shows | For |
|---|---|
| size · date, then a tree | folder |
| the picture | png jpg gif webp heic tiff svg psd … |
| rendered | md |
| text of pages 1–2 | pdf |
| duration and streams | video · audio |
| `not on this Mac` | a path on an unplugged drive or the other Mac |

### The lists behind it

| Command | Does |
|---|---|
| `drive-index` | rebuild the lists now |
| `drive-index --sync` | MBP: copy the iMac's lists here |
| `ff [words]` | the same lists, quick pick, no UI — see [[operations/systems/search/02-tools#ff — quick pick, home + drives\|ff]] |

```sh
drive-index
```
```
home: 62258 paths
BISKUP_8TB: … paths
```

| Fact | |
|---|---|
| the lists | `~/.cache/drive-index/<name>.txt`, one path per line, folders end in `/` |
| home list | skips `~/Library`, `.Trash`, hidden and gitignored files (`node_modules`) — ~3 s |
| drive lists | keep hidden files; skip macOS bookkeeping (`.Spotlight-V100`, `.DS_Store`, `._*` …) |
| skipped volumes | the boot volume and mounted `.dmg` images |
| unplugged drive | its list stays, still searchable |
| on the MBP | the iMac's lists are copied into `imac/` first; offline, the last copy is used |
| freshness | at most a night old |
| logs | `/tmp/drive-index.{out,err}.log` |

Nightly at 04:30: `bootstrap.sh` installs `macos/launchd/com.kolkrabbi.drive-index.plist`. By hand:

```sh
cp ~/.dotfiles/macos/launchd/com.kolkrabbi.drive-index.plist ~/Library/LaunchAgents/
launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/com.kolkrabbi.drive-index.plist
```

## doc-find

```sh
doc-find lobby watch
```
```
docs > lobby watch                 7/7
 keywords
   domain/tooling  project/dotfiles
   pattern/automation  pattern/cli
 70  Every write and read path — skil··
 18  Use cases — five worked examples··
 16  Triggers — every way a run can s··
```

| Part | Is |
|---|---|
| search | every word must appear in the file — title, description, tags, path or body |
| number | hits; a hit in a heading counts 3× |
| keywords | tags of the listed docs; click one to keep only docs with it |
| right side | the doc, rendered |

| Key | Does |
|---|---|
| Enter | the doc's matching lines → Enter again → nvim at that line |
| Ctrl+S | scope: `docs` · `.kol` · `ref` · `note` (default `docs`) |
| Ctrl+Y | reveal in yazi |
| ? | keys |
| Esc | clear the search · back · quit |

It never rebuilds: run `vault-db` after files change. Close the file in sqlit first — while sqlit holds it, nothing else can open it. Builder and SQL: [[scripts/vault-db|vault-db]].
