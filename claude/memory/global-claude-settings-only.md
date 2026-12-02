---
name: global-claude-settings-only
description: Claude Code permissions/config go in the global ~/.claude/settings.json, never a project .claude/settings*.json
metadata:
  type: feedback
---

Permission rules and other Claude Code config go in `~/.claude/settings.json` (a symlink to `~/.dotfiles/claude/settings.json`). Never create a project `.claude/settings.json` or `settings.local.json`.
**Why:** kol-website 2026-10-30: *"NO LOCAL CLAUDE SETTINGS ONLY GLOBAL"*.
**How to apply:** an edit there needs his `config-grant` window; merge into the existing `allow` array.
