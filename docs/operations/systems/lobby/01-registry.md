---
title: The four lobbies — paths, flags, and what belongs where
type: reference
status: active
updated: 2026-12-03
description: The registered lobbies (dotfiles, humpty, kol-website, kol-ds-ui), how a flag name is derived from a path, what belongs in each queue, and how a fifth repo joins.
tags:
  - project/dotfiles
  - domain/tooling
related:
  - "[[INDEX|Lobby]]"
  - "[[03-tooling|skills + scripts]]"
  - "[[operations/systems/repo-map/01-repos|the repo table]]"
---

## The registry lives in one place

`~/.dotfiles/files/folders.md` § `lobby` is the **single catalog**. `clip-drop.sh` parses it at runtime; the skills read it; `bin/lobby` reads it. Nothing hardcodes the list — a hardcoded copy is exactly how `ref-pick` silently lost three cards.

## The seventeen

| lobby | path | flag | skill | holds |
|---|---|---|---|---|
| **dotfiles** | `~/.dotfiles/lobby` | `--dotfiles` | `/lobby-dotfiles` | tooling · scripts · configs · ref cards · the desk |
| **humpty** | `~/dev/projects/kol-dumpty/humpty/lobby` | `--humpty` | `/lobby-humpty` | agent behaviour — muzzle, output discipline, gates, laws ignored |
| **kol-website** | `~/dev/projects/kol-website/lobby` | `--kol-website` | `/lobby-web` | site content · UI issues |
| **kol-ds-ui** | `~/dev/projects/kol-ds-ui/lobby` | `--kol-ds-ui` | `/lobby-ds` | component specs · tokens · design-system behaviour |
| **kol-mirror** | `~/dev/projects/kol-mirror/lobby` | `--kol-mirror` | — | mirror surface — UI, app shell, DS consumption |
| **kol-monitor** | `~/dev/projects/kol-monitor/lobby` | `--kol-monitor` | — | `monitor.kolkrabbi.io` — UI, app shell, DS consumption |
| **kol-r2b2** | `~/dev/projects/kol-r2b2/lobby` | `--kol-r2b2` | — | R2/B2 buckets — content, upload pipeline, manifests, Pages deploys |
| **kol-fxr** | `~/dev/projects/kol-fxr/lobby` | `--kol-fxr` | — | the design editor (`@kolkrabbi/design-editor`) — UI, app shell, DS consumption |
| **kol-chess** | `~/dev/projects/kol-chess/lobby` | `--kol-chess` | — | the chess app — UI, engine, DS consumption |
| **kol-client-olina** | `~/dev/projects/kol-client/kol-client-olina/lobby` | `--kol-client-olina` | — | Olina Projects single-page site — UI, content, KOL package consumption |
| **kol-client-hrafn** | `~/dev/projects/kol-client/kol-client-hrafn/lobby` | `--kol-client-hrafn` | — | the Hrafn Garðarsson portfolio — UI, content, KOL package consumption |
| **kol-noter** | `~/dev/projects/kol-docs/kol-noter/lobby` | `--kol-noter` | — | the local-first notes app — UI, note/content components, DS consumption |
| **kol-branding** | `~/dev/projects/kol-branding/lobby` | `--kol-branding` | — | the brand hub — research data and pages, brand-guide template, Kolkrabbi designs, DS consumption |
| **kol-studio** | `~/dev/projects/kol-studio/lobby` | `--kol-studio` | — | the studio app — résumé treatments + export kit, business data, dashboard, DS consumption |
| **kol-atlas** | `~/dev/projects/kol-atlas/lobby` | `--kol-atlas` | — | the Atlas Brand Identity workspace — pages, the markdown engine, the quote, DS consumption |
| **kol-hq** | `~/dev/projects/kol-hq/lobby` | `--kol-hq` | — | the estate overview — cross-repo planning, structure, the repo map |
| **kol-foundry** | `~/dev/projects/kol-foundry/lobby` | `--kol-foundry` | — | the TG typefaces, proofs and specimens, the foundry tools — kol-kerner, kol-specimen |

**kol-foundry** joined **2026-12-03**, both directions; its three 2026-11-08 kol-ds-ui tickets (`TypeTester`, `IdentityFoundry`, `KolPageShrinksInPageShell`) have receipts under a ledger.

**kol-hq** joined **2026-10-27**, both directions, the day the repo was scaffolded — the estate overview, so cross-repo plans have a queue of their own.

**kol-atlas** joined **2026-10-24**, both directions; its five 2026-10-19/20 receipts (four to kol-ds-ui, one to kol-website) finally have a ledger above them — the kol-monitor pattern again, five days in.

**kol-studio** joined **2026-10-23**, both directions; its four 2026-08-26 kol-ds-ui receipts finally have a ledger above them.

**kol-branding** joined **2026-10-22**, both directions; its three earlier kol-ds-ui tickets (`MediaGalleryModes`, `TextFold`, `ColorRampNarrowCaptions`) got receipts the same day.

