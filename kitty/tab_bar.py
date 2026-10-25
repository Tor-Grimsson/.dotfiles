# tab_bar.py — kitty `tab_bar_style custom`: each tab wrapped in the same
# ░▒▓ title ▓▒░ shade blocks as the p10k prompt heads.
# Symlinked to ~/.config/kitty/tab_bar.py by bootstrap.sh.
from kitty.tab_bar import as_rgb, draw_title


def draw_tab(draw_data, screen, tab, before, max_title_length, index, is_last, extra_data):
    # kitty sets the cursor to this tab's colours before calling us
    tab_fg, tab_bg = screen.cursor.fg, screen.cursor.bg
    bar_bg = as_rgb(int(draw_data.default_bg))

    screen.cursor.fg, screen.cursor.bg = tab_bg, bar_bg
    screen.draw('░▒▓')
    screen.cursor.fg, screen.cursor.bg = tab_fg, tab_bg
    screen.draw(' ')
    draw_title(draw_data, screen, tab, index, max_title_length)
    screen.draw(' ')
    screen.cursor.fg, screen.cursor.bg = tab_bg, bar_bg
    screen.draw('▓▒░')
    end = screen.cursor.x
    if not is_last:
        screen.draw(' ')
    return end
