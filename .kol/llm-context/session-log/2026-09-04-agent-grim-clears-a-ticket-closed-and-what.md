# Session: the three clears, a ticket closed both ends, and `/what`

**Date:** 2026-09-04
**Agent:** Claude (Opus 5, iMac)
**Summary:** Continuation of the 2026-09-03 arc — `agent grim` learned the state it was built for and how to let go of it, the first client-lobby ticket closed with a full round trip, and the output-contract family gained `/what` plus two renames.

## Changes Made

### Files Modified
- `bin/agent-grim` — **three states, not a filter.** `Claude is waiting for your input` now sets `waiting` (accent) instead of being dropped; `Claude needs your permission` sets `attention` (alert); everything else `idle`. Sorted blocked → asked → quiet. New **`dismiss <pane>`** — the manual clear behind the widget tick box.
- `claude/settings.json` + `claude/hooks/agent-grim.sh` — **`UserPromptSubmit` → clear** registered (14 registrations). Three clears, one per way of answering: `PostToolUse` approved-and-ran · `Stop` denied · `UserPromptSubmit` answered a question.
- `ubersicht/kol-desk.widget/index.jsx` — the panel matches its three siblings exactly (`agent` muted / `grim` in the accent head over the hairline, keybind hint where bookmarks puts its own); three row colours; a `□` on any flagged row that clears it and repaints.
- `bin/agent-pick` — `●` blocked · `◐` asked you · `○` quiet, header and help to match.
- `bin/kol-link` — **workspace-aware.** `is_workspace` · `ws_members` · `ws_declarers`: at a workspace root the refusal now names the apps that import the package, and `--status` walks the members instead of printing nothing.
- `lobby/` + `kol-client-olina/lobby/` — `kol-link-stops-at-the-wrong-package-json` closed 🟢: resolution appended, entry in `done/`, our queue back to empty with Closed + History rows, receipt written into olina's outbox, its existing row rewritten 🔵 → 🟢, its session messaged.
- `ref/jargon.md` — **new card**, registered + `bin/ref-jargon`: `agent — roles` · `agent — what clears a role` · `lobby — states` · `lobby — directions`. `jargon roles` added to `ref/quick.list`.
- `claude/skills/what/` — **new.** `claude/skills/{claude-bullet→bullet, claude-clear→simply}` renamed; `ref-skill`, `/output` and both `tmpl-` siblings follow.
- Docs: `docs/scripts/23-agent-grim.md` rewritten for the two waiting states; AGENT-CONTEXT skill count 78 → 79.

### Features Added/Removed
- **Added:** the asked-you state · the tick box · `UserPromptSubmit` as a clear · `kol-link` workspace detection · `ref-jargon` · `/what`.
- **Removed:** the filter that threw away `Claude is waiting for your input`.

## Current State

### Working
- Three states verified end to end through the real hook shim, including the clear that was missing. His two stuck rows (21m, 44m) cleared by the tick box.
- `kol-link` verified by running both commands in kol-client-olina, not read off the diff.
- `ref --lint` 27 clean, pointers resolve; `lobby --lint` clean at 11 ledgers.

### Known Issues
- **The tool did not do the one thing it was asked for, because I filtered out its signal.** He asked for "when the agent stops because it is unsure"; that raises `Claude is waiting for your input`, which I dropped as noise on the strength of one observation that it also fires on an idle session. **A signal that is inconvenient to disambiguate is still a signal** — the answer was a second state, not a filter. A kol-ds-ui agent asked a question and nothing reached the desk.
- **And then the flag would not let go.** `UserPromptSubmit` is the only event that says *the user answered*, and I had argued it out earlier — correctly for permission prompts, wrongly for the other half. Three rows sat flagged 21–44 minutes.
- **A status display must never be the only thing that cannot change its own status.** Every clear rides an event; an event that does not fire strands the row. The tick box exists because that will happen again.
- **Two patch scripts died on an assertion after doing real work in memory**, so a replacement I reported as applied had not been written. Both times the next test caught it. **A patch that asserts must write nothing until every assertion has passed** — or verify the file, not the script's exit.
- **Repeated harness failures again**: `head -1` read a different session's row, and a `column`/IFS mistake mangled output I nearly read as a bug. Third session running where my own test rig, not the code, produced the false signal.

## Next Steps
1. The `ref-quick` readability plan, still unrun: block-level pointers, prose/`doc:`/rules dropped, `ref/popup.md` retired as a duplicate of `ref-tmux popover` + `ref-desk widgets`.
2. `init.defaultBranch = main` in `git/.gitconfig` — offered, not applied.
3. First real `kol-link` case, still unrun (carried from 2026-09-02).
