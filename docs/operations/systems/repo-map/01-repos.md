---
title: Repo table — what each one is
type: reference
status: active
updated: 2026-10-27
description: One row per repo — hand-kept meaning (what it is, what it connects to) plus a generated structure block (docs/.kol/memory/package presence) refreshed by repo-map.sh. Meaning is authored; structure is derived; drift is flagged, never silently rewritten.
tags:
  - project/dotfiles
  - domain/tooling
related:
  - "[[INDEX|repo map]]"
---

# The repos

**Meaning is hand-kept** (READMEs are mostly Vite boilerplate — worthless as a source). **Structure is generated** by `repo-map.sh` into the block at the bottom. If a row here says something the code contradicts, the row is wrong — fix it here.

## Top level

| repo | what it is | wires to |
|---|---|---|
| **kol-ds-ui** | the design system — 15 published packages under `@kolkrabbi/*` (component · framework · icons · theme · content · store · dashboards · foundry · styleguide · workshop · brand · chess · media-client · scrape · brand-template), plus in-repo `showcase/` + `workbench/` that dogfood them | publishes to → website · chess · ds-fxr · its own showcase/workbench |
| **kol-website** | the public site (`apps/web`) — the biggest package consumer, 10 of them | consumes ds-ui packages |
| **kol-chess** | the chess app — and publishes `@kolkrabbi/kol-chess` back into the set | consumes 6 ds-ui packages · publishes 1 |
| **kol-fxr** | `editor.kolkrabbi.io` — the fx/editor surface (was `kol-ds-fxr`, renamed on disk; map caught up 2026-08-14) | consumes 4 ds-ui packages |
| **kol-vault** | the personal Obsidian vault — markdown, not code; the law lives in `_system/_kol-rules/` | read by the desk widgets (`desk-notes.md`) |
| **kol-glass** | the aggregator lens — owns nothing, symlinks every repo's `docs/` and `.kol/llm-memory/` into one vault | symlinks everything · `sync.sh` regenerates |
| **kol-monitor** | `monitor.kolkrabbi.io` — the live monitoring surface | consumes ds-ui packages |
| **kol-mirror** | the mirror surface | consumes ds-ui packages |
| **kol-atlas** | client repo — the Atlas Brand Identity workspace (atlas.kolkrabbi.io) | consumes ds-ui packages |
| **kol-branding** | research — the brand hub: research data and pages, brand-guide template | consumes ds-ui packages |

## kol-apps/ — the family (20 repos)

Clients, experiments and one-offs. No shared build; each is standalone. Names are written out longhand on purpose — the drift check greps this file, so brace shorthand would hide a repo from it.

**Client work:** `kol-client-ac` · `kol-client-acyr-website` · `kol-client-aftra` · `kol-client-canalix` · `kol-client-canalix-contract` · `kol-client-kolkrabbi`.

**Tools / experiments:** `kol-chrome-vcap` · `kol-docs` · `kol-docs-md` · `kol-docs-noter` · `kol-draw-3d` · `kol-editor-radar` · `kol-labs-single` · `kol-lightroom` · `kol-modulator` · `kol-radial` · `kol-svg-distress` · `kol-years`.

Live surfaces: `kol-chrome-vcap` → vcap.kolkrabbi.io.

`kol-mirror` and `kol-monitor` were listed here until 2026-08-14; both actually sit at **top level** on disk, so they have Top-level rows now.

## kol-dumpty/ — the agent stack (3 repos)

| repo | what it is | you go here when |
|---|---|---|
| **humpty** | the muzzle — reuse-first doctrine, the 4-level dial, `st`/`stf`/`stfu` clamps, the permission gate, the hooks that enforce them | the agent writes word soup, buries the lead, ignores a law, or a gate misfires |
| **jabberwocky** | the agent OS — init · context economy · journaling · memory · plans · docs framework · human tier · behavior · routing | the agent's *structure* is wrong: how it boots, journals, remembers, plans |
| **memory-glass** | the memory template — git-backed, symlinked, shared across repos and machines | the memory *mechanism* needs changing (not its content) |

⚠ **`kol-dumpty/` is not a repo** — it's a plain folder holding three. Anything living directly in it (e.g. `lobby/`) is untracked and backed by nothing.

