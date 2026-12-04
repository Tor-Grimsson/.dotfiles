---
title: The _local folder
type: playbook
status: active
updated: 2026-12-03
description: How a repo's `_local/` is laid out, how an old `_tmp/` is sorted into it, and how `retired/` is archived with a record in docs.
aliases:
  - local-folder
  - sort-tmp
sources:
  - claude/CLAUDE.md
tags:
  - project/dotfiles
  - domain/ai/llm
related:
  - "[[05-working-rules|working rules]]"
  - "[[INDEX|claude & agents]]"
---

# The _local folder

Every repo keeps one folder out of the tree: `_local/`. This is what it looks like and how an old `_tmp/` becomes one. The reference for the sort is kol-ds-ui (`~/dev/projects/kol-ds-ui/_local/`, 606 entries sorted 2026-12-03: 247 retired, 410 trash, one left in `tmp/`). kol-fxr was sorted earlier, before `tmp/` stopped being a kind, and is not the model.

```
_local/
  retired/      NNN-<what>/  and INDEX.md
  tmp/          NNN-<what>/
  screenshots/  NNN-<what>.png
  trash/
  README.md
  SORTED.md     (only in a repo that had a `_tmp/`)
```

| Folder | Holds | Rule |
|---|---|---|
| `retired/` | Code, assets and docs taken out of the tree | Kept |
| `tmp/` | A task's scratch while the task runs; after a sort, only what could not be judged | Purgatory. Nothing is emptied from here; what can go moves to `trash/` first |
| `screenshots/` | Pictures shown to him, one flat numbered list | His. Nothing else goes here |
| `trash/` | What can be deleted | During normal work a thing moves here only on his word. In an archive session the agent sorts trash into it. Emptying it is his |

The archive session is run with the `/arc` skill (`claude/skills/arc/SKILL.md`); `/arc ledger` writes the record after he has zipped.

`_local/tmp/` does the job the old `_tmp/` at the repo root did: it is where an agent puts its working files, every day, without asking. The one difference is that a thing taken out of the tree goes to `retired/`, not here.

Names in `retired/` and `tmp/` are `NNN-<what>`: three digits, the next number up, each folder its own sequence, no date. Nothing is deleted by an agent, here or anywhere.

## 0. Prerequisites

- **His word for this repo.** A new `_local/` may be made at any time. Sorting an existing `_tmp/` into it happens only when he says to sort that repo.
- **The agent does what he tells it in that session, and nothing more.**
- No other session is writing into `_tmp/` while it is sorted.

## 1. Make the folder

1. Add `_local/` to the repo's `.gitignore`. Leave an existing `_tmp/` line in.
2. Make `_local/` with all four folders, empty ones included.
3. Write `_local/README.md` from the text in section 6.

A repo with no `_tmp/` is done here.

## 2. Assign every entry

The sort answers one question per entry: **is this kept, or can it go?** Kept is `retired`. Can go is `trash`. **The agent makes that call itself.** The test: code, or anything else we might want to look at again, is kept. Playwright screenshots, screen recordings, tool output and throwaway data files are trash. List `_tmp/` and give each entry one kind by what it holds, with one line of why.

| It holds | Kind |
|---|---|
| Source, assets, docs or config taken out of the tree | `retired` |
| A lobby ticket copy, a superseded skill, hook or script | `retired` |
| Notes, briefs, plans, or anything a doc in the repo points at | `retired` |
| Walk, check or browser tool output, logs, build output | `trash` |
| Screenshots and pictures an agent made while working | `trash` |
| Superseded exports, package copies, empty folders | `trash` |
| Both: a folder with a `retired/` inside, or source beside scratch | `mixed` |
| A folder a script or tool still writes to | `tmp` |
| Something the agent truly cannot judge after opening it | `tmp` |

During work, `tmp/` is the normal place for a task's scratch, and that does not change. It is only in a sort for the archive that it stops being a kind: after the sort it holds only the uncertain and the still in use, and that should be a handful. Hundreds of entries in `tmp/` means the sort was not done.

In doubt between kept and can go, `retired`.

An old `_screenshots/` folder at the repo root is sorted the same way, by what each thing in it is: to `retired/` if it is kept, to `trash/` only if it is trash. The same goes for everything in `_tmp/`. Nothing goes to `trash/` because of the folder it came from.

## 3. Number

Sort the entries by their old name, which puts the dated ones in date order and the undated ones last. Walk the list once and hand out numbers, `retired/` and `tmp/` each counting from 001 (or from the next free number if the folder already has entries). Drop the date, keep the rest of the name: `2026-10-07-menuflyout` becomes `retired/001-menuflyout`. Entries going to `trash/` keep their old names.

**Nothing sits loose in `retired/` except `INDEX.md`.** A single loose file gets a folder of its own, `NNN-<what>/`, with the file inside under its own name: `dylgjur.mjs` becomes `retired/014-dylgjur/dylgjur.mjs`. Files that belong together may share one folder: a set of icons, the scripts of one measurement. The same holds when a file is retired during normal work.

A `mixed` entry is split in two: the kept part becomes `retired/NNN-<what>`, the rest goes to `trash/`.

## 4. Follow his instruction

