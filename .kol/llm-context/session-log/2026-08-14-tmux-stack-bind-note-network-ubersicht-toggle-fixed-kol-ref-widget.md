# Session: tmux stack bind · note-network · Übersicht toggle fixed · kol-ref widget

**Date:** 2026-08-14
**Agent:** Claude Fable 5 — Grim
**Summary:** A pane-stacking bind tmux never shipped, a new `note-network` card, two silent bugs that made `cmd-alt-u` a no-op, clickable checkboxes in kol-notes, and a new `kol-ref` desk widget that navigates every ref/note card in three clicks.

## Changes Made

### Files Modified
- `tmux/.tmux.conf` — new `bind + display-panes 'move-pane -v -t "%%"'` (stack the current pane onto a tapped pane number). `move-pane` is command-only in stock tmux; joining (`< >`) is for panes in *different* windows and `Space`/`Alt-1–5` only re-layout, so this shape had no key at all.
- `ref/tmux.md` — `## pane` gained the `pfx +` row, the `< / >` join row split into one line per direction (each naming the window-picker step), the `## layout` rows **duplicated** into the pane table as an in-table group, and a prose note that the symbol keys are shifted (`>` is shift+`.`).
- `note/network.md` — **new card**: servers (`lsof -iTCP -sTCP:LISTEN -n -P`) · pid (`lsof -ti :PORT`) · kill (TERM before `-9`, `kill $(lsof -ti :5173)`) · ping (macOS runs forever without `-c`). Includes the sudo caveat — plain lsof hides root-owned listeners.
- `bin/note-network` — the 3-line alias.
- `ref/remote.md` — header pointer to `note-network` for the local half.
- `bin/ubersicht-toggle` — **both halves were broken.** Quit went through `osascript -e 'quit app "Übersicht"'`, which Übersicht ignores while osascript still exits 0, so the script reported success and the app never moved (same PID before/after). Launch used `open -a "Übersicht"`, which fails with "Unable to find application named" because the app's `Ü` is NFD on disk and a composed `Ü` in a file never matches. Now `pkill "bersicht"` + `open -b tracesOf.Uebersicht`; help text corrected.
- `ubersicht/kol-notes.widget/index.jsx` — checkboxes are clickable: `run()` seds the line in `desk-notes.md` and fires one refresh. Also fixed a latent off-by-N — the render stripped the shell's echoed newline *and* blank lines at the file top, so a rendered index did not equal a file line; the strip is now measured (`lead`) and added back.
- `claude/memory/feedback_footer_fold_bar_too_high.md` + `MEMORY.md` — escalated: caveats are a **boolean, default OFF**. Footer counts only; `show noise` is the ON switch; half-thought branches never ship. User: "the garbage in the output is so intense i have stopped reading all together."

### Files Added
- `ubersicht/kol-ref.widget/index.jsx` — **new widget** under kol-notes: family (ref · note) → card → section, three clicks to any answer, `‹ back` at each level. Reads `ref/*.md` and `note/*.md` directly (no glow, no ANSI, cannot drift from the CLI). Selection lives in `~/.cache/kol-ref-widget` because Übersicht re-renders from scratch every tick — on-disk state is the only kind that survives. Symlinked into `~/Library/Application Support/Übersicht/widgets/`.

## Current State

### Working
- `pfx +` wired (live after `pfx r`). `ref --lint` clean at **25 cards**.
- `note-network` renders per-word; `ref-remote` and it cross-reference.
- `cmd-alt-u` closes and reopens Übersicht on consecutive presses — verified live, round-trip.
- Notes checkboxes: index→file-line mapping verified against the real file (all 5 todos), sed flip+reverse round-trips byte-identical on a copy.
- kol-ref widget installed and reloaded; parser verified against `ref/tmux.md` and `ref/remote.md`.

### Known Issues
- **AeroSpace was found disabled**, which is why the whole `ref-desk widgets` table looked broken — `cmd-alt-shift-d` (`enable off`) is one held shift from `cmd-alt-d`, and while disabled AeroSpace ignores every key, so no chord can undo it. Only `aerospace enable on` can. The card documents the kill switch but not the way back.
- The four `[]` / `[ ]` lines in `desk-notes.md` are not real checkboxes (missing the leading `- `), so they stay plain text and are not clickable.
- kol-ref mirrors kol-bookmarks/kol-notes metrics for its vertical offset — the third copy of that calc; the three must be updated together.
- `~/.claude/plugins/cache/humpty/` still orphaned; `ag-init` step 8 still claims an `agent-reinforce` hook that does not exist.

## Next Steps
1. Press `pfx r`, then `pfx +` on a two-pane window to confirm the stack bind end to end.
2. Click a checkbox and a few cards in the two widgets — the visual half nobody has verified.
3. Decide whether `ref-desk` gains an `aerospace enable on` row next to the kill switch.
