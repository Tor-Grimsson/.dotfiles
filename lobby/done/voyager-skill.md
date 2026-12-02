# A Voyager skill — fill nondescript client data from VOYAGER

**Staged:** 2026-10-27 · from a kol-hq session
**Change:** one skill
**Flag:** ~~🔴 needs-ruling~~ — **ruled YES 2026-10-27** (the user, relayed by kol-hq): build it.
**Plan:** `~/dev/projects/kol-hq/.kol/llm-plan/02-estate-split.md`

---

## The problem, in one case

Builds often need nondescript client data and it gets invented each time. VOYAGER, the DS fake client, already exists in `kol-ds-ui/apps/voyager-fixture` (brand manifest, business data, files).

## The fix

A skill that reads VOYAGER and fills placeholders from it. Worth making or not is his call.

## Definition of done

- [x] user ruled it worth making (2026-10-27)
- [x] skill fills a template from VOYAGER

## ✅ RESOLUTION — 2026-10-27 · /voyager

Ruled YES 2026-10-27. Shipped as `/voyager` — `claude/skills/voyager/SKILL.md`; the reader is `claude/packages/kol-packages/voyager/voyager.mjs`. It imports the live fixture at `kol-ds-ui/apps/voyager-fixture/src` on every run (nothing copied), so it follows VOYAGER as the DS changes it: `node voyager.mjs <path>` prints a value (info · bio · timeline · press · social · vendors · brand · guide …), `node voyager.mjs fill <file>` replaces `{{voyager:<path>}}` tokens and exits 1 naming any path with no value. Apps inside kol-ds-ui import `voyager-fixture` directly instead. Verified: `check.sh` fills `fixtures/letter.md` (founder, legal entity, email, brand accent `#850F36`) with no tokens left; a bad path is reported, exit 1. Rows in `ref/skill.md` and `claude/packages/kol-packages/INDEX.md`.

**Remainder here:** none — kol-hq none.

