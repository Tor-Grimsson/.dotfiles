---
title: Every write and read path — skills, scripts, and which to reach for
type: reference
status: active
updated: 2026-08-01
description: The lobby-* skill family, bin/lobby, and clip-drop.sh — what each one writes, what each one reads, how to pick between them, and the checklists a writer and a closer each owe every time.
tags:
  - project/dotfiles
  - domain/tooling
  - pattern/cli
related:
  - "[[INDEX|Lobby]]"
  - "[[02-lifecycle|the ticket protocol]]"
  - "[[scripts/16-capture|clip-drop]]"
  - "[[operations/systems/claude-harness/02-skills|skills]]"
---

## Pick by what you have in your hand

| you have | reach for |
|---|---|
| a **conversation** — a finding with context, evidence, reasoning | `/lobby-<repo>` |
| a **screenshot** on the clipboard | `clip-drop.sh --<flag> NAME` |
| a **component** to hand to the design system | `/lobby-ds` |
| an **SVG icon** to promote into the shared set | `/lobby-icon` |
| nothing — you want to *see* the queue | `/lobby-list` · `bin/lobby` · `prefix Ctrl+K` |
| a queue you suspect has drifted | `/lobby-hygiene` |
| no idea | `/lobby` — the router asks |

## The skills

| skill | side | destination | emits |
|---|---|---|---|
| `/lobby` | router | — | asks: file · read · audit, then delegates |
| `/lobby-list` | read | current repo | the queue as a table; **does not start the work** |
| `/lobby-dotfiles` | write | dotfiles | a ticket from the conversation |
| `/lobby-humpty` | write | humpty | a behaviour brief, **user's wording verbatim** |
| `/lobby-web` | write | kol-website | a ticket from the conversation |
| `/lobby-ds` | write | kol-ds-ui | a component **spec to rebuild from**, not source |
| `/lobby-icon` | write | kol-ds-ui icon set | the **cleaned SVG** itself |
| `/lobby-hygiene` | audit | any | ledger-vs-reality diff, both directions |

Old names (`/kol-lobby`, `/kol-lobby-icon`, `/kol-lobby-hygiene`) still resolve for one cycle. The `kol-` prefix was dropped because it meant "design-system-specific" in two of them and "generic" in a third.

### Why `/lobby-ds` emits a spec and `/lobby-icon` emits a file

Consumer JSX carries app-specific wiring — fetch, routing, local state — and sometimes non-DS tokens. The design system recreates clean rather than importing mess, so the ticket is a **brief**. An icon is just an SVG: there is nothing to re-author, so the ticket carries the cleaned file.

### Why `/lobby-humpty` quotes verbatim

humpty's own rule: a brief's value **is** the user's exact wording. Paraphrasing a complaint about the agent's behaviour, *by that agent*, launders the evidence. Quote, then annotate separately.

## The scripts

| script | does |
|---|---|
| **`bin/lobby`** | fzf menu across every registered lobby — list · open · file · move. `prefix Ctrl+K`. Reads the registry, never a hardcoded list. `--outbox` prints the receipts: what each repo filed elsewhere and what came back with a remainder. `--counts` is the one-screen table; `--lint` checks the six ledger sections everywhere and exits 1 on drift. |
| **`bin/lobby --watch`** | the live channel, armed by `/ag-init` step 6b as `lobby --watch --once` in a background job — it exits on the first event and is restarted (a `Monitor` is capped at 30 min; a background job is not). **THIS repo, both directions.** *In:* `LOBBY TICKET — <slug> → <repo> · queued` when one lands in our inbox. *Out:* `LOBBY OUT — <slug> → <dest> · inbox → done` **every time a ticket we filed moves at its destination**, and `LOBBY RECEIPT — …` when the answer is finally written back. Stays armed for the session. |
| **`bin/clip-drop.sh`** | clipboard image → `<lobby>/inbox/NAME.md` + `<lobby>/_assets/`, **and appends the ledger row**. Flags derive from the registry: `--dotfiles`, `--humpty`, `--kol-website`, `--kol-ds-ui`; `--lobby` lists them. |
| **`bin/ref-lobby`** | the one-screen card — `ref-lobby states`, `ref-lobby where`, `ref-lobby file` |

## The registry is the only source of the list

`files/folders.md` § `lobby`. `clip-drop.sh` parses it at runtime, `bin/lobby` reads it, the skills read it. Eleven rows as of 2026-09-03 — `kol-client-olina` and `kol-client-hrafn` joined that day, both directions from the first hour so neither repeats the kol-monitor pattern of piling up receipts under no ledger. Nothing carries a copy — a hardcoded duplicate is how `ref-pick` silently lost three cards, and the same class of bug had `/lobby`'s "known lobbies" table three rows behind reality.

