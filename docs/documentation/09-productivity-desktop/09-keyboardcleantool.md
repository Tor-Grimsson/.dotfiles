---
title: KeyboardCleanTool
type: reference
status: active
updated: 2026-10-15
description: Free one-button app that blocks all keyboard and Touch Bar input so a laptop keyboard can be wiped clean.
aliases:
  - keyboardcleantool
tags:
  - domain/productivity
  - pattern/gui
  - integration/brew-cask
links:
  website: https://folivora.ai/keyboardcleantool
  brew: https://formulae.brew.sh/cask/keyboardcleantool
covers:
  - Locking the keyboard and Touch Bar for cleaning
  - Unlocking again
related:
  - "[[04-stats|Stats]]"
---

## Summary
Locks the keyboard and Touch Bar with one click, so you can wipe a laptop's keys without typing into anything. Free, from folivora (the BetterTouchTool makers).

| Command | Does | Needs |
|---|---|---|
| `brew install --cask keyboardcleantool` | installs the app | Homebrew; in `brewfile-gui` |

## Setup
1. Install: `brew install --cask keyboardcleantool` (or let `brewfile-gui` do it).
2. First launch: grant **Accessibility** when macOS asks — without it the lock can't block keys.

## How to use
1. Open **KeyboardCleanTool** (Raycast or Spotlight).
2. Click the big button — keyboard and Touch Bar are now blocked.
3. Clean.
4. Click the button again to unlock. **The trackpad keeps working**, which is how you get back.

## Why installed
Cleaning a laptop keyboard while it's on means typing garbage into whatever has focus. Shutting down for a wipe is slower than a click.
