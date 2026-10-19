# Canonise the plan shape — W › phase › list, and how a W closes — so any repo's plan can call on it

**Staged:** 2026-10-15 · from a kol-ds-ui session
**Change:** one new skill (or one doc + a ref-card row) holding ~10 lines of vocabulary; nothing else moves.

---

## The problem, in one case

The user asked a kol-ds-ui agent *"did we define Ws and phases when making plans?"* The answer was
"yes, but only inside plan files": the vocabulary exists nowhere an agent can call on it.

- `kol-ds-ui/.kol/llm-context/plan-2026-09-29-phase-log-and-showcase-review.md:5`: **"W = workstream.** Each one logs into W1 when it closes."
- `kol-ds-ui/.kol/llm-context/plan-2026-10-01-showcase-review-round-2.md:7`: **"Shape:** W › phase › list. A W is a subject; a phase is one buildable piece of it; the list is what the phase does." Line 10: *"How a phase closes: acceptance line first, gates green, then Playwright against his own words."*
- `kol-ds-ui/.kol/llm-context/plan-2026-09-30-showcase-review.md:6`: how a W closes. The acceptance check is written before the W is built, the gates go green, and then the agent reviews the page in Playwright against the user's verbatim points, standing in for the user. The user does not babysit.

Nothing in `~/.claude/skills/`, `docs/_framework/` or `.kol/docs-framework/` defines any of it. The
cost: plans written after 10-01 drifted off the shape. `plan-2026-10-03-mixer-and-mixer-hub.md`
uses B-rows, and `plan-2026-10-05-fxr-on-a-phone.md` uses numbered "stages". That gives three
vocabularies for one idea, all in one repo. Every other repo starts from zero.

## The fix

Write the shape once in dotfiles, where every repo can load it. Proposed home: a `tmpl-plan`
skill, since the `tmpl-` family is where standardised outputs live. **The name is the user's to
rule.** It carries:

1. **Header block:** Raised (date + source, with the user's points verbatim or linked), Status, Shape, Laws carried, How a phase closes.
2. **W = workstream**, a subject. **Phase**, one buildable piece of a W, numbered `W.n` (e.g. 3.2). **List**, what the phase does, ≤2 sentences per item.
3. **TALK / PARKED** markers: TALK is the user's to rule before it is built; PARKED has a reason recorded.
4. **Close rule:** acceptance line written first, gates green, then a Playwright check against the user's verbatim points. The agent closes it, standing in for the user's review.
5. **Where it logs:** each closed W/phase is recorded in the repo's phase log (kol-ds-ui: `docs/operations/09-phase-log/`).

Add a `ref/` row so it can be found by name.

## Rejected alternative

Leaving it in kol-ds-ui's `.kol/` or its docs vault. That is exactly where it lives now, and no
other repo reads it. Even this repo's own later plans drifted. A memory entry was also rejected:
memory is per-project, and the ask is "call upon it" across repos.

## Definition of done

- [ ] The shape (items 1–5 above) lives in one dotfiles file, under a name the user has ruled.
- [ ] It is findable via `ref` (lint clean).
- [ ] A fresh plan written in any repo by loading it carries the header block plus W › phase › list.

## ✅ RESOLUTION — 2026-10-15
`claude/skills/plan-shape/SKILL.md` holds items 1–5 (header block · W › phase › list · TALK/PARKED · close rule · where it logs). Named `plan-shape`, not `tmpl-plan`: the `tmpl-` family is being retired (plan 04). Findable via `ref skill glance` (lint clean).