**kol-noter** joined **2026-09-04**, both directions from the first day, in the same session that converged the repo onto `.kol/` and filed its first ticket — `note-component-extraction-lead` → kol-ds-ui, asking DS to set the terms before 51 component specs get written.

**kol-client-olina** and **kol-client-hrafn** joined **2026-09-03**, both directions at once — `inbox/` and `outbox/` from the first day, so neither repeats the kol-monitor/kol-fxr pattern of accumulating receipts under no ledger. `kol-chess` was registered 2026-08-30 and had been missing from this table and from [[05-lookup|05-lookup]] since. The last three of the original set joined **2026-08-15**. None has a `/lobby-<name>` skill yet — per step 4 below, `clip-drop.sh --<flag>` covers a repo that files occasionally, and a skill is earned by receiving tickets often.

**kol-fxr** joined **2026-08-27** — the kol-monitor case repeated: twenty-two receipts into kol-ds-ui, kol-mirror and kol-monitor had sat in its `outbox/` since 2026-08-09 with no ledger and no `inbox/`, invisible to `bin/lobby` and skipped by `lobby-close` until the ledger and the registry row were written.

Every one is both a **destination** (its `inbox/`) and a **filer** (its `outbox/`) — the roles are per-ticket, not per-repo. dotfiles received `agent-init-docs-index` from kol-ds-ui and filed `goal-loop-is-repo-scoped`'s re-home in the same week. **kol-monitor joined as a pure filer**: four receipts into kol-ds-ui sat in its `outbox/` from 2026-08-12 onward with no ledger and no `inbox/` above them, so `bin/lobby` could not see the lobby at all — a reminder that the registry row and the ledger are what make a folder a lobby, not the folder.

The **flag** is derived, not declared: the last path segment before `/lobby`, minus a leading dot (`lobby_flag()` in `clip-drop.sh`). `~/.dotfiles/lobby` → `dotfiles`. Add a registry row and the flag falls out.

The **skill name** is the flag, shortened only where the flag is unwieldy: `kol-website` → `/lobby-web`, `kol-ds-ui` → `/lobby-ds`. Those two aliases are the *only* place the two vocabularies differ, and the mapping is stated here so it stays findable.

## How a fifth repo joins

1. `mkdir -p <repo>/lobby/{inbox,done,archive,outbox,_assets}`
2. Copy a ledger — `~/.dotfiles/lobby/INDEX.md` is the reference implementation; change the title, the flag, and the **bar for closed**. Keep **all six sections** (`States` · `Queue` · `Closed` · `Archived` · `Filed elsewhere` · `History`) even when empty — a missing section is a place a record cannot be written, so the record is lost rather than visibly absent. Then run **`bin/lobby --lint`**, which checks the six across every registered ledger and exits 1 on drift. Spec: [[04-conventions|04-conventions]] § The ledger's sections.
3. Add the row to `files/folders.md` § `lobby`. The `clip-drop.sh` flag now works with no code change.
4. Add a `/lobby-<name>` skill only if the repo will receive tickets *from elsewhere often*. `clip-drop.sh --<flag>` covers the occasional case without one.
5. Add the row to the table above and to [[05-lookup|05-lookup]].

## Not registered, and why

| path | status |
|---|---|
| `~/dev/projects/_kol-lobby` | **the ancestor.** A pre-system dumping ground — loose notes (`kol-ds-nested-theming-fix.md`, `format-text-nvim.txt`), four project folders, a screenshot. Untracked, backed by nothing. It is what the lobby system replaces. Needs triage: each item belongs in a real lobby or in the bin. |
| `~/dev/projects/kol-dumpty/lobby` | family-level, **not inside a repo** — anything there is untracked. Treat as misfiled and name the repo it belongs in. |
| `kol-dumpty/jabberwocky/lobby` | agent-OS port notes. Real, but not in the registry — reachable only by hand. Register it or fold it into humpty. |

## Sibling ledgers that predate the standard

**humpty** ran its own four-state ledger (`LEDGER.md`: `filed → researched → addressed → verified`) before this system existed, and its `verified` bar — *a measurement in `06-measure/_results/`, not an opinion* — is stricter than the standard and stays. **kol-ds-ui** ran `INDEX.md` with `parked` / `USER RULING` / `NEEDS RULING`. Both are absorbed rather than overwritten: see [[02-lifecycle|02-lifecycle]] § Per-repo bars.

**Absorbed is not the same as absorbed *silently*, and that cost a state.** humpty also ran `retired` — closed without a fix, with the reason written down — and it was absorbed in practice onto ⚪, the glyph the ladder had already given `parked`. Renaming a rung is safe: `researched` and `verified` are `read` and `closed` under local names, and the emoji still means one thing. **`retired` was never a rename — it was a sixth ending**, and folding it onto a fifth made one glyph mean both *revisitable* and *terminal* across four ledgers. It is its own state, ⚫, since 2026-08-01. The lesson generalises: when a repo's dialect carries a word the ladder has **no rung for**, that is a gap in the standard, not a local flavour to map onto the nearest neighbour.
