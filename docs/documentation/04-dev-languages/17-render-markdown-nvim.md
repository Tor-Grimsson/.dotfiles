---
title: render-markdown.nvim
type: reference
status: active
updated: 2026-10-01
description: Neovim plugin that draws markdown inline in the buffer — headings, tables, callouts, checkboxes, code blocks — with no browser or preview window. Raw text returns on the cursor line. Lazy-loaded on markdown buffers; `<leader>mr` toggles it per buffer.
aliases:
  - render-markdown
tags:
  - domain/dev
  - pattern/tui
links:
  docs: https://github.com/MeanderingProgrammer/render-markdown.nvim
covers:
  - Installing and loading the plugin in the lazy.nvim config
  - What it renders and how it differs from the conceal setting
  - The toggle key and the :RenderMarkdown commands
related:
  - "[[03-neovim|Neovim]]"
  - "[[10-neovim-config|Neovim config (IDE setup)]]"
---

## Summary
`render-markdown.nvim` (MeanderingProgrammer) renders markdown **inside the buffer** using extmarks — headings get icons and background bars, tables get real borders, `> [!NOTE]` callouts and `- [ ]` checkboxes become icons, code blocks get a background and language label. Nothing opens in a browser. It is the most commonly installed markdown renderer (LazyVim's markdown extra ships it); `markview.nvim` is the near-equivalent alternative.

Feature list is from the project's docs and community write-ups; only the install, load and toggle below were checked on this machine (2026-10-01).

## Dependencies

| Needs | Why | Here |
| --- | --- | --- |
| `nvim-treesitter` + `markdown`, `markdown_inline` parsers | finds the nodes to draw | already in `treesitter.lua` |
| `nvim-web-devicons` | icons on headings/code blocks | already a dependency of telescope/oil |
| A Nerd Font | the glyphs | installed |

## Setup

One lazy.nvim spec, `nvim/lua/grim/plugins/render-markdown.lua`: `ft = "markdown"`, default `opts = {}`. Installed with `:Lazy install`; the commit is pinned in `nvim/lazy-lock.json`. It loads only when a markdown buffer opens.

## Commands

| Key / command | Does |
| --- | --- |
| `<leader>mr` | toggle rendering on **this buffer** (`:RenderMarkdown buf_toggle`) |
| `:RenderMarkdown toggle` | toggle globally |
| `:RenderMarkdown enable` / `disable` | force on / off globally |

Existing markdown keys are unchanged: `<leader>md` markdown mode · `<leader>mm` conceal · `<leader>mp` prettier.

## Why installed
The nvim config had only text-level conceal (`conceallevel = 2` in `after/ftplugin/markdown.lua`) — it hides `**` and link syntax but draws nothing. Docs, ref cards and session logs are all markdown read in nvim; rendering makes tables and callouts readable without leaving the editor.

## Biggest win
Rendering stays on while you edit, and the line under the cursor shows raw text — so you read rendered, edit raw, with no mode switch.

## Gotchas

- **Defaults only.** `opts = {}` — no per-element tuning yet. Tune in `render-markdown.lua` if a heading or table style bothers you.
- **Strikethrough** (`~~text~~`) comes from the colorscheme's `@markup.strikethrough` highlight, not from this plugin's own config; whether the current colorscheme sets it is **not verified**.
- **Conceal overlap:** `<leader>mm` (conceallevel) and the plugin both affect how markup looks; if a buffer looks half-hidden, toggle one off.
- **Render ≠ real text.** Tables and callouts are drawn over the raw characters — alignment edits are still on the raw text.
