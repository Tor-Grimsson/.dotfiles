---
title: QLMarkdown
type: reference
status: active
updated: 2026-10-28
description: Quick Look extension that renders markdown in Finder — select a .md and press Space for the formatted page instead of raw text.
aliases:
  - qlmarkdown
tags:
  - domain/files
  - pattern/gui
  - integration/brew-cask
links:
  website: https://github.com/sbarex/QLMarkdown
  brew: https://formulae.brew.sh/cask/qlmarkdown
covers:
  - Previewing markdown in Finder with Quick Look
  - Turning the extension on
  - The qlmarkdown_cli renderer
related:
  - "[[02-yazi|Yazi]]"
  - "[[26-syntax-highlight|Syntax Highlight]]"
---

## Summary
Finder's Quick Look (Space) shows a `.md` as plain text. QLMarkdown adds an extension that renders it — headings, tables, code highlighting — the Finder twin of yazi's glow preview. Free, open source (sbarex).

| Command | Does | Needs |
|---|---|---|
| `brew install --cask qlmarkdown` | installs the app + the extension | Homebrew; in `brewfile-gui` |
| select a `.md`, press Space | rendered preview | the extension switched on |
| `qlmarkdown_cli file.md -o out.html` | renders one file to HTML from the shell | the cask (links the CLI) |

## Setup
1. Install: `brew install --cask qlmarkdown` (or let `brewfile-gui` do it).
2. Open **QLMarkdown** once from Applications — that registers the extension with macOS.
3. If Space still shows raw text: **System Settings → General → Login Items & Extensions → Quick Look** → switch QLMarkdown on.

## How to use
1. In Finder, select a `.md` file.
2. Press Space. Arrow keys step through the folder's files with the preview open.

Theme, code highlighting and extensions (tables, task lists, emoji) are set in the QLMarkdown app's window.

## Why installed
Reading a doc from Finder meant opening an editor. yazi already previews markdown through glow; this gives Finder the same.
