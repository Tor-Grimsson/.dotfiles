#!/usr/bin/env bash
# SessionStart — the estate broadcast, injected by the HARNESS, not by a skill.
#
# The BULLETIN section of the shared LLM_RULES.md is how one entry reaches every
# repo's agent. For a year it reached nobody: no hook injected the file, CLAUDE.md
# auto-discovery does not pick it up, and neither init skill listed it — a
# kol-website session said so out loud on 2026-09-01, the day after an entry was
# posted. /ag-init step 1b now reads it, but a skill only fires if someone invokes
# it; a bare `claude`, a subagent, or any other boot path still missed it. This
# hook does not care how the session started.
#
# It reads the CANONICAL file in dotfiles, never the repo's own copy — kol-ds-ui
# and _kol-quick hold regular-file copies instead of the symlink, and a stale copy
# is exactly how a broadcast quietly stops being one.
#
# Only entries from the last 7 days print. A bulletin is pruned monthly, so older
# entries have been seen; re-reading seven paragraphs at every boot in every repo
# is the tax that makes a channel stop being read. Fail-open: anything unexpected
# → exit 0, silent.

HOOK_INPUT=$(cat 2>/dev/null) \
DOT="$HOME/.dotfiles" \
python3 <<'PY'
import datetime, json, os, re, sys

try:
    data = json.loads(os.environ.get("HOOK_INPUT", "{}"))
    cwd = data.get("cwd") or os.getcwd()
except Exception:
    sys.exit(0)

# Gate: this session is in a repo that carries an LLM_RULES.md at its root.
# Symlink or regular file both count — the copy is what makes the canon matter.
d = os.path.realpath(cwd)
root = None
while True:
    if os.path.exists(os.path.join(d, "LLM_RULES.md")):
        root = d
        break
    parent = os.path.dirname(d)
    if parent == d:
        break
    d = parent
if root is None:
    sys.exit(0)

canon = os.path.join(os.environ.get("DOT", ""),
                     "claude/packages/scaffold/03-scaffold-llm-context/LLM_RULES.md")
try:
    text = open(canon, encoding="utf-8").read()
except Exception:
    sys.exit(0)

section = text.split("## 📢 BULLETIN", 1)
if len(section) < 2:
    sys.exit(0)
body = section[1].split("\n## ", 1)[0]

# Entries are `- **YYYY-MM-DD · headline...**` and run until the next one.
parts = re.split(r"\n(?=- \*\*\d{4}-\d{2}-\d{2})", body)
cutoff = datetime.date.today() - datetime.timedelta(days=7)
fresh = []
for p in parts:
    m = re.match(r"- \*\*(\d{4})-(\d{2})-(\d{2})", p.strip())
    if not m:
        continue
    try:
        when = datetime.date(int(m[1]), int(m[2]), int(m[3]))
    except ValueError:
        continue
    if when >= cutoff:
        fresh.append(p.strip())

if not fresh:
    sys.exit(0)

# Three in full, the rest as a headline. Six paragraphs at every boot in every
# repo is how a channel stops being read — the cap is what keeps it a signal.
def headline(entry):
    m = re.match(r"- \*\*(.+?)\*\*", entry, re.S)
    return "- **" + " ".join(m[1].split()) + "**" if m else entry.split("\n")[0]

print(f"BULLETIN — {len(fresh)} estate announcement(s) in the last 7 days. These are "
      f"laws for THIS session, not background reading. Full text: {root}/LLM_RULES.md\n")
print("\n\n".join(fresh[:3]))
if len(fresh) > 3:
    print("\nOlder, headline only — open the file if one bears on this work:\n")
    print("\n".join(headline(e) for e in fresh[3:]))
PY
