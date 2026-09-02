# theme — explainer notes

Filter: `note-theme <word …>` · why a theme switch does not always land —
the keys and commands are `ref-system theme`

kol-theme writes one palette and every surface reads it, but a surface only
reads at the moment it decides to. That is the whole subject: a theme switch is
instant in the file and lazy on screen, and each app is lazy in its own way.

## gotchas — why a switch did not land

| thing   | fact                                         |
|---------|----------------------------------------------|
| ghostty | theme switch → quit + relaunch               |
| btop    | rewrites conf on exit — kol-theme re-asserts |
| glyphs  | powerline PUA — inject by codepoint          |
| nvim    | kol-dark / linkarzu halves = stand-ins       |

----
doc: docs/documentation/09-productivity-desktop/08-kol-theme.md
