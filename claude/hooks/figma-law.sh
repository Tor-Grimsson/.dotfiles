#!/usr/bin/env bash
# figma-law — before every Figma tool call, and every Agent launch of kol-figma-agent, put the KOL Figma LAW card into
# the context. The user's rules load themselves; nobody has to remember to read them (plan-2026-11-12-float-rails-figma W5.2).
LAW="$HOME/.claude/skills/kol-figma/LAW.md"
[ -f "$LAW" ] || exit 0
input=$(cat)
tool=$(printf '%s' "$input" | jq -r '.tool_name // ""')
# the registration matches "Agent" anywhere in a tool name (ListAgents too), so say exactly which tools get the law
case "$tool" in mcp__plugin_figma_figma__*|Agent) ;; *) exit 0 ;; esac
if [ "$tool" = "Agent" ]; then
  sub=$(printf '%s' "$input" | jq -r '.tool_input.subagent_type // ""')
  [ "$sub" = "kol-figma-agent" ] || exit 0
fi
jq -n --rawfile law "$LAW" '{hookSpecificOutput:{hookEventName:"PreToolUse",additionalContext:("KOL FIGMA LAW — every rule below is binding for this Figma action. Brief and check against each one it touches.\n\n" + $law)}}'
