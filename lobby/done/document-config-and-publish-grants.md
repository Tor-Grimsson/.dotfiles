# Document the config + publish grant windows — and the six hooks that are actually live

**Staged:** 2026-08-15 · from a kol-ds-ui session
**Change:** one new reference doc + a `ref/system.md` section + two false banners corrected. No code.

---

## The problem, in one case

`config-grant` and `claude/hooks/config-gate.sh` shipped 2026-08-15. A
`publish-grant` window was added to them the same day (this session). **Neither
is documented anywhere in this repo.**

Grep is the proof — `config-grant|config-gate|publish-grant` across
`docs/ ref/ note/ files/` returns **zero** hits describing them. What the grep
*does* return is worse than nothing:

| file | what it says | what is true |
|---|---|---|
| `ref/system.md:111` § `grant` | the grant card — documents `agent-grant` only, "gate git window agent" | there are now **three** windows (`agent-grant`, `config-grant`, and the ticket-opened publish flag) and the card names one |
| `docs/operations/systems/agent-system/11-grant.md:17` | `status: superseded` — *"Every hook this doc describes left `claude/hooks/`; `settings.json` no longer carries a `hooks` key at all"* | **false on both counts.** `claude/settings.json` carries six registered hooks, and `git-gate.sh` is one of them |

The second row is the one that costs. humpty was uninstalled 2026-08-09 and the
gates came back to dotfiles; the banner declaring them gone was never revisited.
So the only doc an agent can find on grant windows tells it the machinery is
elsewhere, when it is in `claude/hooks/` on disk.

**Actually registered in `claude/settings.json` right now** — none of which has
a current doc:

```
PreToolUse   Bash         git-gate.sh
PreToolUse   Bash         config-gate.sh
PreToolUse   Write|Edit   config-gate.sh
Stop         *            goal-loop.sh
PostToolUse  Write|Edit   lobby-peer.sh
SessionStart *            lobby-inbox.sh
```

### The cost, measured

This session opened by re-deriving `config-gate.sh`'s entire semantics by
reading its source, because there was nothing else to read. The agent then
proposed the wrong fix — have `lobby-inbox.sh` call `config-grant` — and only
caught it by reading `config-grant`'s own docstring, which argues *in the source
file* for keeping windows separate. **The design rationale exists; it lives in
shell comments where no `grep docs/` will find it.**

## What is undocumented, concretely

1. **`bin/config-grant`** — same CLI shape as `agent-grant` (`[min]` · `off` ·
   `status` · `toggle`), flag at `~/.claude/.config-grant`. Deliberately a
   *separate* window from `agent-grant`: opening git read-access must never also
   hand over the permission file.
