---
name: pad-plan-status
description: The pad/plan pair — user reads ~/.cache/plan.md checkboxes for status instead of asking; agent keeps them current during multi-step work
metadata: 
  node_type: memory
  type: project
  originSessionId: 76ac2e41-d70e-4d77-906f-dd5b40a184ea
  modified: 2026-08-06T02:30:42.741Z
---

`bin/pad` (dotfiles) opens self-saving nvim scratchpads: `pad` → `~/.cache/pad.md` (user's live notes — read on "check the pad"), `pad plan` → `~/.cache/plan.md` (the shared status page). Established 2026-08-06.

**Why:** the user doesn't want to ask for status repeatedly — the plan page IS the status.

**How to apply:** during any multi-step arc in the dotfiles repo, keep `~/.cache/plan.md` checkboxes current as steps complete (`- [x]` on done, add new `- [ ]` as work appears) without being asked. Read `~/.cache/pad.md` when the user says "check the pad". Files are per-machine, not repo-tracked.
