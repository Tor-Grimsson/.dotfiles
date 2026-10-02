# nvim — explainer notes

Filter: `note-nvim <word …>` · why a motion works the way it does — the keys
themselves are on `ref-nvim moving`

Most of nvim's movement is one idea: a key moves, and a number in front says
how many times. Learn that and `5j`, `3w` and `2}` stop being separate facts.

## count — a number before the key

Type digits, then the motion, in normal mode. The motion runs that many times.
No number means once, so `j` is just `1j`.

| you type | it means                             |
|----------|--------------------------------------|
| 5j       | down 5 lines                         |
| 5k       | up 5 lines                           |
| 5l       | right 5 characters                   |
| 3w       | forward 3 words                      |
| 2}       | down 2 paragraphs                    |

The count works on operators too: `d3w` deletes three words, `y5j` copies this
line and the five below. Same grammar, different verb.

## relative numbers — why the gutter looks wrong

The gutter in this config is relative: your own line shows its real number, and
every other line shows its **distance** from the cursor. That is deliberate. To
reach the line marked `7`, you type `7j` if it is below, `7k` if it is above.
No arithmetic, no counting on the screen.

For a line far away, skip the distance: `:42` or `42G` jumps to line 42 by its
real number. Use the distance for nearby lines, the real number for far ones.

## which jump — pick by distance

| distance        | reach for                           |
|-----------------|-------------------------------------|
| a few lines     | count — `5j`                        |
| a few words     | `w` `b` `e` — or `f,` to a char     |
| a block of text | `{` `}` paragraphs                  |
| a known line    | `:42` / `42G`                       |
| the whole file  | `gg` top · `G` bottom               |
| back where I was| `C-o` back · `C-i` forward          |

`C-o` is the one people miss. Every big jump is remembered, so after `G` or a
search you can walk back to where you started with `C-o`.

----
doc: docs/documentation/04-dev-languages/11-neovim-cheatsheet.md
