---
name: kol-goal-artifact
description: Build design frames (templates, sheets, boards) for a canvas or artifact from references, with a brief the user approves first and a rendered side-by-side check per frame before anything is published. Loads /frame-specs, figma:figma-design-to-code and artifact-design, then runs the frames as a /kol-goal checklist that cannot close until every frame has matched its reference. Use on /kol-goal-artifact, or when the user hands over Figma links or screenshots to turn into frames.
---

# kol-goal-artifact — reference → frame, with a gate

Born 2026-10-28 (kol-atlas, the Atlas type boards): frames were built and published unseen, sizes copied from a Figma frame the user had said was wrong, copy swapped for invented text, specs that didn't match the values. The user did every check. This skill moves the check to the agent and makes it impossible to skip.

## 0. Load

Invoke, in this order, before reading any reference:
1. `/frame-specs` — the only legal sizes.
2. `figma:figma-design-to-code` — required before any `get_design_context`.
3. `artifact-design` — the page contract, when the target is an artifact.

## 1. Brief — nothing is built before the user approves it

One table, one row per frame:

| Frame | Reference | Shows / for | Size (frame-specs) | Copy source | Reference flaws to fix |
|---|---|---|---|---|---|
| name on the canvas | Figma link + node, or image path | one line | `1200 · Hug` or a fixed format | "reference, verbatim" unless the user said otherwise | what the user called wrong, and the fix — or "none" |

- **Size** snaps the reference to a frame-specs row and says the snap ("Figma 1380 → 1400").
- **Copy** is the reference's own text, word for word, filler included. Client copy only when the user asks.
- **Flaws**: a reference is intent, not gospel. Anything the user called "not correct" is listed here with its fix, so it isn't copied.

Post the table, ask "Sound good?", and stop. Build only on a yes.

## 2. Goal

On approval, start `/kol-goal` with one `- [ ]` per brief row: `- [ ] <frame> — matched, published`.

## 3. Per frame — build, render, compare, fix

1. **Read** the reference: `get_design_context` (with screenshot) for Figma; measure and write the numbers down for an image.
2. **Build** the reference's auto-layout tree as flex/grid. No absolute positioning unless the design truly overlaps. Every number cites the reference (× snap factor), a formula, or the 4px grid.
3. **Render** the frame at its exact size (Playwright on the local file, or the published board) and save a screenshot to the scratchpad.
4. **Compare** it beside the reference image. Write the difference list: size · layout · font family · weight · size · line height · opacity · colour · copy · missing/extra elements.
5. **Fix** and re-render until the list is empty. Specs printed on a frame must match the values they describe (px, line height as % of size).
6. **Publish** only now — re-read the live canvas index first, add beside existing work, never replace. Tick the box in the same step.

## 4. Rules

- Never report or publish a frame you haven't seen rendered.
- One font family per frame unless the frame is about the pairing; a frame that names a face uses that face throughout.
- A frame's title matches its size.
- Agents, if used, get one brief row each and must return their render + empty difference list; the main agent checks both before publishing.
- Stuck on one frame → move to the next row and come back; never close the goal early.
