# explorer — quick reference

Filter: `ref-explorer <word …>` · `[e]` = example · broot · the trial survey · the nvim explorers point home
yazi has its own card — `ref-yazi`

## broot

verbs need the `:` (or Space) prefix — bare letters go to the search input

| keys      | does                                  |
|-----------|---------------------------------------|
| b         | launch (cd-on-quit wrapper)           |
| :pp       | print path and quit                   |
| :e        | edit in $EDITOR (nvim), back on quit  |
| Enter     | macOS open (md lands in TextEdit)     |
| ?         | help — lists verbs (prefix-less)      |

----
doc: docs/documentation/02-file-management/INDEX.md

## trial — the seven

seven installed 2026-08-01 · mouse on in all seven · one section each below

| keys   | does                                     |
|--------|------------------------------------------|
| vifm   | vi grammar · panes · tree views          |
| mc     | dual-pane commander · 39 skins           |
| xplr   | Lua-defined layouts · Rust               |
| ranger | the original miller columns · Python     |
| spf    | superfile · live panel count · Go        |
| lf     | fastest cold start · one Go binary       |
| nnn    | smallest · ~35KB of C                    |

----
doc: docs/operations/08-research/01-tui-file-managers.md

## vifm

vi grammar · vifmrc is a .vimrc dialect

| keys        | does                                       |
|-------------|--------------------------------------------|
| :only       | one pane — set at startup here             |
| :vsplit     | second pane · :split stacks instead        |
| `Ctrl+W x`  | exchange panes · Tab flips focus           |
| :t2 · :t1   | tree at depth 2 · depth 1                  |
| :tree       | UNBOUNDED — walks the subtree, slow        |
| :rename     | edit names in $EDITOR, :w applies          |
| gh          | leave tree view from any level             |

## mc

dual-pane commander · 39 skins

| keys        | does                                       |
|-------------|--------------------------------------------|
| `Alt+,`     | flip split vertical / horizontal           |
| `Alt+T`     | cycle listing mode on this panel           |
| `Ctrl+U`    | swap the two panels                        |
| F5 · F6     | copy · move to the other panel             |
| `Ctrl+O`    | drop to the shell, same key returns        |

## xplr

Lua-defined layouts · Rust

| keys        | does                                       |
|-------------|--------------------------------------------|
| Space       | add to the selection — SURVIVES a cd       |
| `Ctrl+A`    | select all · `Ctrl+U` clear                |
| `Ctrl+C`    | copy the selection list out                |

## ranger

the original miller columns · Python

| keys        | does                                       |
|-------------|--------------------------------------------|
| :set viewmode multipane | tabs side by side              |
| gn · gt     | new tab · next tab                         |
| zm          | toggle mouse · S drops to a shell          |

## superfile spf

live panel count · Go

| keys        | does                                       |
|-------------|--------------------------------------------|
| n · w       | open another panel · close it              |
| p · m · s   | process bar · metadata · sidebar           |
| :  ·  /     | built-in command line · search             |

## lf

fastest cold start · one Go binary

| keys        | does                                       |
|-------------|--------------------------------------------|
| lf/lfrc     | the config — ratios only, no view modes    |

## nnn

smallest · ~35KB of C

| keys        | does                                       |
|-------------|--------------------------------------------|
| 1 … 4       | switch context (its version of tabs)       |
| NNN_COLORS  | the whole config, set in .zshrc            |

## yazi

| keys | does                                       |
|------|--------------------------------------------|
| y    | launch — cd-on-quit wrapper (.zshrc)       |
| card | `ref-yazi` — the daily driver, own card    |
| nvim | `<leader>`fy — yazi at the current file    |

## oil

| keys | does                                       |
|------|--------------------------------------------|
| -    | folder as editable text · :w applies       |
| card | `ref-nvim plugins` — it is an nvim plugin  |

## tree

| keys | does                                       |
|------|--------------------------------------------|
| `<leader>`ee · ef | nvim-tree · tree at current file |
| `<leader>`ec · er | collapse · refresh               |
| vifm | :t2 · :t1 · :tree — tree views in vifm     |

## in nvim

| keys | does                                       |
|------|--------------------------------------------|
| tree · oil · yazi | live in ref-nvim — `ref-nvim plugins` |
