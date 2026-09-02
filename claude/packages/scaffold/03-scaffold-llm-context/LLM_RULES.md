# LLM Rules

The boot file for any repo carrying the `.kol/` agent-context convention. **Generic** — every
project-specific fact lives in `.kol/llm-context/`, never here. One source at
`~/.dotfiles/claude/packages/scaffold/03-scaffold-llm-context/LLM_RULES.md`, symlinked into each repo root.

---

## ⚠️ STARTUP PROTOCOL — READ THIS FIRST

**When the user says "read `LLM_RULES.md`" (or on session start):**

1. **READ** `.kol/llm-context/ARCHITECTURE.md` — load-bearing decisions + constraints.
2. **READ** `.kol/llm-context/AGENT-CONTEXT.md` — current project state.
3. **READ** the latest session log in `.kol/llm-context/session-log/` (newest by date).
4. **CHECK** `.kol/llm-context/session-bridge/` for `handoff-*.md`. If the newest handoff is
   newer than the newest session log, **read it too** (same-date: handoff wins). Otherwise skip.
   Full protocol: `.kol/llm-context/session-bridge/README.md`.
5. **STOP** and say "Context loaded. What would you like me to work on?"
6. **WAIT** for the user to specify the task.

**Do not:** skip the context files · start before the user names a task · propose anything that
contradicts `ARCHITECTURE.md` without flagging the contradiction first.

If the user asks "Do you understand?" / "Outline the task?" — answer with a plan before acting.

---

## 📢 BULLETIN (dated — newest first; prune entries older than a month)

Announcements every repo must hear at init. This file is symlinked into each repo root, so
one entry here reaches every agent. Cite the version, name the old behaviour, say what a repo
must do.

- **2026-08-31 · LINKED DEV: `kol-link <pkg>` runs a KOL package from the kol-ds-ui source, so a DS fix no longer needs a publish to be seen.** Until now a consumer had to wait for publish → version → bump → install before it could tell whether a DS change was right, and every wrong guess burned another version. From any repo that installs `@kolkrabbi/*` — in a monorepo, from the app's own folder (`kol-website/apps/web`, not the root) — `kol-link component` points `node_modules/@kolkrabbi/kol-component` at the source; `kol-link --status` shows what is linked, `kol-link --off` restores the published copy exactly. `package.json` is never touched, so the link is invisible to git, the other machine and CI. **The link is read-only from the consumer side: the DS agent still makes every DS edit** — a consumer editing linked source writes DS code without kol-ds-ui's gates and validators. On a lobby ticket, linked-and-working is 🟠 `addressed`; 🟢 still needs the published version, checked once, because a link skips the pack step. First link in a repo prints the `resolve.dedupe` / `optimizeDeps.exclude` lines its vite config needs — without them you get two Reacts (broken hooks, blames the wrong file) or a broken prebundle (missing icons). Detail: dotfiles `docs/scripts/22-kol-link.md`.

- **2026-08-27 · THEME CORE + FULL CONSUMPTION: `@kolkrabbi/kol-theme/core` ships in kol-theme 0.77.0, and "fully consuming KOL" is six greps.** The umbrella `@kolkrabbi/kol-theme` imports every domain pack — chess · workshop · foundry · dashboards · styleguide are 81 KB, 23 % of the theme, and plain CSS `@import`s never tree-shake — so an app that renders none of them swaps its umbrella import for `@import "@kolkrabbi/kol-theme/core"` (the app tier in the same cascade order; a domain pack it does render imports after it, `layer(components)`); the umbrella is unchanged for everyone else. And a repo checks whether it is fully on KOL with the six greps in kol-ds-ui `docs/documentation/00-overview/04-full-consumption.md` — packages, classes over `var(--kol-*)` in JSX, `:root` bindings exempt, no local duplicate of a shipped component, no hand-rolled chrome, type on the fault line — every grep empty = on KOL; what comes back is the list to work. Record a clean run as one line in your own ledger history.

- **2026-08-27 · FILTER GROUPS: the first `ContentFilters` group is ONE CATALOG COLUMN wide — not a hug.** The 0.104.3 law ("the first group hugs its chips") is overruled on the width only: the first group is a set width = one column of the catalog grid (`1fr` of `repeat(6, 1fr)` gap 24 — `(width − 120px) / 6`), so it sits over the first card and the flowing groups start over the second; by-position stays. Shipping via kol-ds-ui `ContentFiltersFirstGroupFixedWidth` — until that bump, don't restore a hug and don't file it again; a consumer can't reach the grid width from inside the filter row, so carry `group.className: 'w-40'` (160) meanwhile, as kol-monitor does.

