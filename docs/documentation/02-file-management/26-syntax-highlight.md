---
title: Syntax Highlight
type: reference
status: active
updated: 2026-10-28
description: Quick Look extension that shows code files in Finder with syntax colours — select a .css, .js, .sh or similar and press Space.
aliases:
  - syntax-highlight
tags:
  - domain/files
  - pattern/gui
  - integration/brew-cask
links:
  website: https://github.com/sbarex/SourceCodeSyntaxHighlight
  brew: https://formulae.brew.sh/cask/syntax-highlight
covers:
  - Previewing code in Finder with Quick Look
  - Turning the extension on
  - The syntax_highlight_cli renderer
related:
  - "[[25-qlmarkdown|QLMarkdown]]"
  - "[[09-bat|bat]]"
---

## Summary
Finder's Quick Look (Space) shows code as flat text, or nothing for unknown extensions. Syntax Highlight adds an extension that colours it — the Finder twin of bat's preview in yazi and fzf. Free, open source, same author as [[25-qlmarkdown|QLMarkdown]] (sbarex).

| Command | Does | Needs |
|---|---|---|
| `brew install --cask syntax-highlight` | installs the app + the extension | Homebrew; in `brewfile-gui` |
| select a code file, press Space | highlighted preview | the extension switched on |
| `syntax_highlight_cli -o out/ file.css` | renders one file to HTML from the shell | the cask (links the CLI) |

## Setup
1. Install: `brew install --cask syntax-highlight` (or let `brewfile-gui` do it).
2. Open **Syntax Highlight** once from Applications — that registers the extension with macOS.
3. If Space still shows plain text: **System Settings → General → Login Items & Extensions → Quick Look** → switch Syntax Highlight on.

## How to use
1. In Finder, select a code file.
2. Press Space. Arrow keys step through the folder's files with the preview open.

Theme, font and which file types it handles are set in the Syntax Highlight app's window. Markdown stays with QLMarkdown.

## Why installed
Reading a stylesheet or script from Finder meant opening an editor. yazi already previews code through bat; this gives Finder the same.
