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

## kitty split window close

| keys          | does                                    |
|---------------|-----------------------------------------|
| (same map)    | kitty.conf mirrors ghostty, 29/7/26     |
| shift+enter   | newline in Claude Code (ESC+CR)         |
| ctrl+shift+f5 | reload config in a running window       |
| cmd+enter     | new split (kitty "window") — not tmux   |
| ctrl+shift+w  | close the focused split, or `exit`     |

## kitty tabs

| keys            | does                          |
|-----------------|-------------------------------|
| cmd+t           | new tab                       |
| cmd+w           | close tab                     |
| cmd+1 … cmd+9   | go to tab N                   |
| cmd+shift+[ ]   | previous / next tab           |
| ctrl+tab        | next tab (+shift = previous)  |
| ctrl+shift+. ,  | move tab right / left         |
| cmd+shift+i     | rename tab                    |

## kitty font spacing padding look

all in ~/.dotfiles/kitty/kitty.conf; line spacing needs a full quit (cmd+q)

| setting / keys               | does                                   |
|------------------------------|----------------------------------------|
| font_family MesloLGS NF      | the font                               |
| font_size 16.0               | the size                               |
| modify_font cell_height 120% | line spacing, text stays centred       |
| window_padding_width 10      | gap around the text, in pt             |
| tab_bar_style custom         | shade-block tabs (kitty/tab_bar.py)    |
| cmd+plus cmd+minus           | font bigger / smaller, this window     |
| cmd+0                        | font size back to the conf value       |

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
