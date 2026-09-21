# Session: rename popup vi keymap + router Wi-Fi diagnosis

**Date:** 2026-09-21
**Agent:** Claude (Opus 5 → Sonnet 5, iMac)
**Summary:** Fixed `prefix ,` being unable to delete the name it pre-fills (vi keymap inside `zsh -f`); answered a Ghostty-vs-kitty tmux question; read-only `/rosa` diagnosis of a Wi-Fi outage — the router's radio, not the Macs.

## Changes Made

### Files Modified
- `tmux/window-rename.zsh` — `bindkey -e` inserted before `vared`, with a two-line comment saying why. The popup runs `zsh -f` (skips `.zshrc`), but zsh still selects the **vi keymap when `$EDITOR` contains "vi"** (`nvim` does), and vi-insert backspace stops at the insert point — so the name pre-filled by the 2026-09-03 `vared` change sat behind it and could not be deleted.

### Features Added/Removed
- None.

## Current State

### Working
- After sourcing the script, `bindkey -lL main` reports `bindkey -A emacs main` (was `viins` with `EDITOR=nvim`, `emacs` with `EDITOR` unset — both measured).

### Known Issues
- The rename fix is **not tried by hand in kitty**; verified by keymap only.
- Why the MBP was unaffected is a **guess** (its tmux server probably has no `EDITOR` in its environment) — not checked there.
- **Router Wi-Fi is dead, nothing changed on the Mac:** en1 reports Connected at -41 dBm but 6 Mbps / MCS 0; pinging the router (192.168.1.1) via `ping -b en1` lost 10/10, via `ping -b en0` 0/10 at 0.8 ms. Whether other devices fail the same way, and the router's own log, are unread — that needs its admin login.
- Ghostty-vs-kitty tmux question answered (emulator differences; one shared, terminal-agnostic tmux config) — no change.

## Next Steps
1. Power-cycle the router, then `ping -b en1 -c 5 192.168.1.1` on the iMac — replies means fixed. If it recurs, read the router's log and check for a firmware auto-update or a WPA2/WPA3-mixed switch.
2. Retest `prefix ,` in kitty.
3. Carried from 2026-09-20: the umami-style metrics-subdomain check on `Tor-Grimsson/repo-mono` is still open.
