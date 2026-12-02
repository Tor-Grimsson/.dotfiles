---
name: frame-specs
description: The size law for design frames — sheets, boards, templates, slides, pages on a canvas or artifact. Widths come from one fixed set (400 · 800 · 1200 · 1400 · 1600 · 2000); height is either Hug (grows with content) or a named fixed format (slide 1920×1080, sheet 1200×800, A4, social via /export-specs). Every frame cites one row; nothing else is allowed. Use before sizing any frame, board or template, on /frame-specs, or whenever a reference frame has an odd size. Raster/social export sizes stay in /export-specs.
---

# frame-specs — the size law for frames

Width and height are set **separately**. A ratio locks them together, which suits an export, not a design sheet.
Every frame states its size as **one width row + one height mode** before it is built. A size that matches no row is not allowed — not even when a reference frame has it.

## 1. Widths

| Width | For |
|---|---|
| 400 | phone-width frame, narrow card, side column |
| 800 | document column, narrow template (rich text, article, specs) |
| 1200 | sheet — type sheets, face sheets, ramps, guide pages |
| 1400 | wide sheet, desktop page |
| 1600 | board, mood board, wide desktop page |
| 2000 | wall / overview board |

## 2. Height modes

| Mode | Means | Use for |
|---|---|---|
| **Hug** | height grows with the content; never set by hand | ramps, rich text, articles, specs, long sheets — the default |
| **Fixed format** | a named format from §3, width and height both | slides, single sheets, print, social |

## 3. Fixed formats

These keep real-world sizes because they are exported or presented at exactly these numbers.

| Format | Size | Note |
|---|---|---|
| Slide | 1920×1080 | the Keynote / Google Slides / PowerPoint default; one row, not one per scale |
| Sheet | 1200×800 | the studio's type/face sheet (3:2) |
| A4 | 794×1123 @96dpi · 2480×3508 @300dpi | print |
| Social | see `/export-specs` | 1080 short side, ratio table there |

## 4. Rules

1. **State it first.** Brief row or reply names the size as `1200 · Hug` or `Slide 1920×1080` before any build.
2. **References don't set sizes.** A Figma frame at 1380 or 928 is snapped to the nearest row (1400, 800) and everything inside scales with it. Say which row it snapped to.
3. **Inner numbers cite something.** Padding, gaps, type sizes come from the reference (scaled by the snap factor), a type scale formula, or the 4px grid. No invented values.
4. **The frame's title matches its size.** A board named "1200" is 1200 wide.
5. **No new rows without the user.** A frame that fits none → ask; don't add a width.
