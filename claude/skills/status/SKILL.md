---
name: status
description: Report THIS repo's open and parked state in one line — `Nothing open.` or `Open: …`, then `Parked: …`. Read-only. No recap, no next steps, no "review"/"check" items. Use on /status, or when the user asks "status?".
---

# status — open and parked, one line

The glance over everything else: `/ticket` is the lobby, `/scan` is packages, this is the repo.

## Report

```
Nothing open. Parked: DMARC, the images upload to R2.
```

```
Open: phone section header wrap, mixer hub step 3. Parked: tags.
```

Nothing parked → drop the `Parked:` half. No `.kol/llm-context/` → **`No agent context here.`** Stop.

## Steps

1. **AGENT-CONTEXT first — the newest entry's ruling wins.** Read `.kol/llm-context/AGENT-CONTEXT.md`. If its newest "Last updated" entry states what is open or parked (`Parked (user, <date>): …`, `Nothing else open`), that **is** the answer for anything it covers. Plan files written earlier do not override it.
2. **Goal:** unticked `- [ ]` items in the newest `.active-goal*.md`. Ticked items are history.
3. **Plans:** `plans/*.md` (or `plan-*.md` beside AGENT-CONTEXT) whose `**State:**` names open work **dated after** the step-1 entry. A plan whose State says DONE, EXECUTED, or PARKED goes to its half; one older than the ruling is already covered by it.
4. **Owed:** `lobby/outbox/` receipts whose `Remainder here:` is not `none` **and** whose `## ✅ RETURNED` date is after the step-1 entry — name each in a few words. Older remainders are covered by the ruling. No other lobby rows.
5. One line. Name items in a few words each; never describe them.

## Never

- Recap, next steps, "review" or "reload and check" items, counts, headers.
- A status you inferred. If a plan and the AGENT-CONTEXT ruling disagree, the ruling wins; if there is no ruling, report what the files say.
- Write, move, or tick anything.
