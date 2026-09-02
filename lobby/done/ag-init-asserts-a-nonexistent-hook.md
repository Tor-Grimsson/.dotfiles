# Make `/ag-init` step 8 true — build the `agent-reinforce` hook or cut the claim

**Staged:** 2026-08-15 · from a kol-mirror session
**Change:** two lines to delete — or one script + one `settings.json` row + two skill edits to build

---

## The problem, in one case

`claude/skills/ag-init/SKILL.md` step 8 tells every booting agent:

> **Reinforcement is automatic** — the global `agent-reinforce` UserPromptSubmit hook (dotfiles `claude/hooks/agent-reinforce.sh`) injects report-shape + standing-rules + no-git reinforcement on a cadence (full on turn 1, compact every ~5 turns). Nothing to load here; it re-grounds mid-session, which the old skill bundle couldn't.

None of it exists.

```
$ ls ~/.dotfiles/claude/hooks/
git-gate.sh   goal-loop.sh   statusline.sh
```

```
$ python3 -c "import json;print(json.load(open('~/.dotfiles/claude/settings.json'))['hooks'])"
PreToolUse: [ Bash → git-gate.sh ]
Stop:       [ goal-loop.sh ]
```

There is no `agent-reinforce.sh` and **no `UserPromptSubmit` key at all**. The cost is not the dead path — it is the sentence *"Nothing to load here"*. Every session boots believing report-shape and the no-git law are being re-injected on a cadence, so nothing else is put in place to do it, and the drift the step claims to prevent runs unopposed for the whole session. `agent-init/SKILL.md` carries the identical paragraph, so it is wrong in two files.

Found while diagnosing an unrelated `cl` failure in kol-mirror — the hook table was dumped to rule hooks out as the cause, and the absence fell out of it.

**Third sighting.** Logged as an open item on 2026-08-09 (`session-log/2026-08-09-settings-conflict-resolved-humpty-uninstalled.md`) and again on 2026-08-15 (`…-subagents-pinned-to-sonnet-ag-init-muzzled.md:32`), both times deferred as out of scope. A note in a session log is not a queue — hence this row.

## The fix

Pick one, then apply it to **both** skill files (`ag-init/` and `agent-init/` are hand-mirrored duplicates; nothing enforces the sync):

**Build it** — write `claude/hooks/agent-reinforce.sh`, register it under `"UserPromptSubmit"` in `claude/settings.json` beside the existing `PreToolUse`/`Stop` entries, and leave step 8 as written.

**Or cut it** — delete step 8 from both files and renumber. Step 8 is the only step that loads nothing and checks nothing; removing it costs the skill no behaviour.

## Rejected alternative

Softening the wording to "a reinforcement hook *may* be configured". A skill that runs at the top of every session must not hedge — a hedge is still read as *someone handles this*, which is the exact failure. Either the mechanism is there or the sentence is not.

## Definition of done

- [ ] `ag-init/SKILL.md` step 8 is either backed by a real hook or gone
- [ ] `agent-init/SKILL.md` matches it exactly (diff is the `name:` pair only)
- [ ] If built: `agent-reinforce.sh` exists, is registered under `UserPromptSubmit`, and fired once in a live session
- [ ] If cut: remaining steps renumbered, step 9's "say one line" and step 10's STOP still land

---

## ✅ RESOLUTION — 2026-08-15

**Cut, not built** — and the entry's premise was half wrong, which is the useful part.

### The claim was true once
`agent-reinforce.sh` is not imaginary. It shipped 2026-07-08 and ran for four weeks. It was
**retired deliberately on 2026-08-03** — moved to
`_tmp/2026-08-03-agent-behaviour-to-humpty/claude-hooks/` along with `doc-sync-reminder.sh`,
`footer-gate.sh` and `rm-gate.sh` when agent behaviour was handed to **humpty**. Then humpty was
**uninstalled on 2026-08-09** and nothing took its place. The sentence didn't describe a mechanism
that never existed; it described one that was moved out from under it and never followed.

### What changed
| File | Change |
|---|---|
| `claude/skills/ag-init/SKILL.md` | Step 8 deleted; 9→8, 10→9 |
| `claude/skills/agent-init/SKILL.md` | Regenerated from ag-init — diff is the `name:` pair only |
| `claude/skills/log-work/SKILL.md` | Same claim at step 5 — cut, renumbered |
| `claude/skills/log-work-handoff/SKILL.md` | Same claim at step 3 — cut, renumbered |
| `claude/skills/log-work-milestone/SKILL.md` | Same claim at step 5 — cut, renumbered |
| `claude/packages/scaffold/03-scaffold-llm-context/LLM_RULES.md` | Same claim at step 5 — cut. **This one propagates**: it is the template symlinked into every scaffolded repo |
| `docs/operations/systems/claude-harness/04-hooks-and-tools.md` | Live vs retired split, with the registered pair named |
| `docs/operations/systems/claude-harness/01-agent-context-protocol.md` | Two lines + the skill row |
| `docs/operations/systems/claude-harness/07-output-formats.md` | Marked retired; states plainly that nothing re-grounds mid-session now |
| `docs/operations/systems/claude-memory/02-repo-contract.md` | Hook row struck through |
| `docs/operations/systems/agent-system/08-behavior.md` | Status note — 2 of 4 counters in the failure model are not running |

### Why cut and not build
The scripts are intact in `_tmp/`, so rebuilding is a copy plus one `settings.json` key. It was not
done: the hooks were moved out **on purpose**, `settings.json` is the one file both machines share,
and re-installing something the user deliberately retired is his call, not a side effect of closing
a ticket. **The restore path is one move if he wants it back** — that is recorded here rather than
decided here.

### Scope beyond the entry
The entry named two files. The same sentence was live in **six** (four skills + the scaffold
template), and five docs described the retired hooks as running. Fixed at the root instead of at
the two call sites the ticket happened to notice.

### Definition of done
- [x] `ag-init/SKILL.md` step 8 gone
- [x] `agent-init/SKILL.md` matches exactly (diff = the `name:` pair)
- [x] Cut path taken — steps renumbered; step 8 "say one line" and step 9 STOP still land
- [x] Every other carrier of the same claim cut or corrected
