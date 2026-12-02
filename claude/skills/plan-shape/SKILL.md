---
name: plan-shape
description: The plan shape for any repo — header block, W › phase › list, TALK/PARKED, and how a phase closes (measurable acceptance first · gates · Playwright against the user's words · motion on a recording); a phase names a cause, not a symptom. Load before writing a plan file, or on /plan-shape. Not for docs or session logs.
---

# plan-shape — W › phase › list

One vocabulary for every plan, in every repo. Born in kol-ds-ui (plans 2026-09-29 → 10-01); later plans drifted to B-rows and stages. This is the canon.

## 1. Header block

```
# Plan — <subject>

**Raised:** <date>, <source>. Points verbatim: <inline, or the file they live in>.
**Status:** DRAFT | <what is built> — <date>. Open: <what is not>.
**Shape:** W › phase › list.
**Laws carried:** <the repo laws this plan must hold>.
**How a phase closes:** measurable acceptance line first, gates green, then Playwright against his own words; motion on a recording.
```

## 2. The shape

- **W = workstream** — a subject. `## W1 — Search`.
- **Phase** — one buildable piece of a W, numbered `W.n`: `### 1.2 — Results page (P2)`. Name the user's point it answers.
- **A phase names a CAUSE, not a symptom.** Symptoms that share a cause are one phase with several acceptance lines. (kol-fxr plan 45, 2026-10-30: three phases — edge wobble, timer death, mouse vibration — were one bug, a rim of nodes that never cooled; patched one at a time, every patch moved the jitter instead of ending it.)
- **List** — what the phase does. Bullets, ≤2 sentences each.
- Mark state on the phase heading: `— ✅ built <date>`, `— TALK`, `— PARKED: <reason>`.

## 3. TALK and PARKED

- **TALK** — the user rules before it is built. Nothing in it is decided for him.
- **PARKED** — not now, with the reason written on the heading.

## 4. How a phase closes

1. The acceptance line is written **before** the phase is built, and it is **measurable** — a number or a yes/no a script can read. "No wobble" is not one; "a node's direction flips at most once a second" is. An adjective in the acceptance line is how the check turns into whatever is easy to count.
2. The repo's gates go green.
3. Playwright opens the page and checks it against the acceptance line and the user's verbatim points. The agent closes it, standing in for his review — he does not babysit.
4. **Motion closes on a recording, not a screenshot.** Anything that moves is captured at 30fps, stitched (ffmpeg), and WATCHED — frame by frame against his own recording when he sent one. A still pixel diff passed kol-fxr's jitter as fixed (2026-10-30) while the line was visibly vibrating.

## 5. Where it logs

Each closed W or phase is recorded in the repo's phase log (kol-ds-ui: `docs/operations/09-phase-log/`). No phase log → the session log.

## Never

- B-rows, stages, steps-as-top-level — a W is a W.
- A phase without an acceptance line, or with one that cannot be measured.
- A phase per symptom when the symptoms share a cause.
- Closing motion on a still.
- Building a TALK phase before the ruling.
