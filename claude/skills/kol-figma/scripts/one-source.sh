#!/usr/bin/env bash
# one-source — the Figma rules are written once. Fails (exit 1) when a numbered law from LAW.md, or a numbered icon
# rule from ICONS.md, is restated in the agent file or the skill, or when a rule is pointed at in kol-ds-ui.
D="$HOME/.dotfiles/claude"; K="$D/skills/kol-figma"; bad=0
others=("$D/agents/kol-figma-agent.md" "$K/SKILL.md")
for src in "$K/LAW.md" "$K/ICONS.md"; do
  while IFS= read -r line; do
    key=$(printf '%s' "$line" | sed -E 's/^[0-9]+a?\. //' | cut -c1-60)
    [ ${#key} -lt 25 ] && continue
    for f in "${others[@]}"; do
      if grep -qF -- "$key" "$f"; then echo "COPY  $(basename "$src") rule restated in ${f#$D/}: $key"; bad=1; fi
    done
  done < <(grep -E '^[0-9]+a?\. ' "$src")
done
for f in "${others[@]}" "$K/LAW.md"; do
  if grep -qE '10-figma/0(1|3|5|6)-' "$f"; then echo "ELSEWHERE  ${f#$D/} points at a rule doc in kol-ds-ui"; bad=1; fi
done
[ $bad -eq 0 ] && echo "one-source: clean"
exit $bad
