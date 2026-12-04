# KOL icon rules — icon work in the iconset file

The user's rulings for icon work in `iconset--kol-ds-ui` (key `Lud0oSRKPTyHvT9MDVIczN`), in his words, said 2026-11-28 on the `↳ Interface` page (`652:230837`, section `11:4554`). Every one is binding. None is to be asked again. A new icon ruling from him goes here, once, and nowhere else. The kol-figma skill and the kol-figma-agent both point at this file.

## THE RULE

**Take multi-nested components and simplify them.** That is the job on every icon, before anything else: one component, directly its shapes, at most one shared base from the same page. His words: *"taking mutli nested components and simplifying them… THATS THE RULE"* (2026-11-28). Everything below serves this. Detail in 4a.

## What a base is

1. **A base is the complete shape a family shares, never the smallest common piece.** `columns` is the base, `rows` is that base turned. *"we are not linking everythign THIS SHAPE IS THE SHARED SHAPE"*
2. **An icon is one of three things:** its base as is, its base turned or mirrored, or its base with its own mark on top.
3. **Only shared shapes get connected.** *"we are NOT connecting everything, we are only connecting shared shapes"*. A piece (two clock hands, one line, one dot) is not a base.
4a. **Disconnect the endless components.** An icon on the Interface page is never a chain of nested instances from the Bases page (instance inside instance inside instance). Every icon is cut loose: detach every nested instance, drop hidden layers, move the leaf layers to the icon's top level keeping their place, remove the emptied frames, unbind variables. The ONLY instance allowed inside an icon is its family's base `Interface/<family>` on the same page. Do this to every icon you touch, and to every icon in a frame before that frame is called done.
    The tree of a finished icon is: the component (or `solid=false` / `solid=true` variant), then directly its shapes, or one `Interface/<family>` base instance plus its mark shapes. Nothing else. The fault looks like this, found 2026-11-28 in `iceland`: `solid=true` › `Iceland/output` › `Base/iceland` › `Iceland` › `Iceland/iceland-solid` (locked) › `Iceland/iceland` › `shape-20×14`, with a hidden `Iceland/iceland` twin and a hidden `Base/keyline` beside it. Five wrappers around one shape. No wrapper frames, no hidden twins, no hidden keylines, no locked layers. He has said this many times; never make him say it again.
4. **A swapped part is not a shared base.** Never replace a leaf with a base because the bounding box matches (coins).

## Rows

5. **A row holds ONLY icons built on the same base.** *"ONLY GROUP SAME BASE"*, said many times. An icon not on the row's base gets a row of its own. No "own drawings" or leftover rows.
6. **A frame name is only a place.** Dots, Square, Lines say where a family sits, not what it is built from.
7. **Same shape means same base, and he should not be the one finding it.** Before showing a frame, look at every icon in it and ask which ones are the same drawing turned, flipped or plus a mark. Examples he had to point out: `download`, `upload`, `resize-auto-width`; the four circles split in half; `lifebuoy` with the pie ring; `candlestick`; `help-circle` and `info`.

## How to judge

8. **Never by names.** *"DONT USE NAMES… thats the worst metric… USE YOUR EYES"*
9. **Not by bounding boxes either, and not by which Bases lane it came from.** Render the icons and look.

## Drawing

10. **Corner radius is 2 px.** *"its 2 px corner!!!!! TWO PIX"*. Larger only where the shape is a bend, and then a whole number (the corner arrow is 4, never 7.16).
11. **No baked corners.** A corner is a real corner radius on straight points, never curves traced into the path.
12. **No variables.** *"DELETE variables and UNBIND them"*. Plain numbers for radius and stroke.
13. **Outline, never expanded shapes.** *"we dont use this kind of expanded shapes. we use outline"*
14. **Whole-pixel sizes, parts on the half-pixel grid, no fractions.** A size like 14.7 by 18 or 16.5 by 14.67 is a fault.
15. **One size per kind of thing.** One ring size, one dot size, one head size across a family.
16. **Arrow heads are twice as wide as tall**, all of them, and centred on their shaft.
17. **Stroke 1.5 on the 24 grid.** **Open stroke ends take round caps.** *"use fucking caps"* (euro, 2026-11-28).

## Sizes he set

| Base | Size |
|---|---|
| `file` | 16 by 20 at 4, 2, open on the left |
| `image`, `browser` | 20 by 16 |
| file marks | at most 8 by 8, centred on the page's left edge; the page shifts right 1 px to make room (his reference `Cell / file-search 1`, `876:527165`) |
| `clipboard` | 14 by 18, the clip a separate part from the board |
| `two-squares` | 18 by 18 |

## Names

18. **Short names.** A name that wraps under the icon is too long.
19. **Pairs are named as pairs** (`more-vertical` then `more-horizontal`).
20. **A second meaning is a tag, not a second icon.** `undo` and `redo` are tags on `corner-down-left` and `corner-down-right`. An icon that already exists in another set is an alias to it (`square-slash` to Signal's `ascii-backslash-square`).
20a. **Tag the icons, richly.** *"I cant stress enough how much we need to TAG the icons"* (2026-11-28). Every meaning a drawing can stand for is a tag on that one icon (the diagonal line is line, slash, divide, ascii slash). Interface is the base set: a plain shape that exists there (line, pipe, dot, square, four circles, diamond) is never drawn again in Signal or Editor; the other name is an alias or a tag.

## Working

21. **Look at your own work before he does.** Correct place, correct size, on the grid, right row. An exception or an unchecked item means not done.
22. **Never report what is not done.** Finish it, check it, then report only what is finished.
23. **Never ask him to approve a fix he already ordered.**
24. **Never change a look he did not ask to change.**
25. **Before moving a shared part, find every icon that uses it.**
26. **Nothing is deleted.** Removed icons go to the `_trash` page (`373:419997`) with a `_` prefix.
27. **Do not move his reference frames** beside the section.
28. **Figma only.** Code is not touched or discussed until he has looked.

## Page structure

- Nine frames stacked 200 apart, 80 pad: Arrows, Pages, Square, Circle, Lines, Dots, Triangle, Nodes, Objects.
- Each: library-util `Header` (count in text property `Intro#1138:2`), `Specimen` › `Grid` (vertical, gap 128) of rows (horizontal wrap) of `Cell / <name>`, then a `bases` frame with one tile per base holding the component `Interface/<family>`.
- A new tile is a clone of an existing column with its contents swapped.
- After any change in height: restack the frames, resize the section, re-align the `…, suggested` frames, update the header counts.
