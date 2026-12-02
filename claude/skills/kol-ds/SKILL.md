---
name: kol-ds
description: One word that means "the kol-ds-ui design system" — the repo, its 26 @kolkrabbi packages, its two styles (default and float), its consumers, rules and docs. Loads the orientation so the user never has to re-explain which system they mean. Triggered by /kol-ds (user-invoked only). Renamed from /kolds 2026-11-14.
---

# kol-ds — the design system, referenced in one word

Says: **we are talking about kol-ds-ui**, its packages, its two styles, and everything downstream of them. Stop asking which repo, stop re-deriving the topology.

## The facts this loads

| thing | value |
|---|---|
| repo | `~/dev/projects/kol-ds-ui` |
| what it is | the design system — **the** package publisher of the estate |
| packages (26) | `ls packages/` is the truth. Today: brand · brand-template · chess · component · content · controls · dashboards · deck · design-editor · foundry · framework · growth · hardware · icons · markdown · media-client · notes · print · resume · scrape · search · shell · store · styleguide · theme · workshop — all `@kolkrabbi/*` |
| two styles | **default** (the original look) and **float** (detached controls, sheets and windows over a scene). Float is mostly `variant="float"` on the default components, plus float-only parts. Map: `docs/documentation/04-compositions/24-float-system.md` + `25-float-spec.md` |
| component language | atoms → molecules → organisms (+ system packs). Levels and names: `docs/documentation/03-components/00-taxonomy.md`; every component: `01-inventory.md`. Parts are named by their KOL component (`Button`, `Input`, `Dropdown`, `TreeRow`…), never by what an app uses them for (no "Done", "Tool") |
| Figma library | ❖ library--kol-ds-ui `n48kE2bJtrFjl7wxst30xH`; the float file `879P1yBsBPqpdGI5a5v2Y5`; all file keys in `docs/operations/10-figma/01-file-setup.md`. Figma work follows `/kol-figma` |
| in-repo consumers | `showcase/` · `workbench/` · `apps/*` — the dogfood; they break first |
| its own docs | `docs/` (kol-docs framework; the vault is the law) · agent state in `.kol/llm-context/` |
| boot protocol | `LLM_RULES.md` — ARCHITECTURE → AGENT-CONTEXT → latest session log, then STOP and wait |
| lobby | `lobby/` at repo root — component specs staged for recreation (write side: `/lobby-ds`) |
| naming | it's **KOL**, never "DS" in code, comments or chat |

## On invocation

1. If the cwd is kol-ds-ui, follow `LLM_RULES.md` (context files first, then stop).
2. If it isn't, treat this as "the subject is the design system" and reason from the table above; read the repo's files before making claims about its code.
3. Never invent a package or component name — `ls packages/` and `01-inventory.md` are the set.
4. Before any work in the repo (an edit, a proposal, a Figma build), load `/kol-ds-claude`.
