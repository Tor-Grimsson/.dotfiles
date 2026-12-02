# popup — every floating box and the key that summons it

Filter: `ref-popup <word …>` · pfx = `C-b` · one card for every overlay on this
desk, whoever draws it. Depth lives on the tool's own card — this is the index.

## popup — closing one, and the gotcha

never open a popup from inside a popup — nested popups misbehave

| you press | what it does                       | where                 |
|-----------|------------------------------------|-----------------------|
| esc       | backs out of an fzf picker         | every picker below    |
| q         | leaves a pager or TUI              | yazi · lazygit · lobby |
| exit      | ends a raw shell — Ctrl-D too      | pfx C-t               |
| the chord | dismisses a desk sticky            | cmd-alt-n · cmd-alt-b |

## tmux — pickers and menus

| keys    | does                               | tool               |
|---------|------------------------------------|--------------------|
| pfx C-f | ref-card picker → section → read   | ref-pick           |
| pfx C-l | ask an llm                         | llm-pick           |
| pfx C-k | the lobby queue                    | bin/lobby          |
| pfx C-e | any file by name — home + drives   | file-find          |
| pfx C-u | text in my docs and cards          | doc-find           |
| pfx C-j | agent roster — jump to a session   | agent-pick         |
| pfx C-p | capture menu — clip · screenshot   | clip-drop.sh       |
| pfx C-w | add an aerospace app rule          | aero-add           |
| pfx C-b | bookmark picker — paths + URLs     | bookmark-open.sh   |
| pfx A   | add a typed path or URL            | bookmark-input.sh  |
| pfx C-s | session picker                     | sesh + fzf         |
| pfx O   | session picker, live preview       | tmux-sessionx      |
| pfx C-d | pane layout → this window          | pane-layout.sh     |
| pfx C-o | layout → its own session           | layout-picker.sh   |

doc: docs/documentation/18-tui-shell-layout/03-bookmarks.md

## tmux — full programs in a box

| keys    | does                               | tool    |
|---------|------------------------------------|---------|
| pfx C-t | scratch shell in the cwd           | zsh     |
| pfx C-y | file manager in the cwd            | yazi    |
| pfx C-g | git TUI in the cwd                 | lazygit |

## tmux — one-line prompts

| keys        | does                             | tool         |
|-------------|----------------------------------|--------------|
| pfx ,       | rename this window               | tmux         |
| right-click | same rename, from the status bar | tmux menu    |
| pfx a, e    | edit the harpoon session list    | tmux-harpoon |

## aerospace — desk stickies

real floating windows, not tmux popups — nvim in a dedicated Kitty, and the
same chord that opens one dismisses it

| keys      | does                             | tool             |
|-----------|----------------------------------|------------------|
| cmd-alt-n | notes sticky — desk-notes.md     | notes-toggle     |
| cmd-alt-b | bookmarks sticky — bookmarks.txt | bookmarks-toggle |

doc: docs/documentation/09-productivity-desktop/07-ubersicht.md
