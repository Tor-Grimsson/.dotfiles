# Session: Rectangle gaps aligned to the aerospace grid

**Date:** 2026-08-15
**Agent:** Claude Opus 5 — Grim
**Summary:** A floating window sat 24pt inside the tiled grid on the iMac — Rectangle stacks `gapSize` onto every screen edge and aerospace does not, so the "mirrored" numbers were never equal.

## Changes Made

### Files Modified
- `macos/defaults.sh` § Rectangle — the five gap keys re-derived as *aerospace value minus gapSize*: `gapSize 24→10`, `screenEdgeGapTop 48→38`, `screenEdgeGapRight 304→294`, `screenEdgeGapLeft 10→0`, `screenEdgeGapBottom 10→0`. Header comment rewritten: the old one claimed the numbers MIRROR aerospace's `[gaps]`, which is exactly the assumption that produced the bug.
- `ref/desk.md` `## rectangle — geometry gaps` — table rebuilt to show `key +10 = aerospace value` instead of a false equality, plus an `[e]` line: change `gapSize` and all four edge keys must move with it.
- Live prefs written to `com.knollsoft.Rectangle` and Rectangle restarted (PID 82387).

### Features Added/Removed
- None — geometry correction only.

## Current State

### Working
- `ref --lint` clean at **25 cards**.
- Live `defaults read` confirms all five values; `screenEdgeGapsOnMainScreenOnly = 1` still confines them to the iMac, so the U32J59x is untouched.

### Known Issues
- **The measurement is what settled it, not the config.** Straight-copy values gave: aerospace-tiled Ghostty at left 10 / top 48 / bottom 10, Rectangle-placed Chrome at 34 / 72 / 34 — exactly `+24` (`gapSize`) on all three. `screenEdgeGapRight` was *not* measured directly (no window was snapped to that edge); 294 follows the same rule confirmed on the other three and is the one unverified number.
- **The external monitor is not on the grid either, in the other direction** — `screenEdgeGapsOnMainScreenOnly` gives non-main screens **0** edge gap while aerospace gives them **10**. A snapped window there sits flush, a tiled one does not. User ruled the external fine, so it was left alone.
- Rectangle offers no true per-display values; main-vs-rest is the finest granularity available, which is why this can only ever be an iMac-vs-everything-else split.

## Next Steps
1. Snap a window with `ctrl-alt-←` on the iMac and confirm it sits flush with a tiled terminal — the visual half nobody has verified.
2. Snap something against the **right** edge specifically, to verify the inferred 294.
3. Decide whether the external monitor's 0-vs-10 mismatch is worth closing (would need `screenEdgeGapsOnMainScreenOnly = false` plus per-edge numbers that no longer fit the iMac).
