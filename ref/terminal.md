# terminal — quick reference

Filter: `ref-terminal <word …>` · `[e]` = example · ghostty (daily) · kitty (mirror + stickies)

## ghostty

| keys        | does                                       |
|-------------|--------------------------------------------|
| cmd+← cmd+→ | line start / end (← = C-a ×2, harmless repeat) |
| cmd+delete  | kill line back (C-u)                       |
| opt+delete  | delete word back                           |
| opt+← opt+→ | word back / forward                        |
| cmd+shift+, | reload config                              |

## kitty

| keys          | does                                    |
|---------------|-----------------------------------------|
| (same map)    | kitty.conf mirrors ghostty, 29/7/26     |
| shift+enter   | newline in Claude Code (ESC+CR)         |
| ctrl+shift+f5 | reload config in a running window       |

## config edit reload restart

both configs live in the repo · ~/.config holds symlinks to them

| keys / path                  | does                                 |
|------------------------------|--------------------------------------|
| cmd+shift+,                  | ghostty: reload config, live         |
| ctrl+shift+f5                | kitty: reload config, live           |
| ~/.dotfiles/ghostty/config   | ghostty conf — edit THIS one         |
| ~/.dotfiles/kitty/kitty.conf | kitty conf — edit THIS one           |
| ~/.config/ghostty/config     | symlink → the repo file              |
| ~/.config/kitty/kitty.conf   | symlink → the repo file              |
| current-theme.conf           | kol-theme writes it — see ref-system |
| restart                      | quit the app if a reload won't take  |

[e] — as typed:

```sh
nvim ~/.dotfiles/ghostty/config
nvim ~/.dotfiles/kitty/kitty.conf
ls -l ~/.config/ghostty/config
ls -l ~/.config/kitty/kitty.conf
```

----
doc: docs/documentation/01-shell-terminal/26-ghostty.md
