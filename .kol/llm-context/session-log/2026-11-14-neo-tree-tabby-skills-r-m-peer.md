# Session: neo-tree + tabby, skills /r /m /peer, ref-kitty

**Date:** 2026-11-14
**Agent:** Claude (Opus 5.5, MBP)
**Summary:** nvim moved to neo-tree and tabby styled like tmux on the kitty background; three new answer-mode skills; no-middot rule; ref cards caught up.

## Changes Made

### Files Modified
- claude/skills/r/SKILL.md, claude/skills/m/SKILL.md, claude/skills/peer/SKILL.md — new skills (short answer no action; facts only with tree diagrams; ask another session and report)
- claude/CLAUDE.md — no middot (`·`) separators rule under Report shape
- nvim/lua/grim/plugins/neo-tree.lua (new) — v3, icon row in winbar, darker panel bg from kol-theme, 2-cell left padding, no `~`, `<leader>`ee/ef/eo/ec/er
- nvim/lua/grim/plugins/tabby.lua (new) — tmux-style tabs, colours from kol-theme tmux.conf, blank winbar row
- nvim/lua/grim/plugins/nvim-tree.lua, bufferline.lua — `enabled = false`
- nvim/lua/grim/plugins/colorscheme.lua — gruvbox-material transparent background
- nvim/lua/grim/plugins/alpha.lua — button runs `Neotree toggle`
- kitty/kitty.conf — `modify_font cell_height 120%`
- ref/nvim.md, ref/explorer.md, ref/skill.md, ref/terminal.md — neo-tree, tabs, skills, kitty tabs + font/spacing sections
- bin/ref-kitty (new) — `ref terminal kitty`
- docs (neovim config, cli cheatsheet, remote workflow, claude-harness skills) — nvim-tree → neo-tree, new skills

## Current State

### Working
- neo-tree and tabby load; ref lint clean; `ref-kitty` works.

### Known Issues
- Line spacing not live until kitty is fully quit (running since Nov 2).
- W325 swap warning from Ctrl+Z-suspended nvims in pane mbp:1.6 (`jobs`, `fg`, `:wqa`).
- Tree has no blank top row: the icon row takes the only winbar row. Proposed moving icons to the bottom; not answered.

## Next Steps
1. Tree top padding (icons to statusline/bottom) once the user agrees.
2. Lobby ticket `kol-foundry-joins-lobby` still queued.

## Amended — 2026-11-14

- claude/skills/g/SKILL.md (new) — `/g` alias of `/kol-goal` (`/goal` is a Claude Code built-in, and kol-ds autosuggests before kol-goal)
- ref/skill.md — `/g` row
- Disk cleanup on the MBP: 11 GB → 77 GB free. User ran `pnpm store prune`, `npm cache clean --force`, `brew cleanup -s`, and moved Playwright browser caches, Claude desktop `vm_bundles` and VS Code/Bitwarden updater caches to the Trash (emptied). Nothing in the repo changed. `brew cleanup` reported "Could not cleanup old kegs! Fix your permissions on:" with no path shown.

## Amended — 2026-11-19

- nvim/lua/grim/plugins/neo-tree.lua — dark panel dropped (one flat bg, divider only), source icons moved to the tree's bottom bar (statusline), foldcolumn trick removed, indent padding 2, width 30. Resolves the "tree top padding" open item.
- nvim/lua/grim/plugins/lualine.lua — `disabled_filetypes.statusline = { "neo-tree" }` so the tree's bottom bar is neo-tree's own.
- nvim/lua/grim/plugins/tabby.lua — tab label `N: <icon> <folder>` (tab cwd fallback, `:Tabby rename_tab` overrides), tabs clickable (`to_tab`).
- nvim/lua/grim/core/options.lua — `fillchars eob " "` everywhere, `cmdheight = 0`.
- kitty/kitty.conf — `map cmd+1..9 goto_tab N` (kitty had no number shortcut); kitty line spacing confirmed live after restart.
- ref/terminal.md — kitty tabs section corrected to the live keymap (cmd+shift+[ ], ctrl+tab, cmd+shift+i, cmd+1..9).
- claude/skills/p/SKILL.md (new) — `/p` alias of `/plan-shape`; row in ref/skill.md.
- shell/.zshrc — eza aliases `--icons` → `--icons=auto`; bare `--icons` swallowed the next path, so agents' `ls <dir>` failed with exit 2.
