---
title: ref — system & engine
type: reference
status: active
updated: 2026-07-29
description: The desk-reference-card dispatcher — one engine (bin/ref) printing topical cards, filtered by words in section titles; glow-rendered. `ref --cards` is the live card list; this doc deliberately does not copy it.
aliases:
  - ref
tags:
  - project/dotfiles
  - domain/shell
  - pattern/cli
related:
  - "[[INDEX|ref-system index]]"
  - "[[02-cards|02 — cards]]"
  - "[[20-files|files]]"
  - "[[20-files|files]]"
---

## Summary

`ref` is the parent of the reference-card family: flat, hand-kept, filterable markdown cards printed straight to the scrollback. Bare `ref` lists the cards; `ref <card> [word …]` prints one, filtered by words in its section titles.

## Commands

```sh
ref                     # list the cards
ref desk                # the whole out-of-terminal card
ref desk refresh        # just the widget refresh/debug section
ref-nvim insert         # hyphenated alias per card; words filter sections
ref-nvim plugins git    # all words must match the section title
ref keys tmux popover   # same as `keys tmux popover`
ref-pick                # interactive: pick a card, pick a section, read it
ref-quick               # the daily few, rendered out of their own cards
ref-quick git           # narrow that list — `ref-quick gh` is the one block
```

In tmux, **Prefix + Ctrl+F** opens `ref-pick` in a popup — fuzzy-pick at both levels, Enter drills in, Esc walks out. A query matching no card name falls through to `ref --grep <word …>` (content search — every section, any card, whose text carries all the words), so "pop" lands on tmux's popup sections instead of a dead 0/21.
`ref-<card> --help` prints the card's data path + live section list (pulled from the data file, never stale).

### `quick` is a VIEW, not a card (2026-09-03)

`ref/quick.list` holds one **pointer** per line — `<card> <word …>`, exactly what you would type after `ref-<card>` — and `ref-quick` renders each block **out of its own card**. Nothing is copied, so a favourite cannot drift from the thing it points at; a section renamed on the card is a lint failure here, not a silent hole.

It is deliberately kept **out of `card_list()`**, because every walker there (`card_def`, `--grep`, the lint's file sweep) wants a data file and `quick` has none. `bin/ref-pick` adds it to the top of its own list, and `ref --lint` gains a pass that resolves every pointer and exits 1 on a dead one.

| you type | you get |
|---|---|
| `ref-quick` | every pointer, as a block |
| `ref-quick <word>` | only pointers whose line carries it — narrows the LIST, not the titles |
| `ref-quick --raw` | the same, unrendered — what the desk widget's `quick` tab parses |
| `ref-quick --help` | the pointer list itself |

## The pipeline

| stage                                       | owner                                                    | doc                 |
| ------------------------------------------- | -------------------------------------------------------- | ------------------- |
| card data — one table-dialect file per card | `ref/*.md` · `files/folders.md`                          | [[02-cards\|02]]    |
| engine — registry, filter, renderer pick    | `bin/ref` (`card_def()` · awk section filter · `show()`) | this doc            |
| renderer — bat (highlight) or glow (render) | per-card field in `card_def()`                           | [[03-glow\|03]]     |
| theme — glow's style values                 | `ref/glow-style.json` (vendored, wired 2026-08-02)       | [[04-theme\|04]]    |
| screen — scrollback-only printing           | cat-pipe + `CLICOLOR_FORCE` in `show()`                  | [[05-terminal\|05]] |

## The engine, in three parts

`bin/ref` — quote what it explains, run the real thing:

- `card_def()` — the registry: card → `data-file|base-tag|renderer`. Every card owns its file since the keys dissolution (2026-07-29); the base-tag slot remains for future scoped views. All cards carry the `glow` renderer.
- the awk filter — keeps sections whose `## ` title contains ALL requested words, case-insensitive substring. Every card uses natural titles; the old tag words all survive in them ([[02-cards|02]]).
- the fallback (2026-11-28) — when no title has the words, `ref` widens instead of printing nothing: the card's own text, then every card's titles, then every card's text. `ref-terminal tools` used to dead-end.
- `show()` — glow renders every card ([[03-glow|03]]; [[05-terminal|05]] for the pager/color mechanics); bat remains only as the no-glow fallback.

## Why it exists

The `keys` pattern (one concern, flat tagged data, zero prose) proved the most-used shell utility — worth systematising. One dispatcher owns the engine; each new reference costs a data file plus a registry line, not a new script.

## The sibling family — `note` (2026-08-05, renamed from `notes` 2026-08-06)

`bin/note` + `note/*.md` + `note-<card>` is a **second engine, not a second format**. ref cards say what a *tool does* — keybinds and steps; note cards explain *systems* — what a thing means. The dialect in [[02-cards|02 — cards]] governs both, `ref --lint` checks `note/*.md` alongside `ref/*.md`, and `~/.claude/skills/ref-admin` is the arbiter for either.

Notes was briefly built *exempt* from the dialect on the grounds that a 46-char cell suits keybinds and not prose. Wrong call, reversed the next day: prose belongs in the paragraphs around the table, exactly as `ref/yazi.md` already does it. Two ways to express the same thing always drift — the reason is recorded in `card_lint()` itself so the next family hits it before writing a file. Own record: [[note-system|note system]].

### `brew` is GENERATED, not hand-kept (2026-11-28)

`ref-brew` lists what is installed. `bin/ref` writes `ref/brew.md` from `brewfile-cli` and `brewfile-gui` whenever either is newer, so the card cannot drift from the manifest. Sections are the brewfiles' own `# ── name ───` rules, rows are the trailing comments. Edit a brewfile, never the card.

## Adding a card

Five edits for a **ref** card, **two** for a note card — and the easiest to miss is `card_list()`, because a card omitted there still prints fine by name while being invisible to `ref --cards` and therefore to `ref-pick`. A note card has no registry at all: `bin/note` reads the directory.

1. Drop a table-dialect `.md` in `ref/` — natural `## ` titles carrying the filter words, tables with NO per-row spacers, cells under 46 characters ([[02-cards|02]] for the rules; **`ref --lint` checks all of it**).
2. Add the name to `card_list()` in `bin/ref`, alphabetically — this is what `ref --cards` and `bin/ref-pick` read.
3. Add one `card_def()` line with the `glow` renderer field.
4. Add a `usage()` row so the card appears in the index.
5. Add the matching `bin/ref-<card>` alias — three lines, copy any existing one, `chmod +x`.

The same five are on the desk as `ref-ref editing`.
