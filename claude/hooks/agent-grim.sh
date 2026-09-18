#!/usr/bin/env bash
# agent-grim.sh — keep the live-session roster the desk widget reads.
#
# Registered on FIVE events in claude/settings.json, one script, four modes:
#   SessionStart  → open       this session exists, and lives in $TMUX_PANE
#   SessionEnd    → close      it is gone
#   Notification  → attention  it is blocked on the user (permission prompts only)
#   PostToolUse      → clear   the answer came and the tool ran
#   Stop             → clear   the turn ended — a DENIED prompt ends here, never
#                              at PostToolUse, so this is not redundant
#   UserPromptSubmit → clear   YOU ANSWERED — the only event that ends a
#                              "waiting for your input" flag
#
# ALL THREE CLEARS ARE LOAD-BEARING, one per way of being answered.
# `PostToolUse` was first argued to be enough, on the grounds that approving a
# permission prompt is not a prompt submit — true, and it covered only ONE of the
# two waiting states. An agent that STOPS TO ASK is released by the user typing,
# which is `UserPromptSubmit` and nothing else; without it three rows sat flagged
# for 21-44 minutes after they had been answered (2026-09-03).
#
# `bin/agent-grim dismiss <pane>` is the manual escape hatch behind the desk
# widget tick box: a status display must never be the only thing unable to change
# its own status.
#
# All the logic is in bin/agent-grim, which is NOT config-gated and can be tested
# directly. This file is deliberately a shim: a gate an agent can edit is not a
# gate, so the less that lives behind the gate, the better.
#
# Never blocks and never fails a tool call — the payload passes straight through
# and the exit is always 0.
exec "$HOME/.dotfiles/bin/agent-grim" "${1:-clear}"
