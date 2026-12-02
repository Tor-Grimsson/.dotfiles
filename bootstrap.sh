#!/usr/bin/env bash
# ════════════════════════════════════════════════════════════════════════════
# bootstrap.sh — FULL setup for a daily-driver Mac. Runs bootstrap-cli.sh (the
# CLI toolchain + dotfile symlinks) first, then layers on everything that is
# macOS-only: GUI cask apps, VS Code, iTerm/Terminal prefs, macOS defaults,
# launchd agents, and Finder Quick Actions.
#
# On a foreign box you only SSH into, run bootstrap-cli.sh directly instead —
# it does the CLI half and skips everything below that mutates macOS state.
# See docs/operations/01-dotfiles/ for the CLI-vs-GUI split and the symlink model.
#
# RESILIENT (no `set -e`): failing steps are recorded and skipped, not fatal.
# bootstrap-cli.sh (sourced below) provides FAILED/note_fail/summarize; the
# combined summary of everything that didn't install prints at the very end.
# ════════════════════════════════════════════════════════════════════════════

DOT="$HOME/.dotfiles"

# ── CLI toolchain + dotfile symlinks (shared with the standalone CLI setup) ──
source "$DOT/bootstrap-cli.sh"

# ═════════════════════════════════════════════════════════════════════════════
# GUI / macOS-only from here down: cask apps, `defaults` writes, launchd agents,
# Quick Actions. None of this is run by bootstrap-cli.sh.
# ═════════════════════════════════════════════════════════════════════════════

# GUI packages (casks + VS Code extensions)
brew bundle --file="$DOT/brewfile-gui" || note_fail "brew bundle (brewfile-gui — see output above)"

# Git hooks (post-commit: mirror docs/ into the kol-vault rsync copy on change)
if [ -d "$DOT/.git" ]; then
  chmod +x "$DOT/git-hooks/"* 2>/dev/null || true
  ln -sf "$DOT/git-hooks/post-commit" "$DOT/.git/hooks/post-commit"
fi

# SSH config (no keys)
mkdir -p "$HOME/.ssh"
if [ -f "$DOT/ssh/config" ]; then
  ln -sf "$DOT/ssh/config" "$HOME/.ssh/config"
  chmod 600 "$HOME/.ssh/config" || true
fi

# VS Code
if command -v code >/dev/null 2>&1; then
  mkdir -p "$HOME/Library/Application Support/Code/User"
  ln -sf "$DOT/vscode/settings.json" \
    "$HOME/Library/Application Support/Code/User/settings.json" 2>/dev/null || true
  ln -sf "$DOT/vscode/keybindings.json" \
    "$HOME/Library/Application Support/Code/User/keybindings.json" 2>/dev/null || true
  cat "$DOT/vscode/extensions.txt" | xargs -n 1 code --install-extension || true
fi

# iTerm2
if [ -d "$DOT/iterm" ]; then
  defaults write com.googlecode.iterm2 PrefsCustomFolder -string "$DOT/iterm"
  defaults write com.googlecode.iterm2 LoadPrefsFromCustomFolder -bool true
  # Save changes: Manually — never auto-write the repo plist (keys are NoSync*, machine-local)
  defaults write com.googlecode.iterm2 NoSyncNeverRemindPrefsChangesLostForFile -bool true
  defaults write com.googlecode.iterm2 NoSyncNeverRemindPrefsChangesLostForFile_selection -int 1
fi

# Claude MCP servers — user scope lives in ~/.claude.json, not settings.json
if command -v claude >/dev/null 2>&1; then
  claude mcp add --scope user playwright -- npx @playwright/mcp --headless 2>/dev/null || true
  claude mcp add --scope user glif -e 'GLIF_API_TOKEN=${GLIF_API_TOKEN}' -- npx -y @glifxyz/glif-mcp-server@latest 2>/dev/null || true
fi

# Claude plugins — runtime state (the cloned repos + *.json) lives in ~/.claude/plugins
# and is NOT tracked; we reproduce the intent here, same as the MCP block above.
if command -v claude >/dev/null 2>&1; then
  claude plugin marketplace add DietrichGebert/ponytail 2>/dev/null || true
  claude plugin install ponytail@ponytail 2>/dev/null || true
fi

# aerospace (tiling window manager — single config file)
if [ -d "$DOT/aerospace" ]; then
  mkdir -p "$HOME/.config/aerospace"
  ln -sf "$DOT/aerospace/aerospace.toml" "$HOME/.config/aerospace/aerospace.toml"
fi

# fastfetch (shell-home — whole dir: config.jsonc + chafa logo.txt + source image)
if [ -d "$DOT/fastfetch" ]; then
  mkdir -p "$HOME/.config"
  ln -sfn "$DOT/fastfetch" "$HOME/.config/fastfetch"
fi