## Leaving

- `_kol-out/kol-r2b2` — outdated; its work now lives in **kol-website**.
- `kol-acyr-website` — going out.
- `kol-olina` — going out.

## Not repos

`_kol-lobby` · `_kol-quick` · `kol-ds-type` · `kol-studio` — folders under `~/dev/projects` that are neither repos nor families. Either they should be, or they should move; flagged 2026-07-30, undecided.

Generated per machine by `repo-map.sh --update` — each machine refreshes only its own block. Do not hand-edit inside the markers.

<!-- GENERATED:iMac -->

### iMac — the live estate (`repo-map.sh --update`, 2026-08-14)

30 repos · 2 families

| repo | docs | .kol | memory | package |
|---|---|---|---|---|
| `kol-apps/kol-chrome-vcap` | ✓ | · | · | · |
| `kol-apps/kol-client-ac` | ✓ | · | · | ✓ |
| `kol-apps/kol-client-acyr-website` | ✓ | · | · | ✓ |
| `kol-apps/kol-client-aftra` | ✓ | · | · | ✓ |
| `kol-apps/kol-client-canalix` | ✓ | · | · | ✓ |
| `kol-apps/kol-client-canalix-contract` | ✓ | ✓ | · | ✓ |
| `kol-apps/kol-client-kolkrabbi` | ✓ | · | · | ✓ |
| `kol-apps/kol-docs` | · | · | · | ✓ |
| `kol-apps/kol-docs-md` | ✓ | · | · | ✓ |
| `kol-apps/kol-docs-noter` | ✓ | · | · | ✓ |
| `kol-apps/kol-draw-3d` | ✓ | · | · | ✓ |
| `kol-apps/kol-editor-radar` | ✓ | · | · | ✓ |
| `kol-apps/kol-labs-single` | ✓ | · | · | ✓ |
| `kol-apps/kol-lightroom` | ✓ | · | · | ✓ |
| `kol-apps/kol-modulator` | ✓ | · | · | ✓ |
| `kol-apps/kol-radial` | ✓ | · | · | ✓ |
| `kol-apps/kol-svg-distress` | ✓ | · | · | ✓ |
| `kol-apps/kol-years` | ✓ | · | · | ✓ |
| `kol-chess` | ✓ | ✓ | ✓ | ✓ |
| `kol-ds-ui` | ✓ | ✓ | ✓ | ✓ |
| `kol-dumpty/humpty` | ✓ | ✓ | · | · |
| `kol-dumpty/jabberwocky` | ✓ | ✓ | · | · |
| `kol-dumpty/memory-glass` | ✓ | ✓ | · | · |
| `kol-dumpty/ubu-roi` | · | · | · | · |
| `kol-fxr` | ✓ | ✓ | · | ✓ |
| `kol-glass` | · | ✓ | · | · |
| `kol-mirror` | ✓ | ✓ | · | ✓ |
| `kol-monitor` | ✓ | ✓ | · | ✓ |
| `kol-vault` | · | · | · | · |
| `kol-website` | ✓ | ✓ | ✓ | ✓ |

<!-- /GENERATED:iMac -->

<!-- GENERATED:MBP -->

### MBP — the live estate (`repo-map.sh --update`, 2026-10-27)

12 repos · 1 families

| repo | docs | .kol | memory | package |
|---|---|---|---|---|
| `_kol-out/kol-r2b2` | ✓ | ✓ | · | ✓ |
| `kol-acyr-website` | ✓ | · | · | ✓ |
| `kol-atlas` | ✓ | ✓ | · | ✓ |
| `kol-branding` | ✓ | ✓ | · | ✓ |
| `kol-chrome-vcap` | ✓ | · | · | · |
| `kol-ds-ui` | ✓ | ✓ | ✓ | ✓ |
| `kol-fxr` | ✓ | ✓ | · | ✓ |
| `kol-mirror` | ✓ | ✓ | · | ✓ |
| `kol-monitor` | ✓ | ✓ | · | ✓ |
| `kol-olina` | ✓ | ✓ | · | ✓ |
| `kol-studio` | ✓ | ✓ | ✓ | ✓ |
| `kol-website` | ✓ | ✓ | ✓ | ✓ |

<!-- /GENERATED:MBP -->