How far the agent goes, and when it stops to show him something, is whatever he says in that session. This doc adds no step of its own here.

## 5. Move and record

Move each entry with `mv`. Then write `_local/SORTED.md`:

```markdown
# What was in `_tmp/`, sorted YYYY-MM-DD

N folders: N retired, N trash, N mixed and split, N left in tmp. Nothing was deleted. The rule that sorted them is in `README.md`.

| Was `_tmp/…` | Kind | Now | Why | Size |
|---|---|---|---|---|
| `2026-10-07-menuflyout` | retired | `_local/retired/001-menuflyout` | source taken out of the tree | 0.1 MB |
| `2026-10-07-hub-walk` | trash | `_local/trash/2026-10-07-hub-walk` | walk output | 7.2 MB |
```

Write `_local/retired/INDEX.md` in the same pass, one row per retired folder (section 7).

**No empty `_tmp/` or `_screenshots/` is left at the repo root.** Once emptied, the folder itself is trash: move it into `_local/trash/`. The `_tmp/` line stays in `.gitignore`.

Report to him in a few lines: the counts and sizes of retired, trash and tmp, and what is left in `tmp/` and why. Emptying `trash/` is his.

## 6. The README

`_local/README.md`, the same in every repo:

```markdown
# _local

Everything kept out of the repo. Gitignored, one line. Four folders, four kinds.

| Folder | Holds | Rule |
|---|---|---|
| `retired/` | Code, assets and docs taken out of the tree | Kept. This is what gets archived |
| `tmp/` | Scratch of a task: briefs, notes, logs, walk output, agents' working pictures | Purgatory. Nothing is emptied from here; what can go moves to `trash/` first |
| `screenshots/` | Pictures shown to him, one flat numbered list | His. Nothing else ever goes here |
| `trash/` | What can be deleted | During normal work a thing moves here only on his word. In an archive session the agent sorts trash into it. Emptying it is his |

## Names

- `retired/` and `tmp/`: `NNN-<what>`, three digits, the next number up, a sequence of its own in each folder. No date in the name.
- `screenshots/`: `NNN-<what>.png`, the next number up.
- Nothing is deleted by an agent, here or anywhere.
- When the repo is sorted for the archive, every entry is decided as retired or trash. After that `tmp/` holds only what is still being written to or what truly cannot be judged. In doubt, retired.

`SORTED.md` is the record of what the old `_tmp/` held and where each folder went. `retired/INDEX.md` lists every retired folder: what it was and why it was taken out. It goes with the archive.

## Archives

- Ledger: `docs/operations/NN-archive/01-archive-ledger.md`.
```

Drop the `SORTED.md` sentence in a repo that never had a `_tmp/`. Under Archives, add a line per archive taken and the number the next retired folder gets.

## 7. The retired index and the archive

**Every retired folder has a row.** `_local/retired/INDEX.md` is one table: folder, what it was, why it was taken out, date. The row is added in the same move that retires the thing.

**Every archive has a record in docs.** He makes the zip and he moves it. The agent makes neither: its whole part is the record. The zip is named `<repo>-retired-<first>-<last>-<date>.zip`, for example `kol-branding-retired-001-028-2026-12-03.zip`, with `retired/INDEX.md` inside. Zip, not 7z.

When he says `retired/` is being archived, the agent:

1. Makes sure `retired/INDEX.md` has a row for every folder, so it is complete before he zips.
2. In `docs/operations/NN-archive/` (the next free number; make the folder with its `INDEX.md` the first time) add a row to `01-archive-ledger.md`: date, zip name, what it holds, size, where it is kept. The ledger also carries a table of where files outside git live (`_local/retired`, `tmp`, `trash`, `screenshots`, and a `media/` folder if the repo has one).
3. Beside the ledger, put a copy of the archive's `INDEX.md`, named after the zip: `02-kol-branding-retired-001-028-2026-12-03.md`.
4. Note the archive in `_local/README.md` under Archives.
5. Once the zip has left the machine, numbering carries on (after 028 the next retired folder is 029) and `retired/` starts a new `INDEX.md`. Paths that pointed at the archived folders now point inside the zip.

**Archives are kept on the iMac at `/Volumes/dev/_local-dev-archive/`.** That is what the ledger's "kept on" column names. **He makes the zip and moves it there himself.** The agent never zips, moves, copies or uploads an archive, on either machine. It writes the README note, the ledger and the repo's docs. Reference: `~/dev/projects/kol-branding/docs/operations/03-archive/`.

## 8. Verification

- Every folder in `retired/` has a row in `retired/INDEX.md`.
- `retired/` holds only `NNN-<what>/` folders and `INDEX.md`, no loose files.
- Every archive has a ledger row and a copy of its index in `docs/operations/NN-archive/`.

- No `_tmp/` or `_screenshots/` folder is left at the repo root, and `_local/` has four folders and `README.md`.
- `tmp/` holds only a handful, each with a reason in `SORTED.md`.
- The row count of `SORTED.md` equals the number of entries `_tmp/` held.
- Every `Now` path in `SORTED.md` exists.
- No number repeats inside `retired/` or inside `tmp/`.
- Paths in the repo's docs that pointed into `_tmp/` are updated from the `SORTED.md` table.
