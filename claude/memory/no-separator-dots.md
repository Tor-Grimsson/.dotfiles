---
name: no-separator-dots
description: No "·" bullet separators outside real lists; kol-helper-* (line-height 1) never on text that wraps
metadata:
  type: feedback
---

1. No "·" bullet used as a separator in replies, labels, titles or UI strings. Use commas, "and" or brackets. Bullets belong in lists only.
2. `kol-helper-*` is the mono style with no line height (line-height 1). Use it only on short single-line labels, never on a paragraph or anything that can break onto a second line; that text uses `kol-mono-N` or a body class.
**Why:** corrected across kol-ds-ui, kol-website, kol-fxr, kol-atlas and kol-monitor.
