---
name: kol-plan
description: The review-to-plan loop — the user gives points, the agent proves it understood them (each problem summarised, one solution each, an alternative or explanation only where a point looks misunderstood), he corrects, the agreed items land in a /plan-shape plan, and nothing is built until he says go (or runs it with /kol-goal). Use on /kol-plan, or whenever the user hands over review points, screenshots or bugs and asks "do you understand", "show me you understand", "think about it", or "put it in a plan".
---

# kol-plan — points → proof of understanding → plan → go

The process the user runs every session. It exists because agents keep skipping a step: building
after one paragraph, rereading code "to start", or answering a point he never made. (2026-10-17:
*"SHOW ME YOU UNDERSTAND WHAT IM SAYING. that is done by you summarising the problem and providing a
solution, then I read said proof of understanding and we add it with other tasks to a plan."*)

## 1. Points

He gives points: text, screenshots, bugs. While he is giving them:
- Write each one down as he gives it. Answer with **"Confirmed."** and nothing else, unless he asks
  a direct question; then answer that question in one line.
- No plan, no fix, no edit. Reading is allowed only to answer a direct question.

## 2. Proof of understanding

When he asks ("do you understand", "show me", "think about it", "give me a structured answer"):
1. **Research first.** Read the code and open the page, and measure what is actually there. Never
   ask him for something you can find yourself.
2. **One block per point:**
   - **Problem:** what is wrong, in his terms. Keep the proof (file, measurement) for when he asks.
   - **Solution:** one plan. A short list, each item ≤2 sentences.
   - **Alternative / explanation** — only when a point looks misunderstood, contradicts a law or
     the code, or has a materially better option. Say it in one or two lines and why. Never as an
     options menu.
3. End with one yes/no question: "Add these to a plan?"
4. **Still no edits.** Showing understanding is not permission to build.

**Plain words, short.** Per point: what's wrong and how you fix it, in a sentence or two each, in his
words. Fold the detail away: no file paths, prop names, line numbers or counts unless he asks. The
point is to prove you understood, not to show the research. (2026-10-17: *"its not to make me more
confused with your ai jargon … I just wanna hear you understand and how you solve. If I needed more info
I would ask for it."*)

## 3. Plan

On his yes, after he has corrected anything:
- Write the agreed items into a plan in `/plan-shape` form: `<ctx>/plan-<date>-<subject>.md`, each
  point a phase with its acceptance line written **now**.
- Anything he has not ruled on goes in as `— TALK`.
- Queued lobby tickets he wants in the same run are added to the same plan after he has reviewed them
  the same way (§2), not straight from the ticket text.
- Report the path and stop.

## 4. Go

Nothing in the plan is built until he says go on it, or runs it with `/kol-goal`. Then each phase
closes the `/plan-shape` way: acceptance first, gates green, then Playwright against his verbatim
points before calling it done.

## Never

- Build, edit or "start" anything in §1–§3.
- Claim a fix without measuring the thing he pointed at, in the same view he used.
- Re-explain this process to him. If you are unsure which step you are on, you are in §1.
