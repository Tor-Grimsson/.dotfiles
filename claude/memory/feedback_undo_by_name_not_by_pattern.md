---
name: feedback_undo_by_name_not_by_pattern
description: Undo a command over its known file list, file by file — never a repo-wide pattern; and never recommend `git checkout` on a glob without checking what else in it is uncommitted
metadata:
  type: feedback
---

When undoing a command, **undo exactly what it did, over the enumerable list of
files it touched.** Never write a pattern that re-derives the target set.

And **before recommending `git checkout` on a path glob, check what else in that
glob is uncommitted** — the command cannot tell your damage from someone's work.

**Why:** on 2026-08-29 in kol-ds-ui, a `changeset version` run was aborted and had
to be reverted. It had touched exactly ten files. Instead of undoing those ten, a
regex was written to match the *format* of the blocks it generated — a bare
`## X.Y.Z` heading with no date — and run across every package. That repo keeps
two changelog formats in the same files, and older genuine entries used the plain
one. **56 blocks removed, only 10 of them generated; 46 blocks of real history
destroyed**, `workshop` and `scrape` emptied entirely.

The recovery advice then compounded it. `git checkout -- packages/*/CHANGELOG.md`
was handed over as the fix; the files had last been committed 2026-08-26, so the
checkout also took every entry written since — component 123 → 44 headings, theme
67 → 25, shell 34 → 11. Unrecoverable: unstaged, nothing in the reflog, and
`CHANGELOG.md` is in no package's `files` array so npm tarballs are not a
fallback.

**How to apply:** a revert is a list operation, not a search. Capture the touched
paths *before* running the thing you may need to undo (a version snapshot, an
mtime list), and drive the undo from that list. If a pattern is genuinely
unavoidable, scope it to the captured paths, never to the whole tree. When the
only recovery is the user's, hand them a command narrowed to the exact files —
and say what else the broad form would take. Related: [[project_dotfiles_two_machines]].

Second lesson from the same day, worth its own line: **do not recommend a config
flag from its documentation without running it.**
`onlyUpdatePeerDependentsWhenOutOfRange: true` was proposed as the fix for a
changesets cascade that bumped nine 0.x packages to 1.0.0. It was set, and the
cascade happened anyway — every peer range was `>=` and already satisfied, so
nothing was ever out of range and the flag never engaged.
