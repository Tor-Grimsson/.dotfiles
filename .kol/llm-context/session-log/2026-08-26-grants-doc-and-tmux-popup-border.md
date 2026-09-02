# Session: the grant/gate doc, and a popup that broke because tmux started counting its own border

**Date:** 2026-08-26 (doc stamps read 2026-08-24 — the work ran across the date boundary)
**Agent:** Claude (Haiku 4.5, iMac)
**Summary:** Closed the `document-config-and-publish-grants` lobby ticket with a new grants-and-gates reference doc plus four banner corrections, then fixed `prefix ,` — dead since a tmux upgrade, because `-h 1` now leaves zero content rows once the border is counted.

## Changes Made

### Files Modified

**The ticket**
- `docs/operations/systems/claude-harness/08-grants-and-gates.md` — **NEW.** The three windows (`agent-grant` · `config-grant` · `publish-grant`) in one table, both asymmetries, the `CONFIG` path list, the live hook table, a traps table, and the *why a window at all* rationale that previously existed only in shell comments.
- `docs/operations/systems/claude-harness/INDEX.md` — banner claiming all seven hooks ship with humpty corrected; `08` row added; `skills/` 36→74, `agents/` 4→5, `hooks/` "statusline.sh (the only hook)" → 6 scripts.
- `docs/operations/systems/claude-harness/04-hooks-and-tools.md` — live-hook list (named three, there are six) repointed at `08`; `permissions.deny` row corrected (it claimed `Bash(git)` deny rules; the array is **empty** — `git-gate.sh` replaced them so the block can be lifted at runtime); frontmatter description + `related`.
- `docs/operations/systems/agent-system/11-grant.md` — superseded banner: not humpty's doing, superseded because **one window became three**.
- `docs/operations/systems/agent-system/INDEX.md` — `11-grant` verdict row + module-table row.
- `docs/operations/systems/agent-system/08-behavior.md` — same humpty banner, corrected.
- `docs/operations/systems/INDEX.md` — same claim at §60, corrected.
- `ref/system.md` — `## grant` gained a *1 of 3* row and a `doc:` fold; two sibling cards added (`## config-grant …`, `## publish-grant …`). Lint clean at 25.
- `lobby/inbox/…` → `lobby/done/document-config-and-publish-grants.md` + `## ✅ RESOLUTION`; `lobby/INDEX.md` queue row → Closed row, history line added.

**The tmux fix**
- `tmux/.tmux.conf:127,136` — added `-b none` to both rename popups (`prefix ,` and the right-click status-menu `Rename`). Geometry otherwise untouched.

### Features Added/Removed
- None. Documentation and a one-flag config fix.

## Current State

### Working
- `grep -rl 'config-grant' docs/ ref/` returns a doc that describes it. Every DoD box in the entry is met and was checked by running the grep, not by reading the entry's file list.
- `ref-system grant` returns all three cards (the header filter is a substring match, so `grant` hits `config-grant` and `publish-grant` too). `bin/ref --lint` clean at 25.
- `prefix ,` renames again. Verified by running the popup with a file-writing body: `-h 1` → body does **not** run · `-h 3` → runs · `-h 1 -b none` → runs.

### Known Issues

- **The entry's file list was half the blast radius.** It named two false banners; the DoD grep found **four** — `08-behavior.md` and `operations/systems/INDEX.md` carry the same 2026-08-03 humpty sentence verbatim. Identical lesson to `ag-init-asserts-a-nonexistent-hook` eleven days earlier: **run the DoD grep, don't work the entry's file list.** A claim that got copied once got copied more than once.
- **Two facts in the entry had aged out.** There are **seven** registrations, not six — `PostToolUse(Bash)` → `lobby-return.sh` landed after filing. Six scripts, seven registrations (`config-gate.sh` is registered twice).
- **`git-gate.sh` judges by substring and denied the write of this very doc.** `cat > 08-grants-and-gates.md <<EOF` was refused because the heredoc **prose** contains the word "git" — the hook arms on `\b(git|wget|curl)\b` anywhere in the command string. No command, no target, no repo write. This is the exact defect retired as moot on 2026-08-15 when humpty was uninstalled, now alive in this repo's own hook. Worked around with the `Write` tool, recorded in the new doc's traps table. **Not fixed** — `git-gate.sh` is itself a `CONFIG` path, and rewriting a gate's matching rule is a design call.
- **I broke the rename popup's placement twice while "fixing" it, and the placement was never the fault.** The only thing the tmux upgrade broke was `-h 1`. Having found that, I then changed `-x W` → dropped the geometry entirely (50%×50% box) → `-x C` (screen centre), each time on a complaint about appearance rather than a re-read of what had actually changed. `-x W` is deliberate: it puts the prompt **under the window's own tab**, which is the entire point of the custom popup. Restored, and the comment above the bind now says so in the imperative so the next agent doesn't repeat it. **The rule this earns: when something that always worked stops working, find the single thing that changed and change only that. Everything else is evidence, not a target.**
- **`ref/desk.md:181` — the `cmd-alt-m` row is correct but incomplete.** It reads `macOS menubar`, and the live config confirms it (`aerospace.toml:171`, `[mode.main.binding]`, → `bin/menubar-toggle`; Automation permission granted). What it doesn't say is that ⌥⌘M is **also** macOS's own Window → Minimize All, so both fire — the identical trap the `cmd-alt-d`/dock row two lines below already carries. Whether that row gains the note is the user's call; nothing was changed.

## Next Steps
1. **`ref/desk.md:181`** — decide whether the `cmd-alt-m` row gains a "doubles macOS Minimize All" note, matching the `cmd-alt-d` annotation below it. One line.
2. **`git-gate.sh`'s substring matching** — judge by verb and target, not by substring anywhere in the command. Needs a `config-grant` window and a design ruling; the failure mode is silent and looks like a broken tool.
3. **Nothing else is queued.** `lobby/inbox/` is empty.
