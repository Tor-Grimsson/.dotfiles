---
name: ticket
description: Report THIS repo's lobby in three lines or fewer — what is queued for it, and what it is owed back from tickets it filed. No history, no closed rows, no stale-status archaeology, no other repo's queue. Use on /ticket, or when the user asks what is queued or owed here.
---

# ticket — this repo's queue, in three lines

The whole point is what it does **not** say. `bin/lobby` and `/lobby-hygiene` exist for the full picture; this is the glance.

## Report

```
Queued:  2 — ShellRailNoDrawerOnMobile · TagModeOverlayIgnoresQuery
Owed:    1 — CardSetInViewAttention: bump kol-component ≥0.149.0
```

Nothing on a line → drop the line. Nothing on either → **`Lobby clear.`** Stop.

## Steps

1. `lobby --counts` and read the row for **this** repo. No lobby here → `No lobby here.` and stop.
2. **Queued** = live entries in `inbox/`. Name them; do not describe them. Skip 🗄️ collections — they never close and are not queue work.
3. **Owed** = a receipt in `outbox/` whose `Remainder here:` is not `none`. Name it and quote the remainder in a handful of words.
4. Three lines is the cap. More than three queued or owed → give the count and the two newest names, then `…and N more`.

## Never

- Another repo's queue. Theirs is watched by their own session.
- Closed, archived, parked or retired rows. A 🟢 with no remainder is history.
- A status you are not certain of. The ledger is the truth, never a raw `ls` — but this skill reports **only** what is live, so if the ledger and the folder disagree, say that in one line rather than picking a side.
- Any suggestion about what to do next. He asked what is there, not what to do about it.
