# skills — quick reference

Filter: `ref-skill <word …>` · slash commands are **user-invoked**
`## keys` is the chat keybindings — not slash commands

## reply — bullet

| keys    | does                                        |
|---------|---------------------------------------------|
| /bullet | reformat the last reply into lists/tables   |

----
doc: docs/operations/systems/claude-harness/INDEX.md

## init — ag-init agent-init

| keys        | does                                     |
|-------------|------------------------------------------|
| /ag-init    | load the repo's agent context            |
| /agent-init | same, long name                          |

## mode — goal · jana · rosa · yona · nala

what the agent may DO this turn — the three sisters escalate

| keys        | does                                     |
|-------------|------------------------------------------|
| /jana       | answer only — zero tool calls            |
| /r          | short answer, no action — 1–2 sentences  |
| /m          | facts only — data, no words, no action   |
| /peer       | ask another repo's session, report, wait |
| /rosa       | research WITH tools, change NOTHING      |
| /yona       | rosa, but the SHORT answer               |
| /nala       | + scratch writes — the answer is a diff  |
| nala scope  | copies · dry-runs · lint the copy        |
| nala never  | the live tree · reload · install         |
| /kol-goal   | goal the Stop hook won't let you abandon |
|             | `- [ ]` items — `done` refused till all ticked |
| /g          | alias of /kol-goal                       |
| /kol-goal-force | + refuses the ask-shaped exit — YOU decide |

## kol-ds

| keys        | does                                        |
|-------------|---------------------------------------------|
| /kol-ds     | the design system — 26 packages, 2 styles   |
| /kol-ds-claude | the kol-ds-ui orientation gate      |

## glance — scan bump ticket status plan

| keys        | does                                        |
|-------------|---------------------------------------------|
| /scan       | are the KOL packages behind — read-only     |
| /bump       | apply them · KOL only · nothing else        |
| /ticket     | this repo's lobby, 3 lines · queued · owed  |
| /status     | open + parked, one line — read-only         |
| /plan-shape | plan canon · W › phase › list · close rule  |
| /p          | alias of /plan-shape                        |

each answers ONE question and reports nothing else

## lobby

| keys        | does                                          |
|-------------|-----------------------------------------------|
| /lobby      | the router — file · read · audit              |
| /lobby-list | READ this repo's queue, start nothing         |
| the family  | 4 writers · icon · hygiene — see `ref-lobby`  |

the whole system — states, where things go, the law: `ref-lobby`

## maintain — log journal handoff

| keys          | does                                      |
|---------------|-------------------------------------------|
| /ref-admin    | add an entry to any ref card              |
| /log-work     | session log (retrospective)               |
| /arc          | sort _local into retired or trash         |
| /playbook     | live work journal entry                   |
| /log-work-handoff | forward-looking state, mid-arc        |
| /log-work-milestone | close of an arc                     |
| /bulletin     | announce to every repo's agent at init    |

## build — scaffold docs icon voice

| keys                 | does                                     |
|----------------------|------------------------------------------|
| /scaffold-dev-stack  | new Vite + React + Tailwind project      |
| /scaffold-dev-stack-kol | same, on the published KOL packages   |
| /dev-ip-host         | dev page on the phone · host: true      |
| /repo-layout         | layout onto the KOL frame · site · app  |
| /kol-print           | md → Kolkrabbi PDF · DOCX · MD          |
| /voyager             | fake client data from VOYAGER, live     |
| /scaffold-llm-context | add .kol/llm-context to a repo          |
| /scaffold-docs-system | stand up a repo's docs/ vault           |
| /kol-migrate-structure | legacy layout → .kol/                  |
| /kol-docs-md         | one doc to the kol-docs framework        |
| /kol-docs-fm         | frontmatter only                         |
| /kol-docs-overview   | the whole kol repo structure             |
| /front-door          | what a visitor/crawler/share card sees   |
| /app-icon            | an app's home-screen icon + favicon      |
| /export-specs        | image export sizes · @Nx · social        |
| /frame-specs         | frame sizes · 400–2000 widths · Hug      |
| /kol-goal-artifact   | reference → frame · brief · render check |
| /tone-of-voice       | write or review in the KOL voice         |
| /upig                | u publish, i git                         |

## cdn — r2 b2 bucket

| keys              | does                                    |
|-------------------|-----------------------------------------|
| /kol-cdn-overview | which provider, which bucket            |
| /kol-bucket-r2    | browse · fetch · upload kol-media       |
| /kol-bucket-b2    | browse · fetch · upload the B2 bucket   |

## keys — undo draft stash

| keys   | does                                     |
|--------|------------------------------------------|
| ctrl+- | UNDO the input buffer — recovers a draft |
| cmd+z  | same undo, mac reflex                    |
| ctrl+s | stash the draft                          |
| cmd+s  | same stash                               |
| ctrl+g | open the draft in $EDITOR                |
| ctrl+l | clear input                              |
| ctrl+c | interrupt — CANNOT be rebound            |

cmd+z · cmd+s added 2026-08-01 after a ctrl+c ate a long draft
config `claude/keybindings.json` → `~/.claude/keybindings.json`

----
doc: docs/operations/systems/claude-harness/INDEX.md
