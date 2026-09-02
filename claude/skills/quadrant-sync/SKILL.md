---
name: quadrant-sync
description: The pinpoint protocol for UI work — agree on WHAT element, WHERE it lives, WHO owns it and HOW it can change before touching any code, using a named handle plus a chess-style grid whose cells are fractions of that element (so coordinates survive a reflow where pixel offsets do not). Emits one sync line both sides restate. Use whenever the user points at something on screen ("move this", "that group", "the button in the corner"), whenever a layout change is about to be made from a description rather than a selector, when a UI exchange has already gone more than two rounds without converging, or on /quadrant-sync. The overlay component is `<QuadrantSync>`, published in `@kolkrabbi/kol-component`.
---

# quadrant-sync — agree first, edit second

Born from a real failure: **ten messages to move one button.** Not one of them was
wrong about CSS. They were about different elements. The agent read code and assumed
a rendering; the user looked at one actual rendering; neither ever said the same
sentence about the same node.

This skill removes that gap. It is a **naming and agreement protocol**, not a
measuring tool. Its entire output is one line.

---

## The sync line — the deliverable

```
StageModuleGroup @ 1440w · e8 → h7
```

`<handle> @ <viewport>w · <from-cell> → <to-cell>`

Nothing gets edited until that line exists and the user has not corrected it. If it
is wrong, the user fixes **one line** instead of six messages. Restate it before the
first edit and after the last one.

**The width is read from the window, never chosen.** The user is looking at one
viewport. That viewport is the anchor, and every other breakpoint is explicitly
**untreated** — name them, so they surface now instead of during review weeks later.

---

## The four questions

Answer all four *before* proposing a change. Answering them out loud is the step that
ends the loop; skipping to the diff is what starts it.

| # | Question | What it settles |
|---|---|---|
| **1** | **What are we looking at** | The handle — the node the *user* named. At this width. |
| **2** | **Where does it live** | Its place in the tree, so one name means one node. |
| **3** | **Who owns it** | Local, or shipped from `@kolkrabbi/*`. |
| **4** | **How do we change it meaningfully** | The layout mode that actually decides its position. |

### 1 — What are we looking at

The user names it. If it has no name, give it one and **write the name into the code**
as `data-handle="StageModuleGroup"` on the div that already exists — never a wrapper
added for the tool's benefit, never a side registry that goes stale.

> **The grid goes on what the user named. Full stop.**
> Not its parent, not its children, not the node you think is more interesting. If the
> user named the group, the group gets the grid — even though the group's own layout
> lives in its children, and even though its three modules are the "real" content. A
> grab-handle that moves the whole group lives at group level; redirecting the grid
> down to a module answers a question nobody asked.

### 2 — Where does it live

Report the chain: `Stage › StageModuleGroup › Module.assign`. Report the **span** —
where the handle sits on its owner's grid (`StageModuleGroup:c1–f8`). Two grids on
screen means two `e8`s, so **a cell is always spoken with its grid's name**:
`Stage:c4` and `StageModuleGroup:c4` are different places.

### 3 — Who owns it

Trace the handle and its owner to their source. A node resolving to an
`@kolkrabbi/*` import is **not yours to change here**, and that is a fact to discover
*now*, not mid-edit.

When the owner is DS-owned:
1. Make the change locally so the user can see it working today.
2. Mark it a **shim carrying the ticket id** — `/* quadrant-sync: shim for KDS-### */`.
3. File the DS ticket with `/lobby-ds`, and put the **diff in the ticket**, not a
   description. The DS work arrives pre-done.

Without step 2 the overrides accumulate and quietly fight the design system forever,
which is a worse problem than the one this started with.

### 4 — How do we change it meaningfully

Name the **owner's layout mode** and what it makes reachable:

| Owner mode | Reachable | Not reachable without changing the owner |
|---|---|---|
| `flex row` | horizontal order | vertical placement (needs `align-*`) |
| `flex column` | vertical order | horizontal placement |
| `grid` | both axes | — |
| `block` | vertical flow | horizontal placement |

**A cell says *where*, never *what CSS to change*.** If the requested cell is not
reachable in the owner's current mode, say so plainly — *"e8 → h7 has no h7 in a
3-column flex; nearest reachable is …"* — rather than shipping a diff that cannot work.
That honesty is the feature.

---

## The grid

A cell is a **fraction of the named element**, which is why `e8` means the same
relative place at 1440w and at 760w and a pixel offset never does. Select an element,
resize, and its span changes as the layout reflows — without anyone touching a value.

- **Columns are letters `a…z`, rows are numbers `1…100`.** Origin `a1` is **top-left**
  (screen convention, not chess's bottom-left).
- **Divisions are per-axis** — `16 × 4`, not one number. Equal counts on an unequal box
  give rectangles, and the premise is squares.
- **Start square.** `square` derives the second axis from the box you are on. It is
  **one-shot on purpose**: recomputing live on every reflow would silently change what
  a coordinate means. After a reflow the cells stretch — that is fine, coordinates hold.
- **An element spans cells, it does not sit in one.** Anchor on its centre for "where
  is it"; state a span (`c1–f8`) when the size matters.
- **Coarse beats fine.** 8×8 answers most questions. Reach for 16 when a move is
  genuinely fine-grained; a very fine grid invites arguing `f6` vs `g6` when the honest
  answer is "left third, top half".

---

## Using it in a session

1. **User points at something.** Do not start editing.
2. **Name it** if it has no `data-handle`. Say the name back.
3. **Answer the four questions** in one short block. This is where a wrong assumption
   dies cheaply.
4. **State the sync line.** Wait for a correction — a correction here costs one line.
5. **Edit**, at the owner, in the mode question 4 named.
6. **Restate the sync line** with what changed, and name the untreated breakpoints.

The overlay is optional. The protocol is not — the four questions and the sync line
work in plain text, with the user reading cells off their own screen. Mount
`<QuadrantSync>` when a coordinate needs to be pointed at rather than described.

## The overlay component

`<QuadrantSync>` ships in **`@kolkrabbi/kol-component` ≥ 0.130.0** (published
2026-08-29). It is a **dev-only import** — bring it in, use it, take it out when
the job is done:

```jsx
import { QuadrantSync } from '@kolkrabbi/kol-component'
```

It draws on the live DOM — it measures and positions over nodes, it never wraps
them, so grid position tracks the rendered layout rather than the tree.

Its surfaces are deliberately separate:
- **Settings** (floating chip) — user preferences only: divisions, square, fade, which
  grids, cell labels. Collapsed on load.
- **Report** (bottom banner) — the four answers. Not a setting; it describes the view.
- **Sync line** (bottom bar) — the deliverable, with copy.

`Page grid` sits **above** `Handle grid` in the toggles, because the page is the parent.

## Not built yet

Row/column **margins and gap options** — a later iteration, parked by the user
2026-08-29. Cell-to-CSS translation is deliberately absent and should stay absent:
that is a judgement call, stated and approved, not automated.

## Related

- `/lobby-ds` — the channel for a DS-owned change, with the diff attached.
- `kol-type-conform` — the sibling protocol for text styling.
