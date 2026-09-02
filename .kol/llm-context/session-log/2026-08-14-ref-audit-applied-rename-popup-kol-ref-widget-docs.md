# Session: the ref audit applied · rename popup · kol-ref widget documented

**Date:** 2026-08-14
**Agent:** Claude Fable 5 — Grim
**Summary:** 25 ref/note cards audited and rewritten against one rule — the section title is the only search surface, so duplication beats elegance; plus the rename prompt moved out of the status line, the card widget put on a 3-column grid, and the Übersicht doc caught up.

*(Second log of 2026-08-14; the first covers the pane-stack bind, `note-network`, the Übersicht toggle fix and the kol-ref widget's construction.)*

## Changes Made

### The ref audit — the doctrine
Engine fact that drove everything (`bin/ref:98-99`, `:287-290`): a typed word is matched **against the `## ` section title only** — case-insensitive substring, two words = AND on the same title, no subsections. **A word that is not in a title does not exist**, however often the body says it. So the user's ruling: *"we are not trying to optimise for size, we are trying to make the information SUPER accessible"* — titles become **keyword bags**, and the same rows may appear under two titles on purpose.

Four parallel readers produced 100 findings (`_tmp/2026-08-14-ref-audit/findings.md`), four parallel writers applied them, one card group each.

### Files Modified — cards
- `ref/tmux.md` · `ref/yazi.md` · `ref/desk.md` · `ref/git.md` · `ref/grep.md` · `ref/explorer.md` · `ref/humpty.md` · `ref/llm.md` · `ref/lobby.md` · `ref/media.md` · `ref/nvim.md` · `ref/recovery.md` · `ref/ref.md` · `ref/remote.md` · `ref/shell.md` · `ref/skill.md` · `ref/system.md` · `ref/terminal.md` · `ref/vim.md` · `files/folders.md` — ~30 titles retitled as keyword bags (`## pane split resize zoom stack`, `## reload restart refresh config preview`, `## lsof — ports kill server listen`), big sections split into real ones (yazi's single 60-row section → 8; explorer's in-table markers → 7 per-tool; folders → 9 per-repo), new sections added (`## pr` `## stash` `## undo` `## clone` `## commit push` `## image` `## video` `## audio` `## download`), duplicate sections added where a second word is likely (`## new create`, `## kill close exit`, `## rm rmdir trash shred`, `## llm — chat`, `## color — dark light scheme`), and prose/fragment tables converted to numbered runnable `[e]` blocks with dummy values.
- **Sections 154 → 220.** `ref --lint` clean at 25 cards throughout.

### Files Modified — the generator behind repo.md
- `bin/repo-map.sh` — **`ref/repo.md` is machine-generated and would have reverted every fix on the next `--card` run.** The python block now emits the audited shape: titles are keyword bags (name's own hyphen parts + an `ALIAS` dict for words the name lacks — `design system`, `muzzle agent behaviour`), each repo gets a `path` row, a `lobby` row when `<repo>/lobby` exists, and the card opens with a `## path — cd clone where` section + `[e]`. One source, two readers, as the file's own comment always claimed.
- `docs/operations/systems/repo-map/01-repos.md` — map corrected at the source: `kol-ds-fxr` → **`kol-fxr`** (disk was renamed, the map never caught up), and `kol-mirror` + `kol-monitor` given Top-level rows (they sit at top level on disk, were listed under kol-apps). Generated block refreshed.

### Files Modified — the desk
- `tmux/.tmux.conf` — `bind ,` now opens a **popup** (`display-popup -w 50% -h 5`) showing the current name. Stock `rename-window` draws its prompt over status-left and the first window titles, hiding the list you are renaming inside. Verified by parsing the conf in a throwaway `-L reftest` server.
- `ubersicht/kol-ref.widget/index.jsx` — card list is a **3-column grid** (20 cards = 7 rows) instead of a ragged flex wrap.
- `docs/documentation/09-productivity-desktop/07-ubersicht.md` — **worked example 4 (kol-ref)** written: reads the `.md` files directly rather than the ANSI-rendering CLI, state in `~/.cache/kol-ref-widget` because Übersicht re-renders from scratch every tick, two-line rows because a 46-char table cannot survive a 280px column, both parse traps (escaped `\|`, in-table group markers). Also: kol-notes' clickable checkboxes + the index-vs-file-line trap, and a troubleshooting entry for the `cmd-alt-u` double no-op and the disabled-AeroSpace lookalike.

### Text evicted, never deleted
Post-mortems and why-logs moved verbatim out of keybind cards into `05-aerospace.md`, `07-ubersicht.md`, `10-neovim-config.md`, `02-yazi.md`, `28-zsh-vi-mode.md`.

## Current State

### Working
- **27 of 28 test lookups had no matching section title before; all 28 return sections now.** Includes `ref-desk restart`, `ref-tmux restart`, `ref-git pr/stash/undo/clone`, `ref-grep search`, `ref-yazi restart/trash`, `ref-explorer vifm`, `ref-shell kill`, `ref-repo path`, `ref-media video/image/download`, `ref-nvim lsp/undo`, `ref-skill claude`, `ref-system dark`, `ref-remote ip`, `ref-humpty rm`, `ref-vim esc`, `ref-lobby queue`, `ref-llm chat`, `ref-recovery swapfile`, `ref-ref lint`.
- `to` contract re-verified after the folders split: `to website/studio/editor/ui/fxr/type/media/vault` each resolve to one path; `to ref/bin/docs` now resolve (were 0).
- `repo-map.sh --card` is safe to run — it reproduces the audited shape.

### Known Issues
- **A verification loop I wrote was wrong and I reported its output as fact.** `set -- $q` does not word-split in zsh, so every query ran as one bogus card name and returned nothing — which I read as "8/8 gated". The gating was real (independently found by four readers, and confirmed by a title-grep against a pre-edit snapshot), but one named case was false: **`ref-desk refresh` already worked**, because `## widgets — ubersicht refresh` carried the word. `ref-desk restart` — what the user actually typed — was the dead one. **Any shell check must include a positive control.**
- **Four cards still hold knowledge with no `note/` home** — `note/repo.md` (the per-repo encyclopedia), `note/theme.md` (`## theme gotchas`), an emoji card, and humpty's five laws. Left in place rather than inventing cards.
- **4 pre-existing dead paths in `files/folders.md`** — `~/dev/projects/kol-ds-fxr` (this machine has `kol-fxr`), `kol-apps/kol-media-admin`, `kol-symlink`, `kol-symlink/repos`. Not guessed at: a wrong fix breaks the other machine.
- `kol-dumpty/ubu-roi` is on disk with no meaning row in the map (`repo-map.sh --update` flags it).
- `bin/ref` `usage()` still describes the media card as "rmpc · torrent · media scripts" — stale since the four new script sections.

## Next Steps
1. Decide whether the four homeless knowledge blocks get `note/` cards (`repo`, `theme`, `emoji`, `humpty-laws`).
2. Resolve the 4 dead paths in `files/folders.md` — needs the other machine's truth.
3. Refresh `bin/ref` `usage()` for the media card's new sections.
