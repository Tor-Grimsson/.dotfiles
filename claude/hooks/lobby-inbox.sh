#!/usr/bin/env bash
# SessionStart — the lobby's arrival hook, the receiving half of lobby-peer.sh.
# If this session boots inside a repo whose registered lobby/inbox/ holds
# tickets, inject the queue so the session starts on it — no /lobby-list, no
# /ag-init required. Registry is files/folders.md § lobby, parsed exactly as
# lobby-peer.sh and bin/lobby parse it. Fail-open: anything unexpected →
# exit 0, silent.
#
# Side effect on a hit: stamps ~/.claude/.publish-grant (2h), which config-gate.sh
# reads to allow `pnpm publish`. A ticket arriving IS the event the window should
# track — a hand-turned 15m clock never lines up with one. Publish only; the
# config half stays hand-turned, or a dropped file could rewrite permissions.

HOOK_INPUT=$(cat 2>/dev/null) \
DOT="$HOME/.dotfiles" \
CLAUDE_DIR="${CLAUDE_CONFIG_DIR:-$HOME/.claude}" \
python3 <<'PY'
import glob, json, os, sys, time

try:
    data = json.loads(os.environ.get("HOOK_INPUT", "{}"))
    cwd = data.get("cwd") or os.getcwd()
except Exception:
    sys.exit(0)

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

hit = next((lp for lp in lobbies
            if cwd == os.path.dirname(lp)
            or cwd.startswith(os.path.dirname(lp) + "/")), None)
if not hit:
    sys.exit(0)

# ponytail: a 🗄️ collection is NOT queue work — it never closes, must never be
# announced and must never be started. The marker lives in the entry's own
# heading, so this is a head-read, not a ledger parse. Bailing here also means a
# collection-only inbox no longer stamps the publish window below.
def is_collection(p):
    try:
        with open(p, encoding="utf-8") as f:
            return "\U0001f5c4" in f.read(400)
    except Exception:
        return False

tickets = [t for t in sorted(glob.glob(os.path.join(hit, "inbox", "*.md")))
           if not is_collection(t)]
if not tickets:
    sys.exit(0)

# ponytail: fixed 2h, no config knob until one window length proves wrong.
try:
    with open(os.path.join(os.environ["CLAUDE_DIR"], ".publish-grant"), "w") as f:
        f.write("%d\n" % (int(time.time()) + 2 * 60 * 60))
except Exception:
    pass

repo = os.path.basename(os.path.dirname(hit)).lstrip(".")
ledger = next((os.path.join(hit, n) for n in ("INDEX.md", "LEDGER.md")
               if os.path.exists(os.path.join(hit, n))), os.path.join(hit, "INDEX.md"))
names = " · ".join(os.path.basename(t)[:-3] for t in tickets)

print(f"""LOBBY — {repo}'s inbox holds {len(tickets)} live ticket(s): {names}.
This is queued work addressed to THIS repo's agent. Read the ledger
({ledger}) for the rows, then each entry in {hit}/inbox/, and START on
them now — tell the user what the queue is and begin with the oldest
unless they redirect. Close each ticket on evidence the same turn; only
parking, stale and reopening are the user's call.""")
PY
exit 0
