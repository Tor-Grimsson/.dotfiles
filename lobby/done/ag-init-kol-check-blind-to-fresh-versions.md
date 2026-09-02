# `/ag-init`'s KOL-update check is blind to anything published in the last 24h — pass the release-age gate off

**Staged:** 2026-08-27 · from a kol-client-hrafn session
**Change:** two skill files, one command each (`ag-init/SKILL.md:29`, `agent-init/SKILL.md:29`)

---

## The problem, in one case
Booting kol-client-hrafn on 2026-08-27, step 6 ran exactly what the skill says:

```
pnpm outdated "@kolkrabbi/*"      → (empty), exit 0
```

The agent reported nothing. The user asked *"why didn't you report any stale packages"* and a registry lookup answered:

```
kol-theme      0.58.1 → 0.72.0
kol-framework  0.27.0 → 0.28.0
kol-component  0.81.0 → 0.108.0   (0.109.0 twenty minutes later)
kol-icons      0.18.0 → 0.22.0
kol-brand      0.1.2  → 0.1.3
```

All five stale, one of them 27 minors behind. **Cause:** pnpm 11 (11.21.0 here) applies `minimumReleaseAge` — versions younger than the window are invisible to resolution *and to `outdated`*. Every newer KOL version had been published that day (`kol-theme@0.72.0` at 15:35Z; even the pinned `0.58.1` went up at 23:04Z the night before). The pnpm metadata cache was fresh (`dist-tags.latest: 0.72.0`, cached 16:02Z) — the data was there, the gate hid it. Proof the repo had already fought this once: its `pnpm-workspace.yaml` is nothing but

```yaml
minimumReleaseAgeExclude:
  - '@kolkrabbi/kol-component@0.81.0'
  - '@kolkrabbi/kol-framework@0.27.0'
  - '@kolkrabbi/kol-theme@0.58.1'
```

— exact versions excluded so they could be installed at all. Nobody carried that over to the boot check.

**Cost:** the one step whose whole job is "tell the user the DS moved" said nothing, on the day the DS moved 27 times. It was caught by the user, not the skill. A design system that ships many versions a day is *always* inside the 24h window, so the check as written reports stale packages only once they are a day old.

## The fix
Both files, the same line — replace the pnpm branch with the age gate off:

```
pnpm outdated --config.minimum-release-age=0 "@kolkrabbi/*"
```

Verified in the same session: with the flag the table lists all five; without it, nothing. The npm branch (`npm outdated`) has no such gate and stays as is.

Optional second sentence for the skill, since the same gate bites the *bump* that follows the report: *"Installing a fresh version needs it in `pnpm-workspace.yaml` → `minimumReleaseAgeExclude` (exact `name@version`), or the same `--config` flag on the `add`."*

## Rejected alternative
`npm view @kolkrabbi/<pkg> version` per package — registry truth, no gate, and it is what actually surfaced the drift. Lost because it is a shell loop over five names in a skill that wants one command, and it ignores the lockfile's *installed* version (reads `package.json`), which is a second thing to get wrong. One flag on the command the skill already runs is the smaller change.

## Definition of done
- [ ] `claude/skills/ag-init/SKILL.md:29` runs `pnpm outdated --config.minimum-release-age=0 "@kolkrabbi/*"`
- [ ] `claude/skills/agent-init/SKILL.md:29` — same
- [ ] `/ag-init` in kol-client-hrafn (or any repo pinning a KOL version <24h old) lists the newer versions instead of staying silent

---

## ✅ RESOLUTION — 2026-08-30

Both skill files now run the age gate off:

```
pnpm outdated --config.minimum-release-age=0 "@kolkrabbi/*"
```

- [x] `claude/skills/ag-init/SKILL.md:29`
- [~] `claude/skills/agent-init/SKILL.md:29` — **VOID, and the [x] above it was false.** The edit was made and then **reverted on the user's instruction** the same session (`session-log/2026-08-30-lobby-receipt-watch-and-stale-parser.md:11`): `agent-init` is a deliberate copy that stays different, and `alias cl='claude /ag-init'` is the live boot path. The file carries the bare `pnpm outdated` and is meant to.
- [ ] Live check in a repo pinning a <24h KOL version — **not runnable from dotfiles**, which has no `package.json`. Verify on the next boot of kol-client-hrafn.

The optional second sentence (the `minimumReleaseAgeExclude` note for the bump
that follows the report) was **not** added — the DoD is the flag, and the skill
is forbidden from bumping in that step anyway.

**State 🟠 `addressed`, not 🟢** — the shipped change is meant to close it; the
one item that would prove it lives in another repo.

## ✅ RESOLUTION — 2026-08-31 · claude/skills/ag-init/SKILL.md:29

DoD 3 is verified — with a positive control, because the literal case could not be staged today (nothing in `@kolkrabbi/*` was published in the last 24h; latest is kol-component 0.143.0 at 2026-08-30T06:40Z, ~35h old). Run in kol-fxr (pnpm 11.21.0, pins kol-component 0.142.0): `pnpm outdated --config.minimum-release-age=2880 "@kolkrabbi/*"` printed **nothing**, while `--config.minimum-release-age=0` printed the 0.142.0 → 0.143.0 row. The gate demonstrably hides a real newer version and the flag demonstrably defeats it, which is exactly what the boot check needs. DoD 2 is **void, not pending**: `agent-init/SKILL.md:29` deliberately carries the bare `pnpm outdated` — that edit was reverted on the user's instruction and the ticket's [x] on it was false; corrected in the entry above.

**Remainder here:** none — kol-client-hrafn none — kol-client-hrafn has no lobby/, so there is no receipt to return; this close is one-sided by necessity.