# neovim — daily config
if [ -d "$DOT/nvim" ]; then
  mkdir -p "$HOME/.config"
  ln -sfn "$DOT/nvim" "$HOME/.config/nvim"
fi

# tmuxinator (shell-layout dashboards — whole dir of *.yml project configs)
if [ -d "$DOT/tmuxinator" ]; then
  mkdir -p "$HOME/.config"
  ln -sfn "$DOT/tmuxinator" "$HOME/.config/tmuxinator"
fi

# TUI file managers (vifm · lf · xplr on trial, broot in use) — each config is
# ANSI-only or style-free on purpose, so the kol-theme terminal palette tints all.
for fm in vifm lf xplr broot; do
  if [ -d "$DOT/$fm" ]; then
    mkdir -p "$HOME/.config"
    ln -sfn "$DOT/$fm" "$HOME/.config/$fm"
  fi
done

# gcalcli (single config file — the OAuth token lives beside it in this dir and
# is machine-local, so only config.toml is symlinked, not the whole dir)
if [ -d "$DOT/gcalcli" ]; then
  mkdir -p "$HOME/Library/Application Support/gcalcli"
  ln -sf "$DOT/gcalcli/config.toml" "$HOME/Library/Application Support/gcalcli/config.toml"
fi

# mpd + rmpc (terminal music). Single-file symlinks — mpd's db/state/log/playlists
# live locally in ~/.config/mpd/ (untracked), so only the config file is linked.
if [ -d "$DOT/mpd" ]; then
  mkdir -p "$HOME/.config/mpd/playlists"
  ln -sf "$DOT/mpd/mpd.conf" "$HOME/.config/mpd/mpd.conf"
fi
if [ -d "$DOT/rmpc" ]; then
  mkdir -p "$HOME/.config/rmpc"
  ln -sf "$DOT/rmpc/config.ron" "$HOME/.config/rmpc/config.ron"
  ln -sfn "$DOT/rmpc/themes" "$HOME/.config/rmpc/themes"
fi

# atuin (shell-history search — single config file; history.db/key/session live in
# ~/.local/share/atuin/, untracked/machine-local, so only config.toml is symlinked)
if [ -d "$DOT/atuin" ]; then
  mkdir -p "$HOME/.config/atuin"
  ln -sf "$DOT/atuin/config.toml" "$HOME/.config/atuin/config.toml"
fi

# ghostty (terminal — single config file symlinked to the XDG path)
if [ -d "$DOT/ghostty" ]; then
  mkdir -p "$HOME/.config/ghostty"
  ln -sf "$DOT/ghostty/config" "$HOME/.config/ghostty/config"
fi

# kitty (terminal — main config; the kol-notes sticky loads kol-notes.conf
# directly via bin/notes-toggle, no symlink needed for it)
if [ -f "$DOT/kitty/kitty.conf" ]; then
  mkdir -p "$HOME/.config/kitty"
  ln -sf "$DOT/kitty/kitty.conf" "$HOME/.config/kitty/kitty.conf"
  ln -sf "$DOT/kitty/tab_bar.py" "$HOME/.config/kitty/tab_bar.py"
fi

# starship (prompt — single config file symlinked to the XDG path)
if [ -d "$DOT/starship" ]; then
  mkdir -p "$HOME/.config"
  ln -sf "$DOT/starship/starship.toml" "$HOME/.config/starship.toml"
fi

# sketchybar — ARCHIVED 2026-07-11 (config kept at _archive/sketchybar for reference).
# The [ -d ] guard below self-heals: dir is gone, block is skipped. Left in place so
# un-archiving is one `mv` away. Replacement is Übersicht + simple-bar (next block).
if [ -d "$DOT/sketchybar" ]; then
  mkdir -p "$HOME/.config"
  ln -sfn "$DOT/sketchybar" "$HOME/.config/sketchybar"
fi

# Übersicht (menu bar + desk widgets) — simple-bar settings + our own widgets.
# simple-bar itself is a git clone into the widgets folder (see docs/…/07-ubersicht.md).
UB_WIDGETS="$HOME/Library/Application Support/Übersicht/widgets"
if [ -d "$DOT/ubersicht" ]; then
  ln -sf "$DOT/ubersicht/simplebarrc" "$HOME/.simplebarrc"
  if [ -d "$UB_WIDGETS" ]; then
    # ONE widget, three panels (bookmarks · notes · reference) since 2026-08-14 —
    # they were three widgets that each had to guess the next one's height.
    ln -sfn "$DOT/ubersicht/kol-desk.widget" "$UB_WIDGETS/kol-desk.widget"
  fi
fi

# kol-theme (one-switch colorscheme selector) — seed the default on a fresh
# machine only; an existing pick is left alone.
if [ ! -e "$HOME/.config/kol-theme/current" ] && [ -x "$DOT/bin/kol-theme" ]; then
  "$DOT/bin/kol-theme" gruvbox
fi

