---
name: no-anthropic-env-key-on-claude-code-machine
description: "Don't export ANTHROPIC_API_KEY in shell env on a machine running Claude Code via subscription — it breaks subscription billing"
metadata: 
  node_type: memory
  type: feedback
  originSessionId: 3c8d8997-f53c-476d-9564-8ddbccca992a
---

On a machine where the user runs Claude Code via a Max/Pro **subscription**, do NOT put `ANTHROPIC_API_KEY` in `~/.secrets` or otherwise export it in the shell. Claude Code picks up the env var and bills the **API** instead of the subscription.

**Why:** The user hit this on the MBP — the exported key silently routed Claude Code to API billing instead of the subscription.

**How to apply:** Never recommend recreating `~/.secrets` with the Anthropic key on a Claude-Code machine (the MBP has none — keep it that way). Only set the key where a non-Claude-Code tool actually consumes the API (e.g. `llm` on the iMac). Same logic for other API keys (glif, etc.): don't push them onto a machine that doesn't need them.