- **2026-08-27 · CDN HOSTNAMES: build media URLs on `r2.` / `b2.` / `b2v.kolkrabbi.io` — not `media.` / `cdn.` / `vault.`.** `media.kolkrabbi.io` stopped being the R2 bucket on 2026-08-26; it now serves the kol-r2b2 admin app read-only, so an `<img>` on it 404s. `cdn.` / `vault.` still resolve but are deprecated. Any repo carrying the old names swaps and redeploys on its next build — kol-ds-ui, kol-apps and kol-vault were rewritten 08-15 but never redeployed. `kol-media-client` ≥0.1.2 already emits `r2.`.

- **2026-08-27 · CONTENT SET — which `ContentCard` / `ContentRow` variant replaces which old card.** The old cards are deprecated aliases (kol-ds-ui `docs/operations/01-release/04-retirements.md`); swap on your next bump, one variant per job: `default` — thumb · title · meta, a plain file/media tile (was `MediaCard` / `MediaRow`) · `catalog` — preview image · title · detail, expandable 2×2 with `expanded` + `expandedContent` (was kol-shell `GridCard`: presets, modules, patches, memory) · `print` — A4 artwork · title · detail (was `PrintGridCard`) · `article` — kicker · title · summary · tags · date, the Stack listing (was `ListingCard` / `ArticleCard`) · `work` — title · client · type · year, the portfolio shelf (was `WorkCard` / `WorkListItem`) · `typeface` — live specimen · name · styles · classification · year (was `TypefaceLibraryItem`). Cards live under `ContentFilters → ContentCollection`; see them side by side at the showcase `/sets/preview/content-card-comparison`.

- **2026-08-26 · FONT FOLDERS: git still tracks `public/fonts/Right-Grotesk/` capitalised in every repo that renamed on disk.** `kol-theme` ≥0.41.0 asks for `/fonts/right-grotesk/…` (98 URLs); the on-disk folder was lowercased 08-14 but a Mac is case-insensitive, so the index kept `Right-Grotesk/` and every Linux clone/deploy 404s all Right Grotesk fonts (found on kol-website + kol-ds-ui 08-26). Check: `git ls-files public/fonts | cut -d/ -f3 | sort -u` — any capital means do it. Fix is a case-only rename, which needs a temp name: `git mv public/fonts/Right-Grotesk public/fonts/rg-tmp && git mv public/fonts/rg-tmp public/fonts/right-grotesk` (same for `-ttf` / any other capitalised font dir), then commit. Git is the user's — hand him the commands. **✅ DONE (2026-08-27) in kol-ds-ui · kol-website · kol-fxr · kol-monitor · kol-mirror · kol-r2b2 · kol-studio · kol-chess — do NOT raise it again in those repos; run the check only in a repo not on this list.**

- **2026-08-15 · OPEN CALL — card collection `ListGridCards` in kol-ds-ui.** The DS is
  collecting every card rendered under a content-filter setup (filter bar + card listing) —
  cms, typefaces, stack, works, etc. A grid+list pair is NOT required; any card used this
  way qualifies. Screenshots to `~/dev/projects/kol-ds-ui/lobby/_assets/2026-08-15-list-grid-cards/`,
  entry appended to `~/dev/projects/kol-ds-ui/lobby/inbox/ListGridCards.md`.

---

## 🔔 Protocol update — 2026-07-11

The documentation + llm-context protocol is now **unified** across kol-system repos (most have upgraded):

- **Plans** live in their own folder `.kol/llm-plan/` — one `NN-slug.md` per plan (`01-parking-lot.md` = backlog). Not a single `llm-context/plan.md`.
- **`history.md` → `HISTORY.md`** — uppercase marks it a system/protocol file.

---

## What lives where

Everything project-specific is under `.kol/llm-context/` — this file never carries it:

- `ARCHITECTURE.md` — the project's load-bearing rules + invariants.
- `AGENT-CONTEXT.md` — what the project is, current state, gotchas, contracts.
- `HISTORY.md` — the *why* (decisions, alternatives). · `.kol/llm-plan/` — speculative plans (one `NN-slug.md` per plan).
- `session-log/` — concluded sessions. · `session-bridge/` — in-flight handoffs.
- `.kol/docs-framework/` — the kol-docs spec this repo's `docs/` conform to.

---

## House rules (every repo, every agent)

- **Log only when asked.** Session logs + `AGENT-CONTEXT` updates happen via `/log-work` on
  explicit request — never as a reflex at task end.
- **The user owns git.** Never run git or commit unprompted; leave the tree ready for them.
- **No over-engineering.** Make only what's asked; edit over create; delete dead code (no
  backwards-compat hacks); apply exact values when the user gives a concrete number.
- **Junk → gitignored `_tmp/`.** Scratch, screenshots, quarantined files never hit the repo root.
- **Filenames.** Protocol files UPPERCASE (`LLM_RULES.md`, `ARCHITECTURE.md`, `AGENT-CONTEXT.md`,
  `HISTORY.md`, `README.md`, `SKILL.md`); content kebab-case (plans `llm-plan/NN-slug.md`, session logs).
