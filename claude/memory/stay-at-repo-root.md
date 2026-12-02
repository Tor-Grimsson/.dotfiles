---
name: stay-at-repo-root
description: Every shell command ends back at the repo root — never leave the session sitting in a subfolder
metadata:
  type: feedback
---

Run commands from the repo root, or `cd` back in the same command. Never leave the working directory in `node_modules/`, an app folder, `.kol/` or `docs/`.
**Why:** he sees the working directory change; ruled in kol-hq and kol-website ("why do you linger in the sub paths").
**How to apply:** absolute paths or `(cd sub && …)` subshells.
