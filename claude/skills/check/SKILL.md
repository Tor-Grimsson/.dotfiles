---
name: check
description: Report whether THIS repo's @kolkrabbi/* packages are behind, as bare `name current → latest` lines and nothing else. Read-only — it never installs. Non-KOL packages are never mentioned, and no ticket, lobby or repo state is reported. Use on /check, or when the user asks whether there are KOL/DS updates. Applying them is /bump.
---

# check — are the KOL packages behind

One question, one answer. Tickets are `/ticket`, a full dependency audit is `/claude-npm`, applying is `/bump`.

## Report

```
kol-component  0.152.0 → 0.153.0
kol-shell      0.35.0 → 0.36.0
```

Nothing stale → **`KOL up to date.`** Stop.
No `@kolkrabbi/*` in this repo → **`No KOL packages here.`** Stop.
Registry unreachable → **`Registry unreachable.`** Stop.

## Steps

1. Find the nearest `package.json` at or above the cwd. In a monorepo that is the **app's** file (`kol-website/apps/web`), not the repo root — run it where the work is.
2. `pnpm outdated --config.minimum-release-age=0 "@kolkrabbi/*"` when a `pnpm-lock.yaml` exists, else `npm outdated "@kolkrabbi/*"`.
   **The flag is not optional.** pnpm 11 hides anything published in the last 24 hours and the design system publishes several times a day — without it this reports "up to date" on the day the DS moved twenty times.
3. One aligned line per stale package. **Nothing else** — no table, no header, no count, no advice, no non-KOL packages even if the command prints them.

## Never

- Install, add, or edit `package.json`. That is `/bump`, and only when he asks for it.
- Report a stale package as a reason to do anything. He asked what is available.
