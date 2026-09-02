#!/usr/bin/env bash
# PreToolUse (Write|Edit + Bash) — the configuration gate. Sibling of git-gate.sh.
# ONE window, two powers:
#
#   Write|Edit on a CONFIG path
#     window open   → allow (the point — it short-circuits the permission
#                     classifier, which otherwise refuses on principle: an agent
#                     must not widen its own access on its own say-so)
#     window closed → deny, reason names the unlock command
#     non-config path → no opinion, normal permission flow
#
#   Bash `pnpm publish`
#     window open   → allow, so the lobby pipeline ships unattended. EITHER the
#                     config window or the publish-only window opens this one:
#                     lobby-inbox.sh stamps ~/.claude/.publish-grant when a
#                     ticket lands, because a clock-opened window never lines up
#                     with an event-driven pipeline. That flag deliberately does
#                     NOT open the config half — a dropped file must not be able
#                     to rewrite the agent's own permissions.
#     window closed → NO OPINION, not deny. The window only ever ADDS power here;
#                     with it shut, publish falls through to the classifier exactly
#                     as before. A gate that made publishing harder than it already
#                     is would be a regression, not a feature.
#
# Fail-open on parse trouble → exit 0 → normal permission flow.
#
# Unlock: config-grant 15   (revoke: config-grant off)
#
# ponytail: path/prefix matching only — it does not read the diff or the tarball.
# A window is a window; scope it in time, not in content.

HOOK_INPUT=$(cat 2>/dev/null) \
GRANT_FLAG="${CLAUDE_CONFIG_DIR:-$HOME/.claude}/.config-grant" \
PUBLISH_FLAG="${CLAUDE_CONFIG_DIR:-$HOME/.claude}/.publish-grant" \
python3 <<'PY'
import json, os, re, sys, time

flag = os.environ.get("GRANT_FLAG", "")
pub_flag = os.environ.get("PUBLISH_FLAG", "")

def grant_active(f=None):
    f = f or flag
    try:
        exp = int(open(f).readline().strip())
    except Exception:
        return False
    if time.time() < exp:
        return True
    try:
        os.remove(f)
    except OSError:
        pass
    return False

def stamp(f, secs=7200):
    # A publish is itself proof the pipeline is live — sliding the window on an
    # allowed publish keeps a long wave from dying between packages. Publish-only
    # flag; never the config flag. ponytail: same 2h as lobby-inbox.sh stamps.
    try:
        open(f, "w").write("%d\n" % int(time.time() + secs))
    except Exception:
        pass

try:
    data = json.loads(os.environ.get("HOOK_INPUT", "{}"))
    tool = data.get("tool_name", "") or ""
    tin = data.get("tool_input", {}) or {}
    path = tin.get("file_path", "") or ""
    cmd = tin.get("command", "") or ""
except Exception:
    sys.exit(0)

def verdict(decision, reason):
    print(json.dumps({"hookSpecificOutput": {
        "hookEventName": "PreToolUse",
        "permissionDecision": decision,
        "permissionDecisionReason": reason}}))
    sys.exit(0)

# ── Bash: the publish half of the window ────────────────────────────────────
# Only ADDS power. Window shut → no opinion, so publish behaves exactly as it
# did before this hook existed. Substitutions bail: $(…) can hide anything, and
# an allow here bypasses the classifier outright.
if tool == "Bash":
    if not re.search(r"\bpnpm\s+publish\b", cmd):
        sys.exit(0)
    if re.search(r"\$\(|`|<\(", cmd):
        sys.exit(0)
    # every segment must be pnpm publish or a harmless filter — no mixed lines
    SAFE = {"head", "tail", "grep", "wc", "cat", "sort", "uniq", "awk", "sed",
            "tr", "cut", "column", "cd", "pnpm"}
    segs = [s.strip() for s in re.split(r"\|\||&&|;|\||\n", cmd) if s.strip()]
    if not all(s.split()[0] in SAFE for s in segs):
        sys.exit(0)
    if grant_active():
        stamp(pub_flag)
        verdict("allow", "config-grant window open — pnpm publish allowed")
    if grant_active(pub_flag):
        stamp(pub_flag)
        verdict("allow", "publish-grant window open (lobby ticket) — pnpm publish allowed")
    sys.exit(0)

if not path:
    sys.exit(0)

# What counts as configuration. Deliberately includes the hooks and the grant
# scripts: a gate an agent can edit is not a gate.
CONFIG = [
    r"/\.claude/settings(\.local)?\.json$",       # permissions, model, hooks
    r"/\.dotfiles/claude/settings\.json$",        # the symlink target
    r"/\.claude/keybindings\.json$",
    r"/\.claude/hooks/[^/]+\.sh$",
    r"/\.dotfiles/claude/hooks/[^/]+\.sh$",
    r"/\.claude/agents/[^/]+\.md$",
    r"/\.dotfiles/claude/agents/[^/]+\.md$",
    r"/CLAUDE\.md$",
    r"/\.dotfiles/bin/(agent|config)-grant$",
    r"/\.mcp\.json$",
]

if not any(re.search(p, path) for p in CONFIG):
    sys.exit(0)

if grant_active():
    verdict("allow", "config-grant window open — configuration edit allowed")

verdict("deny", "config is gated — user opens a window with: config-grant 15")
PY
exit 0