2. **`claude/hooks/config-gate.sh`** — one window, two powers, and they behave
   differently on purpose:
   - `Write|Edit` on a config path → open **allow** · shut **deny**
   - `Bash pnpm publish` → open **allow** · shut **NO OPINION**, not deny
   The asymmetry is the design: the window only ever *adds* power to publish. A
   gate that made publishing harder than before would be a regression.
   Its `CONFIG` list includes the hooks and the grant scripts themselves — a gate
   an agent can edit is not a gate. (Proven twice this session: it denied the
   agent's edit *to itself*, twice, until the user opened a window by hand.)
3. **`~/.claude/.publish-grant`** — added 2026-08-15. `lobby-inbox.sh` stamps it
   (`now + 2h`) when it finds tickets in an inbox, and `config-gate.sh`'s Bash
   half allows publish on **either** flag. Publish only — it deliberately does
   **not** open the config half, or any file dropped in any registered `inbox/`
   would grant write access to the agent's own permissions.
   Rationale: a hand-turned 15-minute clock never lines up with a pipeline that
   fires when a ticket arrives, so the arrival opens the window.
4. **The snapshot trap.** Hook config is read at session start. A hook registered
   mid-session does not fire until a restart — this cost a full session's
   misdiagnosis, recorded as *"the window is too tight"* when the hook simply was
   not loaded. Worth one line wherever hooks are documented.
5. **`lobby-inbox.sh` now has a side effect**, which its name does not suggest.
   Anything reading it as read-only is wrong.

## The fix

- **New doc** — the grant/gate system as it stands, covering all three windows
  and the six live hooks. `docs/operations/systems/claude-harness/` is the
  natural home (`04-hooks-and-tools.md` is already there and mentions none of
  them); `agent-system/` is the alternative but reads as humpty's territory.
  The three-window table and the two asymmetries (publish is no-opinion-when-shut;
  publish-grant does not open config) are the load-bearing content.
- **`ref/system.md`** — the `grant` section covers one window of three. Either
  widen it or add sibling cards. Terminal-glow table dialect, per `ref-admin`.
- **`docs/operations/systems/agent-system/11-grant.md:17`** — correct the banner.
  The hooks did leave for humpty on 2026-08-03; they came **back** when humpty
  was uninstalled 2026-08-09. As written it sends readers to a plugin that is not
  installed.
- **`docs/operations/systems/agent-system/INDEX.md:29`** — the `11-grant` row
  repeats the same claim.

## Rejected alternative

**Documenting this inside `11-grant.md`.** That file is a design record of the
git window under humpty and is marked superseded; folding a live, differently-shaped
system into a superseded doc buries the current thing under the retired one. Fix
its banner, write the new system somewhere findable.

**Leaving it to the source comments.** They are good — genuinely better than most
of this repo's prose — but `config-gate.sh`'s rationale is only reachable by
already knowing the file exists. That is exactly the loop that cost this session.

## Definition of done

- [x] `grep -rl 'config-grant' docs/ ref/` returns a doc that describes it
- [x] All three windows named in one place, with which flag opens which power
- [x] The publish half's **no-opinion-when-shut** asymmetry written down, not just in the shell comment
- [x] `.publish-grant` documented as publish-only, with why it must not open the config half
- [x] The six live hooks listed, matching `claude/settings.json`
- [x] The hook-config-snapshot trap recorded (registered mid-session ≠ armed)
- [x] `11-grant.md` + `agent-system/INDEX.md` no longer claim the hooks left `claude/hooks/`
- [x] `lobby-inbox.sh`'s side effect noted wherever it is described

---

## ✅ RESOLUTION — 2026-08-24

🟢 `closed`. Every DoD box met and checked by running the greps the entry specified.

**New doc:** `docs/operations/systems/claude-harness/08-grants-and-gates.md` — the
three windows in one table, the two asymmetries, the `CONFIG` path list, the live
hook table, a traps table, and the *why a window at all* rationale that previously
existed only in shell comments. Homed in `claude-harness/` as the entry proposed;
`agent-system/` was rejected for the reason the entry gave.

**Corrected — four banners, not the two the entry named.** The blast radius was
double, found by running the DoD grep rather than the entry's file list:

| file | was | now |
|---|---|---|
| `agent-system/11-grant.md:17` | *"every hook left `claude/hooks/`; `settings.json` no longer carries a `hooks` key"* | superseded because **one window became three**, not because of humpty |
| `agent-system/INDEX.md` | `11-grant` row: *"`agent-grant` → `humpty-grant`; gate, badge and cadence all moved"* | same correction + module-table row repointed |
| `agent-system/08-behavior.md:18` | the identical humpty banner | the *behavioural* hooks really are still in `_tmp/`; the `hooks` key is back with a different set |
| `operations/systems/INDEX.md:60` | *"`claude/settings.json` no longer carries a `hooks` key"* | corrected, points at the new doc |

**Also corrected in passing** (`claude-harness/`): the INDEX banner claiming all seven
hooks ship with humpty; `skills/` 36→74; `agents/` 4→5; `hooks/` *"statusline.sh (the
only hook)"*; `04-hooks-and-tools.md`'s live list (named three, there are six) and its
`permissions.deny` row, which claimed `Bash(git)` deny rules that are now an **empty
array** — the static block was replaced by `git-gate.sh` so it could be lifted at runtime.

**`ref/system.md`:** widened rather than replaced — the existing `## grant` card gained
a *1 of 3* row and a `doc:` fold, and two sibling cards were added
(`## config-grant …`, `## publish-grant …`). The filter matches header substrings, so
`ref-system grant` now returns all three. Lint clean at 25.

### Two corrections to the entry itself

1. **Six hooks was already stale — there are seven registrations.**
   `PostToolUse(Bash)` → `lobby-return.sh` landed after the filing and the entry's
   block does not list it. The doc records **six scripts, seven registrations**
   (`config-gate.sh` is registered twice, on `Bash` and on `Write|Edit`).

2. **The gates still judge by substring, and it bit this session.** Writing the new doc
   through `cat > … <<EOF` was **denied by `git-gate.sh`** — the heredoc *prose* contains
   the word "git", and the hook arms on `\b(git|wget|curl)\b` anywhere in the command
   string. No command, no target, no write to a repo. This is precisely the defect
   `archive/humpty-gates-misfire-on-docs-and-command-text.md` was retired as moot, now
   reproduced in this repo's own hook. Worked around with the `Write` tool and recorded
   in the new doc's traps table. **Not fixed** — `claude/hooks/git-gate.sh` is itself a
   `CONFIG` path, so touching it needs a `config-grant` window, and rewriting a gate's
   matching rule is a design call, not bookkeeping. Surfaced, not actioned.
