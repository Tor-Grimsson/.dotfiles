# Add a `/status` skill — the repo's open and parked state in one line

**Staged:** 2026-10-15 · from a kol-website session
**Change:** one new skill file, `claude/skills/status/SKILL.md`, read-only

---

## The problem, in one case

The user asks "status?" in kol-website and has to say every time what shape the answer takes. On 2026-10-15 the answer they wanted was **"Nothing open. DMARC and the images upload to R2 are parked."** Before that ruling the agent padded status answers with recaps, "review"/"reload and check" items and next steps. They said: "can we make this a skill? I dont feel like typing it out every time when I just need bare info." The shape is held in two memories in that project (`status-answer-shape.md`, `answer-in-one-line.md`), and those reach no other repo.

## The fix

`claude/skills/status/SKILL.md`. It is user-invoked, read-only, and works in any repo with `.kol/llm-context/`:
- Reads the active goal file (`.active-goal-<session>.md`, unticked items only), `plans/*.md` whose `**State:**` is not done, the AGENT-CONTEXT "Parked" line, and `lobby/outbox/` receipts with a 📌 remainder (no others).
- Answers in ONE line: `Nothing open.` or `Open: <items>.`, then `Parked: <items>.` Nothing else. No "review" or "check" items, no recap, no next steps.
- It changes nothing and writes nothing.

## Rejected alternative

Folding it into `/ticket` (lobby only) or `/scan` (packages only). Both stay single-purpose; status is the union the user asks for, read-only.

## Definition of done
- [ ] `claude/skills/status/SKILL.md` exists and is listed in the skills roster
- [ ] Run in kol-website it prints the model line (DMARC and images→R2 parked) and nothing more

## ✅ RESOLUTION — 2026-10-15
`claude/skills/status/SKILL.md` written; roster row in `ref/skill.md` § glance (lint clean). One change from the brief: the newest AGENT-CONTEXT entry's open/parked ruling wins, and plans and 📌 receipts count only when dated after it. Otherwise kol-website's dozen historic remainders and older plan States would bury the model line. Traced against kol-website: `Nothing open. Parked: DMARC, the images upload to R2.`
