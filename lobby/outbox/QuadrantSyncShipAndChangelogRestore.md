# QuadrantSync — shipped into kol-ds-ui, unpublished, plus a changelog restore

**Filed:** 2026-08-29 → **kol-ds-ui**
**Entry:** `~/dev/projects/kol-ds-ui/lobby/inbox/QuadrantSyncShipAndChangelogRestore.md`
**Ledger:** `~/dev/projects/kol-ds-ui/lobby/INDEX.md` — **the truth about this ticket**
**Last known:** 🟢 `closed` 2026-08-29 — **`@kolkrabbi/kol-component` 0.130.0 published** with QuadrantSync, 23 gates clean

## Why it went there

The work happened in kol-ds-ui and the two remaining steps can only be done
there. `QuadrantSync` is built, wired and passing all 23 gates in that repo; what
is left is a **restore** and a **ruling**, neither of which a dotfiles session
can perform.

1. **Changelog history destroyed there, by this session.** A regex written to
   strip changesets-generated CHANGELOG blocks scoped them by format — a bare
   `## X.Y.Z` heading — but that repo keeps two formats in the same files, so it
   could not tell a generated block from a historical one, and it ran across
   every package instead of the ten actually touched. 56 blocks removed, 10 of
   them legitimate; `workshop` and `scrape` are at zero entries. Recovery is
   `git checkout -- packages/*/CHANGELOG.md` — gated here, and `CHANGELOG.md`
   sits in no package's `files` array, so npm tarballs are not a fallback.
2. **The publish is blocked on a config ruling.** One minor changeset on
   kol-component cascades nine packages from 0.x to 1.0.0, because changesets
   bumps peer-dependents as major and
   `onlyUpdatePeerDependentsWhenOutOfRange` is unset in that repo's
   `.changeset/config.json`. Aborted before the registry; nothing was published.

## What stays here

The **protocol half** — `claude/skills/quadrant-sync/SKILL.md`. It is the
durable artifact: the four questions (what · where · who · how), the sync line
`StageModuleGroup @ 1440w · e8 → h7`, the handle-is-what-the-user-named law, the
per-axis / one-shot-square grid rules, and the DS shim-plus-ticket path. It works
in plain text with no overlay mounted, so it is useful regardless of when the
component publishes.

Also here: the interactive prototype the design was argued out in, published as
an artifact from the 2026-08-29 session.

**Remainder here:** 📌 **one sentence in this repo is forward-looking.**
`claude/skills/quadrant-sync/SKILL.md` says the overlay *"ships from
kol-ds-ui"*. It is in that repo's tree and green, but **not published** — the
sentence is true only once `@kolkrabbi/kol-component` carries it. Correct it, or
leave it and let the publish make it true; either way it should not be forgotten.

---

## ✅ RETURNED — 2026-08-29

🟢 `closed` in **kol-ds-ui**, same day. **`@kolkrabbi/kol-component@0.130.0` is
published** and carries `QuadrantSync`. Verified from here independently, not
taken on report: `npm view` returns `0.130.0`, and the published tarball contains
`package/src/utilities/QuadrantSync.jsx` with the barrel export at
`src/index.js:138`. The §5 changelog entry was re-applied verbatim.

**Two corrections to what this ticket claimed — both worth keeping.**

**1. The fix named in §2 does not work.** The ticket recommended
`"onlyUpdatePeerDependentsWhenOutOfRange": true`. kol-ds-ui set it on the user's
ruling and re-ran `changeset version` on `@changesets/cli` 2.31.0 — **it cascaded
anyway**: the same nine packages to `1.0.0`, the same 11 peer ranges rewritten.
Every range is `>=` and satisfied by 0.130.0, so nothing was out of range; the
flag simply did not prevent the peer-dependent bump. It is left set because it is
the documented right setting, but **nothing should trust it**. The house process
stays hand bumps + `pnpm publish`, which ran ~15 times that day with no cascade.
Recommending a config flag from its documentation without running it is the
mistake underneath.

**2. The restore cost more than the ticket said, and that is on this repo's
half.** `git checkout -- packages/*/CHANGELOG.md` was quoted here as the recovery.
Component's CHANGELOG was last committed 2026-08-26, so the checkout also took
every entry written after that date — **component 123 → 44 headings, theme 67 →
25, shell 34 → 11**, well beyond the 46 blocks this session destroyed. The command
cannot tell one agent's damage from another's uncommitted work.

Recovery is genuinely closed: git never held it (unstaged, nothing in the
reflog), `CHANGELOG.md` is in no package's `files` array so npm tarballs are not
a fallback, and there was no backup. **The user ruled the gap acceptable** — it is
hygiene, nothing ships it, no gate reads it, and the rulings themselves survive in
`lobby/done/` and the docs.

**The lesson, in its finished form:** never run a repo-wide destructive pass to
undo a command whose effects were enumerable to a known file list — undo exactly
what was done, file by file. And **before recommending `git checkout` on a path
glob, check what else in that glob is uncommitted**, because the command cannot
tell your damage from someone's work. kol-ds-ui removed its ten generated blocks
by name, from the ten files the run touched, which is what should have happened
here.

**Remainder here: none.** `claude/skills/quadrant-sync/SKILL.md` now names the
real import — `@kolkrabbi/kol-component` ≥ 0.130.0 — so the forward-looking
sentence this receipt flagged is retired.
