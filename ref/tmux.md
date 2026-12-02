# tmux — quick reference

Filter: `ref-tmux <word …>` · `[e]` = example · pfx = `C-b` (second prefix `§` · `§ §` types a literal §)

## popover popup llm

the prefix is `C-b` · esc backs out of an fzf picker · q leaves a pager ·
a raw shell or REPL needs `exit` or Ctrl-D · two = picker first, then pager

| keys    | does                                    | close     |
|---------|-----------------------------------------|-----------|
| pfx C-t | scratch shell popup (cwd)               | type exit |
| pfx C-y | yazi popup (cwd)                        | q         |
| pfx C-g | lazygit popup — see ref-git             | q         |
| pfx C-p | capture menu (clip-drop)                | esc       |
| pfx C-s | sesh session picker                     | esc       |
| pfx C-d | layout → window in current session      | esc       |
| pfx C-o | layout → its own session                | esc       |
| pfx C-b | bookmark picker                         | esc       |
| pfx C-w | app rule (aero-add) — see ref-desk      | esc       |
| pfx C-f | ref-card picker (ref-pick)              | esc · q   |
| pfx C-k | lobby queue (lobby) — see ref-lobby     | esc · q   |
| pfx C-e | file-find — any file, home + drives     | esc       |
| pfx C-u | doc-find — text in docs + cards         | esc       |
| pfx C-l | ask llm (llm-pick) — see ref-llm        | esc · q   |

## bookmark

| keys    | does                             |
|---------|----------------------------------|
| pfx C-b | bookmark picker (fzf)            |
| pfx B   | quick-add the current directory  |
| pfx A   | add a typed path/URL             |

## layout

| keys        | does                                        |
|-------------|---------------------------------------------|
| pfx C-d     | layout → window in current session          |
| pfx C-o     | layout → its own session                    |
| tmuxinator  | dashboards: home · stats · torrent          |
| pfx space   | cycle pane layouts — tap again: repeats     |
| pfx Alt-1–5 | preset: columns · rows · big-top · grid |

[e] — the saved layouts, `~/.config/tmuxinator/*.yml`:

```sh
tmuxinator list
tmuxinator start home
tmuxinator start stats
tmuxinator start torrent
```

## session

| keys    | does                            |
|---------|---------------------------------|
| pfx C-n | new named session               |
| pfx C-s | switch session (sesh)           |
| pfx O   | sessionx picker (fzf)           |
| pfx d   | detach (keeps running)          |
| pfx $   | rename session                  |

[e] — from any shell, no prefix involved:

```sh
tmux new -s stats
tmux ls
tmux attach -t stats
tmux kill-session -t stats
```

## window

| keys      | does                                  |
|-----------|---------------------------------------|
| pfx c     | new window (lands at the right end)   |
| pfx 1–9   | jump to window N                      |
| pfx n / p | next / previous                       |
| pfx N / P | move right / left (repeatable)        |
| pfx F / G | move to far start / end               |
| pfx ,     | rename                                |
| pfx &     | kill window                           |

## pane panel split resize zoom stack swap move join

| keys        | does                                 |
|-------------|--------------------------------------|
| pfx \|      | split left/right (same dir)          |
| pfx -       | split top/bottom (same dir)          |
| pfx h j k l | move between panes                   |
| pfx H J K L | resize                               |
| pfx z       | zoom toggle                          |
| pfx m / M   | tint / untint pane bg (marker)       |
| pfx +       | stack: tap pane # → move onto it     |
| pfx <       | join: pick window, pull it in below  |
| pfx >       | join: pick window, send pane to it   |
| pfx !       | break pane out to its own window     |
| pfx { / }   | swap prev / next — tap again: repeats|
| pfx q       | flash pane numbers — press to jump   |
| pfx x       | kill pane                            |
|             |                                      |
| **## layout** | rearrange ALL panes at once        |
| pfx space   | cycle layouts — tap again: repeats   |
| pfx E       | spread panes evenly (equal widths)   |
| pfx Alt-1–5 | preset: columns · rows · big-top · grid |

symbols are shifted keys — `>` is shift+`.` · `<` shift+`,` ·
`|` shift+`\` · `!` shift+`1` · `{ }` shift+`[ ]` · `+` shift+`=`

focus on 2–3 panes of many (`!` then `>`): `note-tmux focus`

## new create

every "make me another one" — pane · window · session

| keys    | does                                |
|---------|-------------------------------------|
| pfx \|  | new pane — split left/right         |
| pfx -   | new pane — split top/bottom         |
| pfx c   | new window (lands at the right end) |
| pfx C-n | new named session                   |
| pfx !   | break the pane out to a new window  |

## kill close exit

| keys        | does                              |
|-------------|-----------------------------------|
| pfx x       | kill pane                         |
| pfx &       | kill window                       |
| pfx d       | detach — the session keeps running |
| exit        | close the shell = close the pane  |
| tmux kill-session -t NAME | from any shell      |

## copy scroll search scrollback

`mode-keys vi` — the scrollback is a vim buffer you cannot edit

| keys    | does                             |
|---------|----------------------------------|
| pfx [   | copy/scroll mode (q exits)       |
| v       | begin selection (in copy mode)   |
| y       | copy to system clipboard         |
| / · ?   | search forward / backward        |
| n · N   | next / previous hit              |
| C-u C-d | half page up / down              |
| g · G   | top / bottom of the scrollback   |

## reload restart refresh config preview

| keys  | does                                  |
|-------|---------------------------------------|
| pfx r | reload tmux.conf — new binds go live  |
| pfx y | restart yazi in place — see ref-yazi  |
| pfx v | cycle md-preview mode — see ref-yazi  |

## harpoon

| keys  | does                            |
|-------|---------------------------------|
| pfx a | harpoon prefix, then…           |
| a     | add current session             |
| e     | edit the list                   |
| 1–4   | jump to bookmarked session N    |

## resurrect save restore

| keys    | does                                |
|---------|-------------------------------------|
| pfx S   | save all sessions (resurrect)       |
| pfx C-r | restore last save (continuum 15min) |

## claude

| keys  | does                                    |
|-------|-----------------------------------------|
| pfx g | humpty-grant 15m window (again=revoke)  |
| shell | humpty-grant [min] / off / status       |

## clipdrop

| keys    | does                                     |
|---------|------------------------------------------|
| pfx C-p | capture menu: file · drop · note · review |
| r x p   | (in yazi) rename · cut · paste           |
| q       | quit — file stays in ~/_inbox            |
| shell   | clip-drop.sh · --note · --review · --lobby |

----
doc: docs/documentation/01-shell-terminal/02-tmux.md
