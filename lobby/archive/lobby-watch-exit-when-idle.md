# Make `lobby --watch` exit when no receipt is pending

**Staged:** 2026-08-30 · from a kol-chess session
**Change:** one file — a pending-check before the loop in `bin/lobby`, ~4 lines.

---

## The problem, in one case

`bin/lobby` line 19-20 promises:

> `lobby --watch`  watch THIS repo's outbox and print one line when a
> receipt comes back answered. **Exits when nothing is pending.**

and the comment above `watch_lobby` (line 210-212) repeats it as the design:

> Exits when nothing is pending, so arming it in a repo with no open filings
> costs one process and no notification.

`watch_lobby` (lines 230-261) never checks. It resolves the repo, stamps the
outbox, and enters `while :; do sleep …` unconditionally. `receipt_pending()`
is defined and used *inside* the change branch to filter which files to
announce — it is never consulted to decide whether to watch at all.

Measured in kol-chess 2026-08-30, both receipts 🟢 `closed` with
`Remainder here: none` — nothing pending by the function's own test:

```
$ ~/.dotfiles/bin/lobby --watch & sleep 4; kill -0 $!
WATCH ALIVE (armed, waiting)     # expected: exited immediately
```

**The cost:** `/ag-init` step 7b arms this as a persistent Monitor in every
repo that has a `lobby/outbox/`, on the documented promise that a quiet repo
costs nothing. Instead every such session holds a process spinning a 60s
`stat` loop for the whole session, in eight registered repos and counting.
The step's own instruction — "it exits immediately and silently when nothing
this repo filed is still awaiting an answer" — is describing behaviour that
does not exist.

## The fix

In `watch_lobby`, after `mine` is resolved (line 238) and before
`prev=$(watch_stamps "$mine")`, count pending receipts and return if zero:

```bash
  local pending=0
  while read -r f; do
    [ -n "$f" ] || continue
    receipt_pending "$f" && pending=$((pending + 1))
  done < <(outbox_files "$mine")
  [ "$pending" -gt 0 ] || return 0
```

`receipt_pending()` (line 215-219) and `outbox_files()` already exist and are
exactly the predicate the docblock describes; this only calls them where the
comment says they are called.

## Rejected alternative

**Re-check pending on every wake and exit when it drains to zero.** Rejected:
a receipt answered mid-session is precisely the event the watch exists to
announce, and the announcement flips it out of pending — so the watch would
print its one line and then kill itself, losing any later return in the same
session. The gate belongs at arm time only.

**Softening the help text instead.** Rejected: the always-on loop is a real
per-session cost in eight repos, and `/ag-init` step 7b's "arm it
unconditionally" instruction is only safe *because* of the promised exit.
The doc is right; the code is what drifted.

## Definition of done

- [ ] `lobby --watch` in a repo whose receipts are all 🟢/🔴 exits 0 immediately, silent
- [ ] `lobby --watch` in a repo with a 🔵/🟡/🟠 receipt (or one with no `Last known`) still arms and blocks
- [ ] An unregistered repo keeps today's behaviour — the stderr line, `return 0`
- [ ] `lobby --lint` still passes

---

## ⚫ RETIRED — 2026-08-30 — the guard does not come back

**The user's ruling, given three times in one session and finally in caps:**
keep the monitor open. `/ag-init` arms `--watch`; it stays armed for the
session. That decides this ticket against its own DoD, so it retires rather
than closes — items 1 and 2 will never be met.

**What the ticket got right:** `bin/lobby` promised one behaviour in two places
and did another. That was a real defect and it is fixed — in the *opposite*
direction. The help text (line 19-21) and the `watch_lobby` docblock (line 209)
now say **"Stays armed for the session"**, and the docblock names this entry so
the next reader sees the trade was made deliberately, not drifted into.

**Why the rejected alternative won.** The entry rejects "softening the help
text" because "the always-on loop is a real per-session cost in eight repos."
Measured, that cost is one shell asleep on a 60s timer waking to `stat` two
files. The cost on the other side is the whole point of the tool: file a ticket
at 10:00, the destination answers at 14:00, and the arm-time guard means the
session holding the question has no watcher left to hear it. The entry's own
"Rejected alternative" section names that failure exactly — and then reinstates
it by putting the gate at arm time, which is the one moment a quiet outbox is
guaranteed and tells you nothing about the next four hours.

**Same class as the two defects either side of it.** `lobby-watch-exit-when-idle`
(this), `lobby-watch-exit-when-empty` (fixed earlier the same day) and
`LobbyWatchSkipsEveryReturn` are one bug wearing three hats: **a watch that
optimises for the quiet case is dead in the loud one.** The predicate decides
what is worth printing. It never decides whether to watch.

**Not retired with it — the open question from `LobbyWatchSkipsEveryReturn`:**
`**Last known:**` and the `## RETURNED` section describe one state and only one
is maintained. That is still live and still a design call.

### Verified
- `bash -n bin/lobby` clean; `lobby --lint` clean (six sections, every ledger).
- Watch run at `LOBBY_WATCH_INTERVAL=2`: alive past the old guard, emitted
  exactly one line when an answered receipt was touched, still alive after.
