---
name: kol-artifact
description: Working laws for claude.ai Design canvases and artifacts. Covers non-destructive copies, re-laying the page on every change, one name per thing (board title = export file), sequencing, separating content from layout, export folders with a README, reading before saving, and a closing checklist that must pass before any report. Load before ANY change to a Design canvas or artifact (boards, pages, titles, layout, exports), on /kol-artifact, and whenever a canvas or its exports are touched.
---

# kol-artifact — neat, non-destructive canvas work

Every rule below was broken at least once and cost him a fight (2026-11-08). They are the job, not extras. A step from the plan you stated that is left undone is a bug. Never re-propose it as a question.

## 1. Non-destructive, always

| he says | it means |
|---|---|
| "try again", "make another", "a copy" | a NEW board beside the old one; the old one stays exactly as it was |
| "fix", "change X on <board>" | edit that board only, nothing around it |
| "remove", "delete" | only on his explicit word, only what he named |

- Never overwrite, move, retitle or resize a board you were not told to touch.
- When he makes empty space on the canvas, that space is where the new work goes.
- Superseded files go to `_old/` (exports) or a `_trash` page (canvas), never `rm`.
- Read the board's latest version before editing; he edits live on the page.

## 2. Every change re-lays the page, in the same save

Any add, resize or remove re-flows **that page** before you publish:
- A numbered grid in reading order. Use the page's own spacing (match its existing step, e.g. 2020 across × 1180 down for 1920 × 1080 boards); otherwise 200 px gaps.
- Row titles (`title1` notes) when a page holds more than one group, at least 223 px above the row.
- **Script the overlap check and fail the publish on any overlap.** Never publish a `w`/`h` change without recomputing positions.

## 3. One name, everywhere

- Board title = export filename = README row, character for character.
- Names are `<set>-NN-<what>`, with NN in grid order (left→right, top→bottom).
- After any add or remove, **renumber the set** on the canvas AND rename the files AND update the README in the same turn.
- Names say what the thing is; no "copy", "large", "v2" left over from how it was made.

## 4. Content apart from layout

- A layout board (slide, page mockup with text and photos) is not an export asset.
- For video, image or graphic exports, first copy each graphic onto its own page (e.g. "Signal video"): only the graphic and its own background, normalised to the asked frame (default 1920 × 1080, graphic centred).
- **Scale the content to fill the frame.** A graphic copied at its page size into a bigger frame is wrong: scale it (CSS `transform: scale(s)`, `flex: none`, frame `overflow: hidden`) so it fills about 80–90 % of the frame's limiting side, with nothing important cut off. Prefer CSS `zoom` over `transform: scale` (text lays out at the new size and stays sharp), and raise any canvas's backing resolution by the same factor (multiply its `devicePixelRatio`), or it renders blurry. Check it on a still before export, every board, every time. (2026-11-08: the island and all three record views went out tiny in 1920 × 1080, one after the other.)
- Export from those boards. The layout boards stay untouched.

## 5. Exports

- Format first, said in one line: format, fps, dimensions, length. Ask where they go (repo or `~/Downloads/<name>/`) if not stated.
- One folder per canvas row or page; files named as in §3.
- `README.md` at the root: a section per folder, a table with file · source board · length · size · status (`exported` / `sent <date>`). Then `_old/` explained, then the re-export commands.
- `_tools/`: the renderers, the job lists and a copy of every board they render, so a re-export works offline.
- Loops: periodic motion gets exactly one cycle (seamless). Otherwise a stated fixed length.
- Look at one still per set before reporting.

## 6. His intent is his

- "An idea I had in mind", or a creative direction he hasn't stated, gets asked about before building. Read his material, propose what it suggests, and wait.
- A question from him ("can we…?", "what if…?") gets an answer and a one-line proposal, not a build. Exception: when the next step of an already agreed plan is obvious, just do it.

## 7. Saving

- Read `project/canvas.json` (and every file you will change) immediately before each publish; merge your keys onto what is there. A refusal means re-read and redo, never `force`.
- Never verify by asking him. Check yourself: overlap script, one still, a probe of each file.

## 8. Closing checklist — every box before you report

- [ ] Every step of the plan I stated is done (re-read it line by line)
- [ ] Nothing he didn't name was overwritten, moved, resized or retitled
- [ ] Every page I touched is re-laid: grid, spacing, row titles, overlap check passed
- [ ] Titles sequenced in grid order; numbering has no gaps
- [ ] Canvas titles = file names = README rows
- [ ] Every board's content fills its frame (not page-size in a big frame); checked on a still of EACH board
- [ ] Exports: right format, size and length; one still looked at
- [ ] Old exports in `_old/`, explained in the README; `_tools/` matches
- [ ] Report: under 10 lines, what changed, nothing he has to check for me

Related memories: never-trash-unasked, finish-the-stated-plan, canvas-tidy-after-every-change, ask-his-idea-first, figma-tidy-and-scope.
