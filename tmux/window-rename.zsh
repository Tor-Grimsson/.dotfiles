# window-rename.zsh — rename the current tmux window with the CURRENT name
# already in the input, editable. SOURCED, never executed:
#
#   zsh -fic 'source ~/.dotfiles/tmux/window-rename.zsh'
#
# `vared` is zle, and zle only exists in an INTERACTIVE shell — a script run by
# its shebang is not one, however it is invoked. `-f` skips .zshrc so the popup
# opens instantly; `-i` is what makes zle available; sourcing keeps the shell
# interactive, which running a script file would not.
#
# Why not bash's `read -e -i` prefill: macOS ships bash 3.2, where `-i` does not
# exist. This machine happens to carry brew's bash 5, but it is NOT in
# brewfile-cli, so the other machine may not — and the failure would be silent.
# /bin/zsh is on both by definition. Same class as the hardcoded-brew-prefix
# rule, ARCHITECTURE §1.
#
# Empty input cancels, matching the old behaviour; so do esc and C-c.
n=$(tmux display -p '#W')
# zsh -f still picks the vi keymap when $EDITOR contains "vi" (nvim), and vi-insert backspace
# stops at the insert point — the prefilled name is behind it. Force emacs.
bindkey -e
vared -p 'rename → ' n || return 0
[[ -n $n ]] && tmux rename-window -- "$n"
