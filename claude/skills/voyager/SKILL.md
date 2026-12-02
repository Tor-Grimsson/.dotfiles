---
name: voyager
description: Fill nondescript client data from VOYAGER — the KOL design system's fake client (an invented Icelandic expedition company) in kol-ds-ui/apps/voyager-fixture — instead of inventing a client. Names, contact, address, legal entity, bio, timeline, press, social, vendors, palette, type, marks. Read live from the fixture every time, so it follows the DS. Use on /voyager, or whenever a build, mockup, template, test or doc needs placeholder client or business data.
---

# voyager — the fake client, read live

Never invent a client. VOYAGER is the one: **Voyager Expeditions ehf**, founder Hekla Sveinsdóttir, Reykjavík, every URL on `.example`. It lives in `~/dev/projects/kol-ds-ui/apps/voyager-fixture/src` and the DS changes it — so read it, never copy it into a skill, a note or memory.

## 1. Pick the route

| the work is | do |
|---|---|
| an app inside the kol-ds-ui workspace | import it: `import { VOYAGER, BRAND_INFO } from 'voyager-fixture'` (exports: `.` `./brand` `./guide` `./business` `./assets` `./fonts.css`) |
| anything else — a doc, a template, another repo, a mock | read values with the CLI below and write them in |
| files (marks, stationery, deck, mood, fonts) | take them from `<src>/assets/` by path |

## 2. Read values

```sh
V=~/.dotfiles/claude/packages/kol-packages/voyager/voyager.mjs
node $V                          # top-level keys
node $V info.contact.email       # one value
node $V brand.colors.anchors     # JSON for anything deeper
```

Keys: `info` (identity · contact · studio address · legal · labels) · `bio` · `timeline` · `press` · `awards` · `companies` · `collaborations` · `social` · `vendors` · `stack` · `sites` · `playbook` · `questions` · `brand` (the kol-brand manifest — meta, colors, ramps, type, logos) · `guide` (the filled brand guide) · `assets` (the files folder).

## 3. Fill a template

Write `{{voyager:<path>}}` where a value goes, then:

```sh
node $V fill draft.md > filled.md
```

A path with no value is named on stderr, left as-is, and the exit code is 1 — fix the path, never type a substitute.

## 4. When it fails

Fixture missing (kol-ds-ui not cloned here) → say so and stop; don't fall back to inventing. The check: `~/.dotfiles/claude/packages/kol-packages/voyager/check.sh`.
