#!/usr/bin/env bash
# PostToolUse (Write|Edit) — the lobby's own hook. Fires the moment a ticket
# file is written into ANY registered lobby's inbox/ and injects the three
# obligations that were previously enforced by the agent remembering them:
#
#   1. the ledger row, SAME TURN (law: "no entry without a row")
#   2. the outbox receipt in the FILING repo (law: "no ticket without a receipt")
#   3. tell the destination — ListAgents + SendMessage if a session is live there
#
# (3) is the part that did not exist. Until now a filed ticket sat in a folder
# until somebody happened to boot that repo and run /ag-init. Sessions can talk
# to each other directly, so a ticket can arrive as a message instead of as a
# file nobody has opened.
#
# Registry is files/folders.md § lobby — the SAME catalog bin/lobby and
# clip-drop.sh parse. Nothing here hardcodes a lobby.
# Fail-open: anything unexpected → exit 0, silent.

HOOK_INPUT=$(cat 2>/dev/null) \
DOT="$HOME/.dotfiles" \
python3 <<'PY'
import json, os, re, sys

try:
    data = json.loads(os.environ.get("HOOK_INPUT", "{}"))
    path = data.get("tool_input", {}).get("file_path", "") or ""
except Exception:
    sys.exit(0)

if not path.endswith(".md"):
    sys.exit(0)

# The registry, parsed exactly as bin/lobby does: rows under `## lobby`.
dot = os.environ.get("DOT", "")
lobbies, on = [], False
try:
    for line in open(os.path.join(dot, "files", "folders.md")):
        if line.startswith("## "):
            on = "lobby" in line.lower()
            continue
        if on and line.startswith("|"):
            cell = line.split("|")[1].strip()
            if cell.startswith("~"):
                lobbies.append(os.path.expanduser(cell))
except Exception:
    sys.exit(0)

hit = next((lp for lp in lobbies if path.startswith(lp + "/inbox/")), None)
if not hit:
    sys.exit(0)

repo = os.path.basename(os.path.dirname(hit)).lstrip(".")
ledger = next((os.path.join(hit, n) for n in ("INDEX.md", "LEDGER.md")
               if os.path.exists(os.path.join(hit, n))), os.path.join(hit, "INDEX.md"))
slug = os.path.basename(path)[:-3]

print(f"""LOBBY — a ticket was just written into {repo}'s inbox ({slug}).
Three things close it out, all in THIS turn — none of them is optional:

1. LEDGER ROW → {ledger}
   Queue table, state 🔵 filed, `staged:` = today. An entry with no row is
   invisible to /lobby-list and bin/lobby, which read the ledger, never an ls.

2. RECEIPT → this repo's own lobby/outbox/{slug}.md
   Only if you filed this from a DIFFERENT repo. Name the destination ledger as
   the truth, and state `Remainder here:` even when it is `none`.

3. TELL {repo} — this is the step that used to not exist.
   Run ListAgents. If a session is live in {repo}, SendMessage it the slug, the
   one-line ask, and the ledger path. A filed ticket that nobody is told about
   waits for someone to boot that repo and run /ag-init; a message does not.
   No live session there → say so in one line and move on, the row is enough.""")
PY
exit 0