## What a writer must do, every time

1. Write `<lobby>/inbox/<slug>.md` — the entry shape in [[04-conventions|04-conventions]], with a `staged:` date.
2. Append the ledger row to `<lobby>/INDEX.md` at 🔵 `filed`.
3. Add a `History` line.
4. **Write the receipt in the filing repo** — `<this repo>/lobby/outbox/<same-slug>.md`, plus its row under **Filed elsewhere** in this repo's own ledger. Skip only when the current repo has no `lobby/` at all, and say so in the report.
5. **Tell the destination repo.** `ListAgents`; if a session is live there, `SendMessage` it the slug, the one-line ask and the ledger path. No live session → one line saying so; the row is enough.
6. Tell the user what landed, where, and that it is **not** started.

### The hook — `claude/hooks/lobby-peer.sh` (2026-08-15)

`PostToolUse(Write|Edit)`, registered globally. It fires the moment a file is written into **any
registered lobby's `inbox/`** and injects steps 2, 4 and 5 by name, with the real paths filled in.
It reads `files/folders.md` § `lobby` — the same catalog `bin/lobby` and `clip-drop.sh` parse — so
a newly registered lobby is covered with no code change. Fail-open and silent on any other write.

**Step 5 is the part that did not exist.** Until this hook, a filed ticket sat in a folder until
somebody happened to boot that repo and run `/ag-init` — the queue was a dead drop. Sessions can
message each other directly, so the ticket now arrives as a message and the folder is only the
record. The hook cannot send the message itself (a shell hook has no agent tools); it names the
obligation at the exact moment the file lands, which is the difference between a law and a habit.

Steps 2–4 are not optional bookkeeping. An entry without a row is drift the moment it lands, and a ticket without a receipt is the same drift one repo over ([[02-lifecycle|02-lifecycle]] law 5).

## What a closer must do, every time

The mirror of the above, and the half that was missing until 2026-08-01:

1. Append `## ✅ RESOLUTION — <date>` to the entry, meeting **this** repo's bar.
2. Move it to `done/` (or `archive/`), update the ledger row, fix the count, add the History line.
3. **Return the receipt** — open the filing repo's `lobby/outbox/<slug>.md`, append `## ✅ RETURNED — <date>`, rewrite its `Last known` line, and name the **remainder**: what that repo still owes, or `none`. The field is never omitted.
4. No receipt there to return (a ticket filed before this existed, or by `clip-drop.sh` from a repo with no lobby)? **Write one**, dated from the entry's `staged:` line, going straight to `## ✅ RETURNED`.
5. **Tell the filing repo.** `ListAgents`; if a session is live there, `SendMessage` it the slug, the shipped version and its remainder. No live session → one line saying so; the receipt is enough.

Step 3 is [[02-lifecycle|02-lifecycle]] law 2 in its second direction. The entry header's `from a <repo> session` line is what tells you where to send it.

Step 5 is step 3's other half, and mirrors the writer's step 5 exactly. A receipt written into a folder nobody has opened is the same dead drop a filed ticket was before `lobby-peer.sh` existed — the filer's remainder waits for someone to boot that repo. Closing a ticket without telling the filer is the pipeline's whole point, missed.

### The hook — `claude/hooks/lobby-return.sh` (2026-08-15)

`PostToolUse(Bash)`, registered globally. It fires on `pnpm publish` inside any repo with a
registered lobby holding live tickets, and injects steps 1–5 with the real paths filled in.

**Publish is the anchor** — not the receipt write, not the ledger edit. A close is only real once a
version ships (this estate's bar for 🟢 is a cited version), the publish always happens, and
"remember to return the receipt" demonstrably does not. Hooking the receipt write would only fire
once the agent had already remembered the thing it forgets.

Candidates come from the live `inbox/`: at publish time a ticket being closed is still there,
because its resolution cites the version the publish just created. Nothing live → the publish closes
nothing → silent. Registry-driven and fail-open like its two siblings.

**The set is now closed in all three directions:** `lobby-peer.sh` (filing → tell the destination) ·
`lobby-inbox.sh` (arrival → announce the queue) · `lobby-return.sh` (closing → tell the filer).

### 🗄️ collections are invisible to both reading hooks (2026-08-15)

A 🗄️ collection is not queue work — it never closes, and it must never be announced or started.
`lobby-inbox.sh` and `lobby-return.sh` both skip any `inbox/` entry whose heading carries 🗄️, by
reading the head of the file rather than parsing the ledger.

This fixes a defect that stood for three sessions: the session-start hook counted files, so
`ListGridCards` — filed explicitly as a collection with **DO NOT WORK** in its own title — was
announced as queued work at every boot. It had also begun stamping the publish window on arrival,
which is the second reason the skip matters: a collection is not an event, and must not open one.
