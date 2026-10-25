# search — explainer notes

Filter: `note-search <word …>` · which tool finds WHAT, and how they compose.
Four tools, four jobs — most "I can't find it" moments are the right query
in the wrong tool.

## the map — who finds what

Each tool answers ONE question. Reaching for fzf to *find* something, or rg
to find a *file*, is the mismatch that makes search feel weak.

| tool  | answers                                  |
|-------|------------------------------------------|
| fd    | "where is the FILE named …"              |
| rg    | "which files CONTAIN the text …"         |
| fzf   | "narrow THIS LIST as I type"             |
| ugrep | rg's job, plus an interactive TUI (`-Q`) |

fzf searches nothing — it filters a list that something else produced.
That is why it composes with everything: any command that prints lines
can feed it.

## fd — files by name

Fast tree walk, regex on the NAME, gitignore-aware by default.

| you type        | you get                             |
|-----------------|-------------------------------------|
| fd conf         | every path with "conf" in the name  |
| fd -e md        | every .md file                      |
| fd -e md yazi   | .md files with "yazi" in the name   |
| fd -H           | include hidden files                |
| fd -t d lobby   | directories only                    |
| fd -e jpg -x du -h {} | run a command per hit         |

## rg — text inside files

Fast content grep, gitignore-aware, line numbers on by default.

| you type          | you get                             |
|-------------------|-------------------------------------|
| rg popup          | matching lines, grouped by file     |
| rg -i popup       | case-insensitive                    |
| rg -l popup       | file NAMES only — feeds fzf well    |
| rg -t md popup    | only in markdown files              |
| rg -F 'a->b'      | literal string, no regex            |
| rg -C3 popup      | 3 lines of context around each hit  |

ugrep flags · regex syntax · the `-Q` TUI: `ref-grep`

## fzf — the three shell keys

Wired in `.zshrc` via `source <(fzf --zsh)` — these work at any prompt.
History is SPLIT on purpose: Ctrl-R is fzf, Ctrl-P / Shift-Up is atuin.

| keys      | does                                   |
|-----------|----------------------------------------|
| Ctrl-R    | fuzzy history search                   |
| Ctrl-T    | fuzzy file pick → paste onto the line  |
| Alt-C     | fuzzy dir pick (tree preview) → cd     |
| `**<Tab>` | fuzzy-complete a path in place         |

Ctrl-T and Alt-C are fd-backed (`FZF_DEFAULT_COMMAND` in `.zshrc`), so
they obey gitignore and include hidden files.

## fd into fzf — search a big folder (find, index, fuzzy, keyword)

asked: *"I'm in /Volumes/kol-ssd-4000/library-root and want to find
something by keyword with fzf — how?"*

Answer: let fd list the paths, let fzf narrow them.

| piece          | job                               |
|----------------|-----------------------------------|
| fd             | prints every path under the cwd   |
| \|             | hands that list to fzf            |
| fzf            | narrows the list as you type      |
| -q "WORDS"     | --query: pre-fills the search box |

[e] — as typed:

```sh
cd /Volumes/kol-ssd-4000/library-root
fd | fzf -q "UT Messan"
```

Why it works: fzf searches nothing itself, it filters whatever lines
arrive on stdin. fd supplies the list, so fzf matches the FULL path and
folder names count too. A space in the query means "all of these words,
in any order", so `ut messan` finds a path holding both. fd is
case-insensitive by default, and `fd WORD` alone is enough when you only
want names and no picker.

fzf is fuzzy by default: `origo` also matches paths where those letters
appear in order but scattered (`Photo … kokkur`), so a big folder gives
tens of thousands of hits. A `'` in front makes that word exact:
`fzf -q "'origo"`. Inside double quotes the shell passes it through
untouched. `^WORD` and `WORD$` anchor to the start or end, `!WORD` drops
paths containing it.

If the preview pane on the right says `[bat warning]: Binary content from
file`, nothing is wrong. The preview runs `bat`, and `bat` will not print
a binary file (.psd, .glyph, images). Move to a text file and it previews.

## composing — pipes

The pattern is always: producer | fzf | consumer. fd and rg -l are the
producers; the shell substitution consumes the pick.

[e] — as typed:

```sh
nvim $(fd -e md | fzf)
nvim $(rg -l popup | fzf)
brew list | fzf
fd -t d | fzf | pbcopy
```

----
doc: docs/documentation/02-file-management/INDEX.md

## regex — the pattern language

| keys    | does                                |
|---------|-------------------------------------|
| .       | any one character                   |
| .* .+   | any run (0+ · 1+)                   |
| ^ $     | line start · line end               |
| [abc]   | one of these — [0-9] digit          |
| [^abc]  | anything BUT these                  |
| \w \s \b | word char · whitespace · word edge |
| a\|b    | a or b                              |
| {2,4}   | repeat count                        |
| \.      | a literal dot (escape the special)  |

[e] — as typed:

```sh
grep -rn "^## " ref
grep -rniE "glow|mdcat" docs/scripts
```