# Finder Quick Actions (macos/services/*.workflow) — includes "Open in glow"
if [ -d "$DOT/macos/services" ]; then
  mkdir -p "$HOME/Library/Services"
  for wf in "$DOT/macos/services/"*.workflow; do
    [ -d "$wf" ] || continue
    ln -sfn "$wf" "$HOME/Library/Services/$(basename "$wf")"
  done
  /System/Library/CoreServices/pbs -flush 2>/dev/null || true
fi

# dot-sync launchd agent — auto-sync this repo every 30 min (bin/dot-sync.sh --auto)
# Copied, not symlinked: launchd is unreliable with symlinked plists on modern macOS.
if [ -f "$DOT/macos/launchd/com.kolkrabbi.dot-sync.plist" ]; then
  mkdir -p "$HOME/Library/LaunchAgents"
  cp "$DOT/macos/launchd/com.kolkrabbi.dot-sync.plist" "$HOME/Library/LaunchAgents/"
  launchctl bootout "gui/$(id -u)/com.kolkrabbi.dot-sync" 2>/dev/null || true
  launchctl bootstrap "gui/$(id -u)" "$HOME/Library/LaunchAgents/com.kolkrabbi.dot-sync.plist"
fi

# tg-inbox launchd agent — poll the Telegram capture bot every 2 min (bin/tg-inbox.sh)
# Copied, not symlinked (launchd dislikes symlinked plists). Needs ~/.secrets with the tokens.
if [ -f "$DOT/macos/launchd/com.kolkrabbi.tg-inbox.plist" ]; then
  mkdir -p "$HOME/Library/LaunchAgents"
  cp "$DOT/macos/launchd/com.kolkrabbi.tg-inbox.plist" "$HOME/Library/LaunchAgents/"
  launchctl bootout "gui/$(id -u)/com.kolkrabbi.tg-inbox" 2>/dev/null || true
  launchctl bootstrap "gui/$(id -u)" "$HOME/Library/LaunchAgents/com.kolkrabbi.tg-inbox.plist"
fi

# drive-index launchd agent — nightly per-drive file lists for `ff` (bin/drive-index).
# Copied, not symlinked. Harmless on a machine with no external drives.
if [ -f "$DOT/macos/launchd/com.kolkrabbi.drive-index.plist" ]; then
  mkdir -p "$HOME/Library/LaunchAgents"
  cp "$DOT/macos/launchd/com.kolkrabbi.drive-index.plist" "$HOME/Library/LaunchAgents/"
  launchctl bootout "gui/$(id -u)/com.kolkrabbi.drive-index" 2>/dev/null || true
  launchctl bootstrap "gui/$(id -u)" "$HOME/Library/LaunchAgents/com.kolkrabbi.drive-index.plist"
fi

# agent-drop launchd agent — QueueDirectories on ~/_inbox/agent: a dropped file
# starts one headless `claude -p` triage run (bin/agent-drop). Copied, not
# symlinked. NOT installed by default — headless runs cost money and this one is
# opt-in; uncomment the block or run it by hand. Spec:
# docs/operations/systems/headless-agents/
# if [ -f "$DOT/macos/launchd/com.kolkrabbi.agent-drop.plist" ]; then
#   mkdir -p "$HOME/Library/LaunchAgents" "$HOME/_inbox/agent/done"
#   cp "$DOT/macos/launchd/com.kolkrabbi.agent-drop.plist" "$HOME/Library/LaunchAgents/"
#   launchctl bootout "gui/$(id -u)/com.kolkrabbi.agent-drop" 2>/dev/null || true
#   launchctl bootstrap "gui/$(id -u)" "$HOME/Library/LaunchAgents/com.kolkrabbi.agent-drop.plist"
# fi

# mpd launchd agent — mount-guarded (only runs while the external library drive is
# mounted; KeepAlive→PathState). Copied, not symlinked (launchd dislikes symlinked plists).
if [ -f "$DOT/macos/launchd/com.kolkrabbi.mpd.plist" ]; then
  mkdir -p "$HOME/Library/LaunchAgents"
  cp "$DOT/macos/launchd/com.kolkrabbi.mpd.plist" "$HOME/Library/LaunchAgents/"
  launchctl bootout "gui/$(id -u)/com.kolkrabbi.mpd" 2>/dev/null || true
  launchctl bootstrap "gui/$(id -u)" "$HOME/Library/LaunchAgents/com.kolkrabbi.mpd.plist"
fi

# Terminal.app prefs — import (not symlink; Terminal is cfprefsd-cached). Close Terminal first.
if [ -f "$DOT/terminal/com.apple.Terminal.plist" ]; then
  defaults import com.apple.Terminal "$DOT/terminal/com.apple.Terminal.plist"
fi

# macOS defaults
[ -x "$DOT/macos/defaults.sh" ] && "$DOT/macos/defaults.sh"
