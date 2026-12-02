---
name: verify-state-before-handoff
description: Check installed/done state before telling the user to run or install something
metadata: 
  node_type: memory
  type: feedback
  originSessionId: d31fa045-7c4b-42d7-821f-5c5f20331ab8
---

Before asserting a pending hand-off ("you still need to run `brew bundle`", "install X"), actually check the state first — `command -v X`, file exists, grep the manifest. The user installs/does things as we work, often the same turn, and being told to do something already done is genuinely irritating.

**Why:** false "pending" claims erode trust and waste their time; the repo's whole rhythm is prepare→hand-off, so the hand-off has to be real.

**How to apply:** run the cheap check (`command -v`, `ls`, `grep`) before listing any pending action; only surface a hand-off the check proves is still needed. Same spirit as [[cheap-fix-first]].
