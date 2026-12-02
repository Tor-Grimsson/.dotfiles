---
name: use-the-ds-first
description: Reuse before building (YAGNI); the KOL design system is the source of truth for reusable components
metadata:
  type: feedback
---

Before writing something new, check what already exists in the repo and in the KOL design system and use it. For reusable UI, the DS is the source of truth: use its component and props; if a prop is missing, ask the DS for it rather than building a local copy.
**Why:** components that already shipped were rebuilt by hand several times (kol-draw, kol-monitor, kol-mirror, kol-ds-ui).
