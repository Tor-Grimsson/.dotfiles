# `/ag-init` must report a newer handoff, and stop flagging unanswered outbox receipts

**Staged:** 2026-09-29 · from a kol-ds-ui session
**Change:** `ag-init/SKILL.md` step 7 (and step 6), one file, three sentences. Mirror in `agent-init/SKILL.md` only if the user says so.

---

## The problem, in one case
On 2026-09-29 the boot read `session-bridge/handoff-2026-09-29-2118-phase-log.md` (newer than the newest session log, carrying the next intended action: build the phase log) and said nothing about it, because step 7 says "Report nothing you read". The user had to ask. The one thing the boot *did* report was three outbox receipts sitting at 🔵 `filed` (SettingsMastheadCluster, ShellSettingsPairRetired, TiltFamilyForks) — each `Remainder here: none`, waiting on other repos. The user's verbatim: *"the same fucking stupid report of tickets that haven't returned, like I give a shit … nothing will change until those repos reply."* The reply also volunteered the inbox count and a "the push is yours" line, both unwanted.

## The fix
1. Step 7: when step 5 read a handoff (newer than the newest log), say so — one line naming it and its **next intended action**. This is the only read-thing that is reported.
2. Steps 6 / 7: drop the "still at 🔵 🟡 🟠" flag. Flag only a receipt with `Remainder here` ≠ `none` (📌). An unanswered filing with nothing owed here is silent.
3. Add: never tell the user what to do about publish/push state or their own protocol (`/upig`) — the agent cannot know it.

## Rejected alternative
Keep "report nothing" and rely on the user asking — that is what failed. A handoff exists precisely because the log doesn't carry in-flight state; hiding it defeats step 5.

## Definition of done
- [ ] `ag-init/SKILL.md` step 7 reports a newer handoff in one line
- [ ] the 🔵 🟡 🟠 outbox flag is gone from steps 6 and 7; 📌 remainders still flag
- [ ] a boot in kol-ds-ui reports the handoff and none of the three unanswered receipts
