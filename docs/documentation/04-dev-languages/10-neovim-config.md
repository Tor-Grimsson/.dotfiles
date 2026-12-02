---
title: Neovim config (IDE setup)
type: guide
status: active
updated: 2026-07-02
audience: internal
description: The full lazy.nvim-based Neovim IDE config in this repo — structure, plugin roster, and keybindings. A replication of josean-dev's setup under the `grim` namespace, tracked at nvim/ and symlinked to ~/.config/nvim.
aliases:
  - nvim-config
  - neovim-setup
  - grim-nvim
tags:
  - domain/dev/editor
  - pattern/tui
related:
  - "[[01-cli-cheatsheet|CLI cheatsheet]]"
  - "[[11-neovim-cheatsheet|Neovim cheatsheet (beginner)]]"
  - "[[03-neovim|Neovim]]"
  - "[[02-visual-studio-code|VS Code]]"
  - "[[02-yazi|yazi]]"
---

# Neovim config (IDE setup)

## Purpose

Turns [[03-neovim|Neovim]] from a quick-edit tool into a full terminal IDE: LSP completion and diagnostics, fuzzy finding, Tree-sitter syntax, formatting/linting on save, a file tree, and git integration — all on `lazy.nvim`, one plugin per file. It's a replication of [josean-dev's config](https://github.com/josean-dev/dev-environment-files) (the YouTube setup), copied verbatim except the lua namespace was renamed `josean` → **`grim`**.

The config is tracked at `nvim/` in this repo and `~/.config/nvim` is a whole-directory symlink to it (`bootstrap.sh`), so edits to either side are the same files.

## Prerequisites

- **Neovim ≥ 0.11** — the LSP layer uses the native `vim.lsp.enable` + `after/lsp/` style (this machine runs 0.12.2). See [[03-neovim|Neovim]].
- **node + npm** — most LSP servers mason installs are node-based (ts_ls, html, cssls, tailwindcss, svelte, graphql, emmet_ls, prismals, eslint, pyright).
- **git + a C compiler + `make`** — lazy.nvim clones itself on first run; `telescope-fzf-native` compiles via `make`.
- **A Nerd Font** in the terminal for the icons — see [[documentation/10-fonts/INDEX|Fonts]].

## First launch

Open `nvim`. On the very first start:

1. `lazy.nvim` clones itself (the bootstrap block in `lua/grim/lazy.lua`) and installs every plugin.
2. **mason** auto-installs the LSP servers, formatters, and linters listed in `lua/grim/plugins/lsp/mason.lua`.
3. `telescope-fzf-native` builds, and the python tools (black/isort/pylint) install into mason's own env.

Expect noise — errors and a half-drawn UI — while downloads finish. **Quit and reopen once** and it's clean. The mason tools live in `~/.local/share/nvim/mason/`, outside the repo (not tracked). Check state with `:Lazy` and `:Mason`.

## Layout

```
nvim/
├── init.lua                     -- loads grim.core, grim.lazy, grim.lsp
├── lazy-lock.json               -- pinned plugin versions (synced across machines)
├── .stylua.toml                 -- lua formatter config
├── after/
│   ├── ftplugin/markdown.lua    -- per-filetype prose settings (wrap/conceal/textwidth)
│   ├── lsp/*.lua                -- per-server overrides (eslint, svelte, graphql, emmet_ls)
│   └── queries/ecma/            -- custom Tree-sitter textobjects
└── lua/grim/
    ├── core/
    │   ├── options.lua          -- vim.opt settings (no plugins)
    │   └── keymaps.lua          -- non-plugin keybinds
    ├── lazy.lua                 -- bootstraps lazy.nvim, imports plugins/ + plugins/lsp/
    ├── lsp.lua                  -- LspAttach keymaps + diagnostic signs
    └── plugins/                 -- one file per plugin; lazy auto-imports the folder
        ├── lsp/{lsp,mason}.lua
        └── <plugin>.lua ×30
```

`init.lua` is a three-line loader; the namespace folder (`lua/grim/`) keeps these modules from colliding with plugin module names.

## Filetype overrides (`after/ftplugin/`)

`core/options.lua` sets editor-wide defaults (notably `wrap = false`). Per-filetype
tweaks live in `after/ftplugin/<ft>.lua` — Neovim sources these automatically when a
buffer of that filetype opens, *after* the globals, so they win without any autocmd.
Use `vim.opt_local` (not `vim.opt`) so the change stays scoped to that buffer.

- **`markdown.lua`** — prose mode for `.md`: `wrap = true` (re-enables soft wrap that
  the global turns off), `conceallevel = 2` (hides `**`/`_`/link markup), `textwidth = 80`
  (hard-wrap column), plus **`<leader>md`** to flip conceal 2 ↔ 0 per buffer. This is the
  only filetype override so far; add a sibling file to cover another (e.g. `gitcommit.lua`).

### The trigger is the filetype — not the filename, and not saving

An `after/ftplugin/<ft>.lua` runs on the **`FileType` event**. Saving has nothing to do with it, and neither does the file having a name. Measured 2026-07-31:

| buffer | `filetype` | `wrap` |
|---|---|---|
| fresh `:enew` notepad | `""` | `false` — gets **none** of the prose settings |
| same buffer after `:set ft=markdown` | `markdown` | `true`, `conceallevel=2`, `textwidth=80` |

So a scratch notepad isn't excluded because it's unsaved — it's excluded because nothing has told nvim what it is. **`<leader>md`** (`core/keymaps.lua`) sets the filetype on the current buffer and the whole ftplugin fires at once, unnamed and unsaved.

`md` **can't** live in `after/ftplugin/markdown.lua`: that file only loads *once the filetype is already markdown*. Chicken-and-egg — so the pair splits by where each has to work:

| key | lives in | because |
|---|---|---|
| `<leader>md` — markdown **on** | `core/keymaps.lua` | must fire on a buffer that is *not* markdown yet |
| `<leader>mm` — **conceal** toggle | `after/ftplugin/markdown.lua` | only meaningful once markdown is on |
| `<leader>mp` — **prettier** | `plugins/formatting.lua` | conform owns it, all filetypes |

The letters no longer spell a clean per-word mnemonic — **m**ark**d**own still holds, `mp` still holds, but conceal has moved twice: `md` until 2026-07-31 (which forced markdown-mode onto a meaningless `mm`) → `mc` from 2026-07-31 → **`mm` again from 2026-08-02** (user call — `mc` is free).

**This is the same trick `$EDITOR` handoffs use.** Tools that open your editor for a message — git's `COMMIT_EDITMSG`, and Claude Code's compose-in-editor — write a **real temp file with a real extension** and open the editor on that. There's no hidden autosave system; the extension just lets normal filetype detection do the work. If you want a scratch note to behave like markdown *and* survive a crash, give it a name (`~/_inbox/x.md`) so swapfile and undofile have something to key on — see § Crash safety.

### Markdown tooling — what is and isn't installed

Evicted verbatim from `ref/nvim.md` § *Markdown — md prose* in the 2026-08-14 ref
audit — a ref card carries keybinds, not the reasoning behind them. The first
paragraph restates § *The trigger is the filetype* above; kept here so nothing
was lost in the move.

> the trigger is the FILETYPE, not the filename and not saving. A `:enew`
> notepad has ft="" so it gets nothing — `<leader>`md sets it and the whole
> ftplugin fires at once, unsaved. Same trick $EDITOR handoffs use: they mint
> a temp file WITH a .md extension so detection does it for them.

> treesitter parses it (markdown + markdown_inline). No md LSP (no marksman
> in mason) and no render/preview plugin — conceal is the whole prose view.

## Crash safety — swapfile + undofile

**Changed 2026-07-31 after a real loss.** `swapfile` was `false` and `undofile` was
never set, so a tmux crash took unsaved buffer text with it and **nothing was
recoverable** — no swap, no undo file, and tmux-resurrect was saving layout only.

| option | value | what it saves you from |
|---|---|---|
| `swapfile` | `true` | a crash with **never-saved** text in the buffer. nvim writes the swap every ~200 chars / 4s; reopening the file then offers **RECOVER**, and `nvim -r` lists orphan swaps in `~/.local/state/nvim/swap/` |
| `undofile` | `true` | undo history dying at `:q`. Reopen days later and `u` still walks back past the last save. Stored in `~/.local/state/nvim/undo/` |
| `updatetime` | `250` | tightens the idle write; also drives `CursorHold` (gitsigns / LSP hover) |

`undofile` does **not** rescue a never-saved buffer — there is no file to key the undo
history to. That is exactly why both are on: `swapfile` covers the unsaved case,
`undofile` covers the saved-but-reverted case. Sibling fix in `tmux/.tmux.conf`:
`@resurrect-capture-pane-contents 'on'`, so a restored session brings its pane text back
instead of empty panes.

**Recovery drill:** `nvim -r` (list orphan swaps) → `nvim -r <file>` (recover one) →
compare with `:earlier`/`:later`, then `:w` and delete the `.swp`.

### Reading what `nvim -r` prints

Evicted verbatim from `ref/recovery.md` § *nvim — unsaved text after a crash* in
the 2026-08-14 ref audit — the card keeps the three commands, the explanation of
the output lives here. `nvim -r` prints one block per swap:

```
2.    %Users%kolkrabbi%.dotfiles.swo
          owned by: kolkrabbi   dated: Tue Aug 04 17:09:05 2026
         file name: [No Name]
          modified: YES
        process ID: 39480
```

Three lines decide whether it is worth anything:

```
modified:    YES = unsaved text is in it. NO = nothing to get.
file name:   a real path = that file. [No Name] = a scratch
             buffer that was never saved anywhere.
process ID:  "(still running)" = another nvim has it open NOW,
             do NOT recover. No such note = it crashed, take it.
```

Type the number. nvim opens the text in a buffer that is **still unsaved** —
`:w ~/somewhere.md` or you lose it again on quit.

nvim 0.10+ skips the ATTENTION prompt while the owning process is alive,
so seeing that prompt at all means a real crash.

## Plugin roster

| Function | Plugin(s) |
|---|---|
| Plugin manager | `lazy.nvim` |
| Colorscheme | `gruvbox-material` (sainnhe, `foreground = "original"` → classic Gruvbox palette, medium bg) — active; `catppuccin` (mocha, darkened), `tokyonight` (folke, `night` + josean's "coolnight" navy override), `dracula`, `shades-of-purple` kept as disabled specs to flip |
| File explorer | `neo-tree` (replaced `nvim-tree` 2026-11-14) |
| Fuzzy finder | `telescope` + `telescope-fzf-native` + `plenary` |
| LSP | `nvim-lspconfig`, `mason`, `mason-lspconfig`, `mason-tool-installer` |
| Completion | `nvim-cmp` + `LuaSnip` + `friendly-snippets` + buffer/path sources + `lspkind` |
| Syntax | `nvim-treesitter`, `treesitter-text-objects`, `nvim-ts-autotag` |
| Formatting | `conform.nvim` — prettier (web), stylua (lua), isort+black (python); **format on save** |
| Linting | `nvim-lint` — pylint (python); lints on save / leave-insert |
| Git | `gitsigns` (gutter + hunk ops), `lazygit` (full TUI) |
| UI | `lualine` (statusline), `tabby` (tab line styled like the tmux window list, colours from the kol-theme tmux.conf; replaced `bufferline` 2026-11-14), `alpha` (dashboard), `dressing`, `indent-blankline` |
| Editing | `autopairs`, `nvim-surround`, `substitute`, `flash` (jump motions), `vim-maximizer`, `todo-comments`, `trouble` |
| Navigation | `vim-tmux-navigator` (Ctrl-h/j/k/l across splits + tmux panes), `auto-session`, `yazi.nvim` (`<leader>fy` — floating [[02-yazi|yazi]] at the current file) |
| Disabled | `which-key`, `ai` (ChatGPT) — present but fully commented out (no-op placeholders) |

## Keybindings

**Leader is `Space`.** **`<leader>fk`** searches every keybind via Telescope. (**which-key** is present in the plugin roster but fully commented out — no popup menu on leader-wait; `<leader>fk` is the actual way to discover keys.)

### Core & windows
| Key | Action |
|---|---|
| `jk` | exit insert mode |
| `<leader>nh` | clear search highlight |
| `<leader>+` / `<leader>-` | increment / decrement number |
| `<leader>sv` `sh` `se` `sx` | split vertical / horizontal / equalize / close |
| `<leader>sm` | maximize / restore a split |
| `<leader>to` `tx` `tn` `tp` `tf` | tab new / close / next / prev / current-buffer-in-new-tab |
| `Ctrl-h/j/k/l` | move between splits (and tmux panes) |
| `Alt-←` / `Alt-→` | word back / forward — **in insert mode too**, hopping to NORMAL |
| `<leader>md` | **markdown mode on this buffer** — works on an unnamed scratch buffer |
| `<leader>mm` | markdown only: toggle conceal (raw markup ⇄ concealed prose) |
| `<leader>mp` | format with prettier (conform, normal + visual) |

> **Why the Alt-arrows are mapped in insert mode as well** (fixed 2026-07-31) — `core/keymaps.lua`
> mapped `<M-Left>`/`<M-Right>`/`<M-b>`/`<M-f>` in **normal** mode only. In insert, Ghostty's
> `macos-option-as-alt = true` sends the raw `Esc`-prefixed pair, so Alt-← became `Esc`+`b`
> (correct by accident) while Alt-→ became `Esc`+`f` — and **flash.nvim owns `f`**, so it dimmed
> the buffer and sat waiting for a target character. Both are now explicit insert-mode maps that
> exit to normal deliberately. Full modal picture across nvim/zsh/claude/tmux/yazi: `ref-vim`.

### Files & search
| Key | Action |
|---|---|
| `<leader>ee` `ef` `ec` `er` | file tree: toggle / reveal current file / collapse / refresh |
| `<leader>ff` | find files |
| `<leader>fs` | live grep (search contents) |
| `<leader>fc` | grep word under cursor |
| `<leader>fr` | recent files |
| `<leader>ft` | find todos |
| `<leader>fy` | open [[02-yazi|yazi]] at the current file (yazi.nvim, floating) |

### Code intelligence (LSP — active once mason finishes)
| Key | Action |
|---|---|
| `gd` `gD` `gR` `gi` `gt` | definition / declaration / references / implementations / type defs |
| `K` | hover docs |
| `<leader>ca` | code action |
| `<leader>rn` | rename symbol |
| `<leader>d` / `<leader>D` | line / buffer diagnostics |
| `[d` / `]d` | previous / next diagnostic |
| `<leader>rs` | restart LSP |

### Completion (insert mode)
`Ctrl-Space` trigger · `Ctrl-j` / `Ctrl-k` next / prev · `CR` confirm · `Ctrl-e` abort · `Ctrl-b` / `Ctrl-f` scroll docs.

### Format & lint
`<leader>mp` format file / selection (also runs on save) · `<leader>l` trigger lint.

### Git
| Key | Action |
|---|---|
| `]h` / `[h` | next / prev hunk |
| `<leader>hs` `hr` | stage / reset hunk (works in visual range too) |
| `<leader>hS` `hR` `hu` | stage buffer / reset buffer / undo stage |
| `<leader>hp` `hb` `hB` | preview hunk / blame line / toggle line blame |
| `<leader>hd` `hD` | diff this / diff against `~` |
| `<leader>lg` | open LazyGit (full TUI) |

### Diagnostics list & substitute
- Trouble: `<leader>xw` workspace · `<leader>xd` document · `<leader>xq` quickfix · `<leader>xl` loclist · `<leader>xt` todos.
- Substitute (replace text object with the yank register): `<leader>r{motion}` · `<leader>rr` line · `<leader>R` to end of line · `<leader>r` in visual mode.

## Adding / removing a plugin

- **Add:** drop a new file in `lua/grim/plugins/<name>.lua` that `return`s a lazy spec. lazy auto-imports the folder (`{ import = "grim.plugins" }` in `lazy.lua`), so there's nothing to register — restart nvim, lazy installs it.
- **Remove:** delete the file, then `:Lazy clean`.
- **LSP servers / tools:** edit the `ensure_installed` lists in `plugins/lsp/mason.lua`, restart; or add ad-hoc from the `:Mason` UI.

## Theme

**gruvbox-material** (sainnhe), configured in `plugins/colorscheme.lua` with `foreground = "original"` (the classic Gruvbox palette rather than the softer "material" one) and `background = "medium"` (`#282828`) — matching the Gruvbox Dark terminal theme across Ghostty/tmux/yazi/starship. The statusline (`plugins/lualine.lua`) uses `theme = "auto"`, so it follows whatever colorscheme is active — no per-theme edit needed.

`colorscheme.lua` holds five specs; only the `enabled` one loads (all but the active carry `enabled = false`). To switch theme, move the `enabled = false` onto the current one and drop it from another — parked: `catppuccin` (mocha, darkened), `tokyonight` (`night` + josean's "coolnight" navy), `dracula`, `shades-of-purple`.

## Cross-machine

`lazy-lock.json` pins exact plugin commits, so committing it makes the [[03-neovim|Neovim]] setup reproduce identically on the MBP via dot-sync. No hardcoded paths anywhere — `stdpath` everywhere — so it's cross-arch clean; the compiled bits (`fzf-native`, mason tools) rebuild per machine on first launch.

## Source

[josean-dev/dev-environment-files](https://github.com/josean-dev/dev-environment-files) `.config/nvim`, replicated 2026-06-13. Only change from upstream: the `josean` lua namespace renamed to `grim` (in `init.lua`, `lazy.lua`, `core/init.lua`). To follow along with josean's videos, mentally swap `josean` → `grim` in any `require(...)` path.
