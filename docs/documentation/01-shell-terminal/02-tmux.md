---
title: tmux
type: reference
status: active
updated: 2026-07-08
description: Terminal multiplexer that keeps shell sessions alive and splits one terminal into many panes and windows.
aliases:
  - tmux
tags:
  - domain/shell
  - pattern/tui
  - integration/brew-formula
links:
  website: https://tmux.github.io/
  repo: https://github.com/tmux/tmux
  manual: https://github.com/tmux/tmux/wiki
  brew: https://formulae.brew.sh/formula/tmux
covers:
  - Sessions, windows, and panes
  - Detaching and reattaching to persistent sessions
related:
  - "[[01-iterm2|iTerm2]]"
  - "[[10-tmux-help|tmux help & cheat sheet]]"
  - "[[09-tmux-tips|tmux tips & tricks]]"
  - "[[17-sesh|sesh]]"
  - "[[18-tmuxinator|tmuxinator]]"
  - "[[19-tmuxp|tmuxp]]"
  - "[[20-tmux-sessionx|tmux-sessionx]]"
  - "[[22-tmux-harpoon|tmux-harpoon]]"
  - "[[24-workmux|workmux]]"
---

## Summary
tmux is a terminal multiplexer: it lets a single terminal window host multiple sessions, windows, and panes. Sessions run inside a server process, so they survive a closed terminal, a dropped SSH connection, or a logout, and can be reattached later.

## Why installed
It provides session persistence and layout control that the terminal emulator alone cannot. Long-running tasks and remote work stay alive across disconnects, and a single window can be carved into the panes a workflow needs without depending on iTerm2's own splits.

## Most common use case
Starting a named session, splitting it into panes, detaching, and reattaching later with the work exactly where it was left — especially over SSH where a dropped link would otherwise kill the running process.

## Biggest win
Detach/reattach. A session keeps running on the server after you disconnect; `tmux attach` brings it back intact. That persistence is what separates it from native terminal splits.

## How to use
```sh
tmux                      # start a new session
tmux new -s work          # start a named session "work"
tmux ls                   # list running sessions
tmux attach -t work       # reattach to "work"

# Inside tmux, the prefix is Ctrl-b (second prefix: §, added 2026-07-15). With this repo's ~/.tmux.conf:
#   Ctrl-b |   split left/right         Ctrl-b -   split top/bottom
#   Ctrl-b h/j/k/l   move between panes (arrows work too)
#   Ctrl-b z   zoom a pane fullscreen (toggle)
#   Ctrl-b c   new window (right end)   Ctrl-b 1..9   jump to window N
#   Ctrl-b n / p   next / previous window
#   Ctrl-b C-n   new SESSION (prompts for a name, switches you in)
#   Ctrl-b d   detach (session keeps running)
#   Ctrl-b [   copy/scroll mode (q to exit)   Ctrl-b r   reload config
#   Ctrl-b C-t   scratch shell popup      Ctrl-b C-y   yazi popup (float)
#   Ctrl-b C-g   lazygit popup (git TUI)  Ctrl-b C-s   sesh session picker popup
#   Ctrl-b C-p   clip capture menu (fzf)  Ctrl-b C-d   layout → window (fzf)
#   Ctrl-b C-f   ref-card picker (fzf)    Ctrl-b C-l   ask llm (fzf)
#   Ctrl-b C-o   layout → new session     Ctrl-b C-b   bookmark picker (fzf)
#   Ctrl-b B     bookmark this dir        Ctrl-b A     add bookmark (prompt)
# (tmux's stock " and % splits still work — see Configuration below.)
```

