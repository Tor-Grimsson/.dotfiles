# yazi — quick reference

Filter: `ref-yazi <word …>` · `[e]` = example · the daily-driver file manager · vi grammar

## keys — ops rename delete trash paste

vi grammar · daily driver

| keys      | does                                 |
|-----------|--------------------------------------|
| o · O     | open (default app) · open with…      |
| Enter     | smart-enter: dir / file              |
| y · x     | yank = COPY · cut = MOVE             |
| p · P     | paste · paste-overwrite              |
| y then p  | duplicate (paste in same dir)        |
| Y · X     | cancel the yank/cut mark             |
| d · D     | trash / delete permanently           |
| a · A     | create file (`/` = folder) · bulk    |
| r         | rename (cursor before extension)     |
| - · _     | symlink yanked: absolute / relative  |

[e] — hovering `~/dev/projects`, press `a` then type:

```sh
a kol-new-app/          # trailing / = a FOLDER
a notes/2026/draft/     # nested — all three levels made
a README.md             # no slash = a FILE
```

## keys — select

| keys      | does                                 |
|-----------|--------------------------------------|
| Space     | toggle selection                     |
| C-a · C-r | select all / invert                  |
| v · V     | visual: add / remove                 |
| Esc       | clear / exit visual                  |

## keys — nav bookmark jump

| keys        | does                                        |
|-------------|---------------------------------------------|
| h · l       | parent / enter dir                          |
| H · L       | history back / forward                      |
| gg · G      | top / bottom                                |
| z · Z       | jump via fzf / via zoxide                   |
| gh gd gc    | go: home · Downloads · .config              |
| gD g. gt gp | go: Desktop · dotfiles · _temp · dev-projects |
| gf          | follow the hovered symlink                  |

## keys — copy path filename

| keys | does                                 |
|------|--------------------------------------|
| cc   | copy full path                       |
| cd   | copy directory path                  |
| cf   | copy filename                        |
| cn   | copy filename, no extension          |

## keys — find search filter

| keys  | does                                |
|-------|-------------------------------------|
| f     | filter list (live)                  |
| / · ? | find next / previous by name        |
| s · S | search by name (fd) / content (rg)  |

## keys — view preview sort hidden

| keys     | does                                  |
|----------|---------------------------------------|
| .        | toggle hidden files                   |
| Tab      | spot — metadata/preview popup         |
| C-y      | Quick Look                            |
| M        | markdown fullscreen (mdcat)           |
| T        | maximize / restore preview            |
| ,m ,s ,a | sort: mtime · size · alpha (,d reset) |

## keys — tabs

| keys    | does                                |
|---------|-------------------------------------|
| tt · tr | new tab · rename tab                |
| 1 … 9   | switch to tab N                     |
| [ · ]   | previous / next tab                 |

## keys — quit shell help

| keys   | does                                 |
|--------|--------------------------------------|
| ; · :  | shell command (`: ` blocks)          |
| ~ · F1 | help (full keymap)                   |
| q · Q  | quit / quit without cwd-file         |

----
doc: docs/documentation/02-file-management/02-yazi.md

## yazi — reload restart refresh after a config edit

yazi has NO hot-reload · the process itself must restart

| keys / cmd | does                                 |
|------------|--------------------------------------|
| prefix y   | restart in place, same dir           |
| q then y . | the same thing, by hand              |
| prefix C-y | the popup — close and reopen instead |
| prefix r   | needed FIRST if prefix y is missing  |

Edits to `yazi.toml` or `keymap.toml` need this.
The `prefix v` preview mode does NOT — it is read per render.

----
doc: docs/documentation/02-file-management/02-yazi.md

## md-preview — yazi markdown-preview modes

`bin/md-preview` · frontmatter is visible or not

| keys / cmd | does                                 |
|------------|--------------------------------------|
| **## switch** |                                   |
| prefix v   | cycle mode, reports it in status bar |
| md:MODE    | yazi's own bar, on a hovered .md only |
|            | move cursor off the file + back      |
|            | to redraw a running yazi             |
|            |                                       |
| **## modes** |                                    |
| full       | frontmatter block + mdcat (default)  |
| mdcat      | plain mdcat, frontmatter hidden      |
| glow       | plain glow, ref-card styling         |
|            |                                       |
| **## cmd** |                                      |
| md-preview --mode  | print current mode           |
| md-preview --cycle | switch, print the new one    |
| MD_PREVIEW_STATE   | override the mode state file |
|                    |                               |
| **## scroll** | |
| J · K      | seek the preview down / up 5 lines   |
| side to side | no such thing — yazi has none      |
|            |                                       |
| **## full screen** | |
| O → md-preview | the SAME mode, in a pager        |
| ← · →      | less scrolls sideways — tables fit    |
| q          | back to yazi                          |

Mode persists in `~/.cache/md-preview.mode`, read per render.

----
doc: docs/documentation/02-file-management/02-yazi.md
