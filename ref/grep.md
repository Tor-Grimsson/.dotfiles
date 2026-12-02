# grep — quick reference

Filter: `ref-grep <word …>` · `[e]` = example · your `grep` = **ugrep** (aliased); `rg` also installed

## search — find text in files

the front door · text lives in `grep` / `rg` · a FILENAME lives in `fd`

| keys        | does                                  |
|-------------|---------------------------------------|
| text        | grep -rn "WORD" PATH                  |
| ignore case | grep -rni "WORD" PATH                 |
| files only  | grep -rl "WORD" PATH                  |
| faster      | rg "WORD" PATH — `ref-grep rg`        |
| a filename  | fd NAME — `ref-grep find`             |
| in nvim     | telescope — `ref-nvim plugins`        |
| the docs    | doc-find WORDS — preview, open, yazi  |
| any file    | file-find WORDS — `note-search drives`|
| shell histy | C-r fzf · C-p atuin — `ref-shell`     |

[e] — as typed, from `~/.dotfiles`:

```sh
grep -rn "socket" bin
grep -rni "kol-theme" docs
grep -rl "aerospace" ref
```

----
doc: note/search.md

## faq — i know the name, type, place, text

| i know…               | type                            |
|-----------------------|---------------------------------|
| part of the name      | fd WORD                         |
| …and it's a folder    | fd -t d WORD                    |
| the exact name        | fd -g NAME.ext                  |
| two words, any order  | fd \| fzf -f "WORD WORD"        |
| the type              | fd -e pdf WORD                  |
| roughly where         | fd WORD ~/Documents             |
| it's hidden (.name)   | fd -H WORD                      |
| touched it recently   | fd --changed-within 2d . FOLDER |
| home or a drive       | file-find WORD · ff WORD        |
| somewhere on this Mac | mdfind -name WORD               |
| a word inside         | rg -l WORD FOLDER               |
| …any case             | rg -il WORD FOLDER              |
| been in that folder   | z WORD                          |
| in my docs or cards   | doc-find WORD                   |
| typed it before       | C-r                             |

[e] — as typed:

```sh
fd -t d lobby
fd -e pdf atlas ~/Downloads
rg -il "drive-index" note
```

----
doc: docs/operations/systems/search/INDEX.md

## grep — ugrep flags

| keys | does                          |
|------|-------------------------------|
| -r   | recurse a directory           |
| -i   | ignore case                   |
| -n   | line numbers                  |
| -l   | matching files only           |
| -v   | invert — lines NOT matching   |
| -c   | count matches                 |
| -C 3 | 3 lines of context            |
| -w   | whole word only               |
| -Q   | the interactive TUI           |

[e] — as typed:

```sh
grep -rn "socket" ~/.dotfiles/bin
grep -ril "kol-theme" docs
```

## rg ripgrep

the same job in rg syntax · recursive and numbered by default, so no `-rn`

| keys     | does                            |
|----------|---------------------------------|
| rg WORD  | recurses from cwd, line numbers |
| -i       | ignore case                     |
| -l       | matching files only             |
| -v       | invert — lines NOT matching     |
| -c       | count matches per file          |
| -C 3     | 3 lines of context              |
| -w       | whole word only                 |
| -F       | literal string, no regex        |
| -t md    | only markdown files             |
| -g       | glob — rg -g '*.sh' WORD        |
| --hidden | dotfiles too · --no-ignore all  |

[e] — as typed, from `~/.dotfiles`:

```sh
rg "socket" bin
rg -i "kol-theme" docs
rg -t md --hidden "aerospace"
```

----
doc: note/search.md

## find — fd

filenames, not contents · gitignore-aware, so add `-H` for dotfiles

| keys        | does                                |
|-------------|-------------------------------------|
| fd NAME     | every path whose NAME matches       |
| fd -e md    | only that extension                 |
| fd -H       | include hidden files                |
| fd -t d     | directories only · -t f files only  |
| fd NAME DIR | search under DIR instead of cwd     |
| fd -x CMD   | run CMD on every hit                |
| the BSD one | find . -name "*.md"                 |

[e] — as typed, from `~/.dotfiles`:

```sh
fd aerospace
fd -e md -H ubersicht docs
fd -t d ref
```

----
doc: note/search.md

## find — fd into fzf (search, index, fuzzy, keyword)

fd lists every path, fzf narrows it · the why is in `note-search fuzzy`

| keys           | does                              |
|----------------|-----------------------------------|
| fd \| fzf      | list every path, type to narrow   |
| fzf -q "WORDS" | start with the query pre-filled   |
| space in query | match ALL words, any order        |
| 'WORD          | fuzzy (exact is our default)      |
| ^WORD · WORD$  | starts with · ends with           |
| !WORD          | exclude paths with WORD           |
| fd WORD        | names only, no fzf needed         |

[e] — as typed, on the library drive:

```sh
cd /Volumes/kol-ssd-4000/library-root
fd | fzf -q "UT Messan"
```

----
doc: note/search.md

## fzf

| keys | does                                 |
|------|--------------------------------------|
| C-t  | fzf-file-widget — paste a file path  |
| M-c  | fzf-cd-widget — cd into a folder     |
| C-r  | fzf-history-widget — paste a command |
| Tab  | fzf-powered tab completion           |
| fe   | pick a file → nvim                   |
| fzv  | fzf + image preview (chafa)          |

## in nvim

| keys | does                                          |
|------|-----------------------------------------------|
| telescope | `ref-nvim plugins telescope` — grep in nvim |

----
doc: docs/documentation/02-file-management/12-fzf.md