## Configuration
`~/.tmux.conf` is repo-managed at `~/.dotfiles/tmux/.tmux.conf` (symlinked by `bootstrap.sh`), self-commented. Highlights:
- **Mouse on** — click panes, drag borders to resize, scroll to scroll back.
- **Intuitive splits** — `prefix |` / `prefix -`, opening in the current folder; `h/j/k/l` to move, `H/J/K/L` to resize. tmux's stock `"`/`%` still work.
- **vi copy mode → system clipboard** — `v` select, `y` copy (OSC 52 relay, works locally and over SSH+remote-tmux); mouse-drag copies too.
- **Mark a pane** — `prefix m` tints the current pane so it stands out (e.g. the one LOCAL pane among SSH panes); `prefix M` clears it. (A visual tint only — not tmux's `select-pane -m` mark.)
- **Join / break panes** — `prefix <` pulls a picked window in as a pane here, `prefix >` sends the current pane into a picked window (`choose-window` → `join-pane`; join has no stock key); stock `prefix !` breaks a pane back out into its own window.
- **Popups** — floating windows over your panes (`display-popup`, tmux 3.2+), each opening in the current folder and vanishing on exit: `prefix C-t` scratch shell, `prefix C-y` [[02-yazi|yazi]] file manager, `prefix C-g` [[03-lazygit|lazygit]] git TUI, `prefix C-s` [[17-sesh|sesh]] session picker, `prefix C-p` [[08-system|clip-drop]] (clipboard-image capture menu: file/drop/note/review → `~/_inbox`), `prefix C-f` [[scripts/ref-system/01-system|ref-pick]] (ref-card drill-down: card → section → read), `prefix C-l` [[scripts/llm-pick|llm-pick]] (ask Claude: ask / continue / chat / pipe the clipboard / model override). Don't launch a popup from inside a popup — nested popups misbehave.
- **Layout pickers** — `prefix C-d` grafts a picked [[02-tmux-dashboards|tmuxinator layout]] as a **window in the current session** (`pane-layout.sh`, no `switch-client`); `prefix C-o` spawns it as its **own session** (`layout-picker.sh`, `switch-client -c` the pressing client, not tmux's MRU guess). Same yml, both keys, plus `mux <name>` for a whole session.
- **[[03-bookmarks|Bookmarks]]** (`tmux/bookmarks.txt`, paths + URLs) — `prefix C-b` opens the picker (URL → browser, path → nvim), `prefix B` bookmarks the current dir, `prefix A` adds a typed path/URL.
- **Agent grant** — `prefix g` toggles a 15-minute window where the Claude agent may run **read-only git + downloads** ([[11-grant|agent-grant]]: `bin/agent-grant` + the `git-gate.sh` PreToolUse hook; yellow `[GRANT git Nm]` badge in the Claude statusline while open). Press again to revoke early; expires by itself.
- **New session** — `prefix C-n` asks for a name at the bottom prompt (`command-prompt`, not a popup) then creates it detached and switches you in (`switch-client`, never a raw attach from a bound key — same crash class as the sesh popup fix above).
- **Quiet top status bar** — faint window list flush top-left (`#I:#W#F`), with a blank second row for breathing space above the p10k prompt.
- **base-index 1**, 50k scrollback, true-colour passthrough, `prefix r` to reload.
- **TPM** (`tmux-plugins/tpm`, cloned + installed by `bootstrap.sh`) runs [[20-tmux-sessionx|tmux-sessionx]] (`prefix O`) — an fzf-based session picker being run head-to-head against the standalone [[17-sesh|sesh]] — and [[22-tmux-harpoon|tmux-harpoon]] (session bookmarking) — given its own key table, `prefix a` then `1`–`4`/`a`/`e`, after both `Alt` (collides with AeroSpace's global workspace keys) and `Ctrl+Shift` (this terminal doesn't report Shift on Ctrl-letter combos) were tried and ruled out. [[18-tmuxinator|tmuxinator]] and [[19-tmuxp|tmuxp]] (YAML project layouts) round out the set — no tmux binding needed, both are plain shell commands, kept side by side rather than picked as a winner (tmuxinator for upfront-designed layouts, tmuxp for freezing one already built by hand). (`tmux-tea` was evaluated alongside these and dropped 2026-07-04.) [[24-workmux|workmux]] (git worktree + tmux window pairing, not a TPM plugin, plain CLI) rounds out the set for parallel-branch/agent workflows. (`tmux-agent-sidebar` was tried and removed 2026-07-05 — auto-popped a pane into every new window, unwanted.) `tmux-resurrect` + `tmux-continuum` (added 2026-07-15) save/restore full session layouts **across reboots** — continuum autosaves every 15 min and `@continuum-restore` replays the last save when the server next starts; manual save `prefix S` (resurrect's default `C-s` is the sesh picker's), restore `prefix C-r`. Layouts + cwds come back, running process state doesn't. **`@resurrect-capture-pane-contents 'on'` added 2026-07-31** after a crash restored the layout but every pane came back **empty** — anything that existed only on screen was gone. Costs disk per save; it is the difference between "my windows are back" and "my text is back". Pairs with the nvim-side fix (`swapfile`/`undofile` re-enabled — see [[04-dev-languages/10-neovim-config|nvim config]] § Crash safety). `joshmedeski/tmux-nerd-font-window-name` (added 2026-09-29) puts a Nerd Font glyph in front of auto-named windows (nvim, atuin, …) by hooking `automatic-rename-format`; hand-renamed windows keep their name. Optional icon map at `~/.config/tmux/tmux-nerd-font-window-name.yml` (not created). **Prefix changed `Ctrl-a` → `Ctrl-b` 2026-09-29** so `Ctrl-a` is free for nvim select-all; `§` stays the second prefix. A literal `Ctrl-b` can't be sent through (`prefix C-b` is the bookmark picker), so nvim page-up is `Ctrl-u`/`PageUp`.

Day-to-day keys, copy mode in full, and pane/window/session tricks: see [[09-tmux-tips|tmux tips & tricks]].

## Future use
Once `sesh` or `tmux-sessionx` "wins" the side-by-side evaluation, drop the other. (`tmux-resurrect`/`tmux-continuum` graduated from this list 2026-07-15 — see the TPM bullet above.)
