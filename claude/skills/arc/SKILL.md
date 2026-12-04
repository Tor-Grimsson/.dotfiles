---
name: arc
description: Run an archive session on THIS repo's `_local/` — sort everything in `_local/tmp/` (and an old root `_tmp/` or `_screenshots/`) into `retired/` or `trash/`, write `SORTED.md` and `retired/INDEX.md`, and, once he has zipped `retired/`, write the archive ledger in the repo's docs. Never deletes, never zips, never moves an archive. Use on /arc, or when the user says to sort, clean up or archive a repo's `_local` or `_tmp`. Not for normal work, where scratch just goes in `_local/tmp/`.
---

# arc — sort `_local/` and record the archive

**Read `~/.dotfiles/docs/operations/systems/claude-harness/09-local-folder.md` first. It is the whole procedure; this skill only says when to run it and what never to do.**

Two modes exist and this skill is only the second:

- **Normal work** — scratch goes in `_local/tmp/`, a picture for him in `_local/screenshots/`, a thing taken out of the repo in `_local/retired/` with its index row. No sorting, no skill.
- **Archive session** — he invoked this. Everything gets decided.

## `/arc` — the sort

1. No `_local/` yet → make it (doc § 1): gitignore line, four folders, `README.md` from doc § 6.
2. Decide every entry in `_local/tmp/`, and in a root `_tmp/` or `_screenshots/` if they exist, as **retired or trash** (doc § 2). You make the call:
   - Code, or anything we might want to look at again → `retired/`.
   - Playwright screenshots, screen recordings, tool output, throwaway data files → `trash/`.
   - In doubt → `retired/`.
   - Still written to by a script, or truly impossible to judge → stays in `tmp/`. That is a handful, never hundreds.
3. Number and move (doc § 3, § 5). `mv` only. **A single loose file gets its own `NNN-<what>/` folder** with the file inside, and files that belong together (a set of icons, one measurement's scripts) may share one folder; nothing sits loose in `retired/` except `INDEX.md`.
4. Move the emptied `_tmp/` and `_screenshots/` folders themselves into `_local/trash/`. No empty folder stays at the repo root.
5. Write `_local/SORTED.md` and a row per retired folder in `_local/retired/INDEX.md`.
6. Report in a few lines: counts and sizes of retired, trash and tmp, and what stayed in `tmp/` and why.

## `/arc ledger` — after he has zipped

He makes the zip of `retired/` and moves it to `/Volumes/dev/_local-dev-archive/` on the iMac. When he says that is done (or about to be), write the record (doc § 7): the ledger row and the index copy in `docs/operations/NN-archive/`, the note in `_local/README.md`, and fix paths in the repo's docs that pointed at the archived folders.

## Never

- Delete anything, or empty `trash/`. Emptying is his.
- Make the zip, or move, copy or upload an archive.
- Put anything in `_local/screenshots/`. That folder is his pictures.
- Send a thing to `trash/` because of the folder it came from. It goes there only if it is trash.
- Leave a loose file in `retired/`. Every retired thing is a numbered folder.
- Go further than he said in this session.
