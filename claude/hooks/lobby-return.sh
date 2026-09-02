#!/usr/bin/env bash
# PostToolUse (Bash) — the lobby's CLOSING hook, the third corner of the set.
#
#   lobby-peer.sh   filing   → tell the destination a ticket landed
#   lobby-inbox.sh  arrival  → announce the queue at session start
#   lobby-return.sh closing  → tell the FILER their ticket shipped   ← this one
#
# Fires on `pnpm publish` inside a repo with a registered lobby. Publish is the
# anchor because it is the event that makes a close REAL — this estate's bar for
# 🟢 is a cited shipped version, not an opinion — and because it always happens,
# where "remember to return the receipt" demonstrably does not. Three sessions
# running, a ticket was closed and the filer never told; that is the pipeline's
# whole point, missed.
#
# Registry is files/folders.md § lobby — the SAME catalog bin/lobby,
# clip-drop.sh and the other two hooks parse. Nothing here hardcodes a lobby.
# Fail-open: anything unexpected → exit 0, silent.

HOOK_INPUT=$(cat 2>/dev/null) \
DOT="$HOME/.dotfiles" \
python3 <<'PY'
import glob, json, os, sys, time

try:
    data = json.loads(os.environ.get("HOOK_INPUT", "{}"))
    cmd = data.get("tool_input", {}).get("command", "") or ""
    cwd = data.get("cwd") or os.getcwd()
except Exception:
    sys.exit(0)

# ponytail: substring, not a parser. `pnpm publish` is how this estate ships;
# a quoted-string false positive costs one ignorable reminder, a miss costs a
# ticket nobody returns.
if "pnpm publish" not in cmd and "npm publish" not in cmd:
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

# ponytail: candidates are the LIVE inbox — at publish time a ticket being
# closed is still there, since the resolution cites the version the publish
# just created. An empty inbox means this publish closes nothing: stay quiet.
# 🗄️ collections are not candidates — they never close (same rule as
# lobby-inbox.sh, same head-read).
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

repo = os.path.basename(os.path.dirname(hit)).lstrip(".")
ledger = next((os.path.join(hit, n) for n in ("INDEX.md", "LEDGER.md")
               if os.path.exists(os.path.join(hit, n))), os.path.join(hit, "INDEX.md"))
names = " · ".join(os.path.basename(t)[:-3] for t in tickets)
today = time.strftime("%Y-%m-%d")

print(f"""LOBBY — you just published from {repo}. If that publish closes any live
ticket ({names}), the close is not done until all four land, THIS turn:

1. RESOLUTION → append `## ✅ RESOLUTION — {today}` to the entry, citing the
   version you just published. A cited version is the bar for 🟢; `addressed`
   and `read` are never `closed`.

2. LEDGER → move the entry to done/, update its row, fix the count, add the
   History line. {ledger}

3. RETURN THE RECEIPT → open the FILING repo's `lobby/outbox/<slug>.md` — the
   entry header's "from a <repo> session" line names which repo. Append
   `## ✅ RETURNED — {today}`, rewrite `Last known`, and state
   `Remainder here:` even when it is `none`. No receipt there to return?
   Write one, dated from the entry's `staged:` line.

4. TELL THAT REPO — the step this hook exists for. Run ListAgents; if a session
   is live in the filing repo, SendMessage it the slug, the shipped version and
   its remainder. A returned receipt nobody is told about waits for someone to
   boot that repo and run /ag-init — a message does not. No live session there
   → say so in one line and move on, the receipt is enough.

Steps 1–3 are 03-tooling § "What a closer must do". Step 4 is the one that was
never written down, and it is the half the filer actually feels.""")
PY
exit 0
