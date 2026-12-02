# tmux — explainer notes

Filter: `note-tmux <word …>` · what the moves MEAN — keys live in `ref-tmux`.

## focus zoom panes — work on 2 or 3 of many

`pfx z` zooms ONE pane. To focus on a few, move them into a window of
their own: the window is the focus, the old one waits untouched.

| step | does                                 |
|------|--------------------------------------|
| 1    | on the first pane: `pfx !`           |
| 2    | `pfx 1–9` — back to the old window   |
| 3    | on each other pane: `pfx >` → pick it |
| 4    | `pfx 1–9` — jump to the focus window |

`!` breaks a pane out into a new window. `>` sends the current pane into
a window you pick. To undo, run it backwards: on each pane in the focus
window, `pfx >` and pick the old one. `pfx <` is the mirror — it pulls a
picked window in as a pane here.

----
doc: docs/documentation/01-shell-terminal/02-tmux.md
