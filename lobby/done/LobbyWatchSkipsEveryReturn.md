# LobbyWatchSkipsEveryReturn — `lobby --watch` gated on a field returns never touch

**Staged:** 2026-08-30 · from **kol-fxr**
**Nature:** defect in `bin/lobby`, found and **fixed in place** — filed for the
record and because the reasoning is worth keeping.

## The symptom, in the user's words

> *"your monitor doesnt trigger anything, so it must be wrong? just something to
> deal with, pointless to have a monitor open that doesnt actually do anything"*

He was right. In one fxr session with **four** returned receipts
(`SettingsScaffoldTabRows` → kol-shell 0.23.0, `SettingsScaffoldTabFromTrailing`
→ 0.24.0, `SettingsToggleGestureConsumerSeam` → 0.26.0,
`SunkenWellEatenByPageWash` → kol-theme 0.108.0) the watch emitted **one** line —
and that one was `RailSettingsDisclosure`, a receipt the agent had hand-edited,
not a return at all. Every real return arrived as an editor file-change notice
instead.

## The cause

`receipt_pending()` decided "answered" by reading the `**Last known:**` header:

```bash
last=$(receipt_field "$1" 'Last known')
case "$last" in ''|🔵*|🟡*|🟠*) return 0 ;; *) return 1 ;; esac
```

But **`lobby-return.sh` appends a `## ✅ RETURNED` section and never rewrites
that header.** Verified across three returned receipts in fxr's outbox — all
three still read `**Last known:** 🔵 filed 2026-08-30` while carrying a full
`## ✅ RETURNED — 2026-08-30` section below.

So the flow was: file changes → stamps differ → `receipt_pending` reads a stale
🔵 → `continue` → nothing printed. **The watch was silent in exactly the case it
exists for**, which is the same class of failure as the empty-outbox early-exit
fixed earlier the same day: dead when it matters, alive when it doesn't.

`RailSettingsDisclosure` slipped through only because its header had been
hand-edited to 🔴, which the case statement reads as not-pending.

## The fix (applied)

Check the section, keep the header as a fallback:

```bash
receipt_pending() {
  local last
  grep -qE '^## .*RETURNED' "$1" && return 1
  last=$(receipt_field "$1" 'Last known')
  case "$last" in ''|🔵*|🟡*|🟠*) return 0 ;; *) return 1 ;; esac
}
```

Matches both `## ✅ RETURNED` and the older `## ↩ RETURNED`. `bash -n` clean.
Re-run against fxr's three returned receipts: all three now read **ANSWERED
(would emit)**; before the patch all three were silently skipped.

## Worth considering separately

Either `lobby-return.sh` should also rewrite `**Last known:**` when it appends a
return — one state, one place — or the header should be documented as
informational and every reader should key off the section. Right now two fields
describe the same thing and only one of them is maintained, which is what made
this findable only by noticing the silence.

## Addendum — the same day, a second instance

`SunkenWellEatenByPageWash` was closed, then REOPENED when kol-theme 0.109.0
reverted the fix. Editing it exposed the same fault from the other side:

- `**Last known:**` still read `🔵 filed` long after the return, so the watch
  line reported a state three events out of date.
- The receipt now carries **three** `Remainder here:` fields (header, adopted
  section, reopened section) and `receipt_field` surfaced the LAST one, not the
  first its `head -1` implies.

So a receipt that has round-tripped more than once has no single field that
states its state, and the reader picks one by accident. That is the open
question above, with a live example: **one state, one place** — either
`lobby-return.sh` maintains the header and readers key off it, or the header
goes and the newest `## RETURNED` / `## ADOPTED` section is the state.

## ✅ RESOLUTION — 2026-08-31 · bin/lobby:227

`receipt_pending()` now checks for a `## RETURNED` section first (`grep -qE '^## .*RETURNED'`, matching `## ✅` and the older `## ↩`) and falls back to the `**Last known:**` header only when there is none — so a return that never rewrites that header is no longer read as still-pending. Verified live: the session Monitor emitted `LOBBY RECEIPT — mode-self-arms-from-its-own-docs ← humpty` and stayed armed, and fxr's three returned receipts all read ANSWERED where all three were silent before. The same pass removed the arm-time exit guard, so the watch holds for the session instead of dying on a quiet outbox.

**Remainder here:** none — kol-fxr none — the `Last known` vs `## RETURNED` duplication is a dotfiles design call, recorded in its AGENT-CONTEXT.

