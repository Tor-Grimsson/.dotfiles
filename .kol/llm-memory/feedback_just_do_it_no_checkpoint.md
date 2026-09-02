---
name: just-do-it-no-checkpoint
description: "Once the user says \"just do it\" / \"I didn't read what you wrote\" / \"stop asking\", drop the \"Sound good?\" yes-no checkpoint for the rest of that arc — proceed and report what was done"
metadata: 
  node_type: memory
  type: feedback
  originSessionId: 50edb170-87ed-4dbf-8e6a-1dee5119febb
  modified: 2026-08-26T18:54:33.050Z
---

When the user says "sure, I didn't read, just figure it out", "just do it", or "stop asking the same thing", **do not end the next reply with a proposal + "Sound good?"** — build it, then say what was done in a line or two.

**Why:** 2026-08-26 — after "sure, i didnt read what you wrote, just figure it out and tell me what you did" I still closed with a plan and "Sound good?", and got "I said I didn't read, so just do it stop asking the same thing". The global single-plan + yes/no shape is for a user who is reading the plan; once they have said they are not, the checkpoint is pure friction and the answer was already yes.

**How to apply:** the moment the user signals they are not reading proposals, treat every subsequent "here's my idea — sound good?" as already approved: execute, report in ≤3 lines, stop. Reserve a question for a genuinely destructive or irreversible step only.

**Boundary (2026-08-27):** this covers the ARC he said "just do it" about — not the next thing he asks. A fresh question ("does it use a certain model?") is a question: answer it, then ask before changing anything. Removing a pin on the back of a question cost two turns of anger and a revert.
