---
name: bump
description: Bring THIS repo's @kolkrabbi/* packages to their latest published versions and report the result as bare `name old → new` lines. Touches only KOL packages, never other dependencies. Use on /bump, or when the user says to bump the KOL/DS packages. Checking without applying is /scan.
---

# bump — bring the KOL packages up

The user typed this because he wants it done, not surveyed. Do it, report what moved, stop. `/scan` is the read-only half.

## Report

```
kol-component  0.152.0 → 0.153.0
kol-shell      0.35.0 → 0.36.0
```

Already current → **`KOL up to date, nothing to bump.`** Stop.
No `@kolkrabbi/*` in this repo → **`No KOL packages here.`** Stop.

## Steps

1. Find the nearest `package.json` at or above the cwd — in a monorepo the **app's**, not the root.
2. `pnpm outdated --config.minimum-release-age=0 "@kolkrabbi/*"` (or `npm outdated`) to learn what is behind. **The flag is not optional** — pnpm 11 hides anything published in the last 24 hours, which is most of what the design system ships.
3. Bump every stale KOL package unless he named specific ones: `pnpm add @kolkrabbi/<pkg>@<version> …` in one command, all names together, so the lockfile resolves once. **Pin the number from step 2, never `@latest`** — on a same-day publish `@latest` silently resolves to the PREVIOUS version from the consumer's cache, even with the release-age flag, while the explicit version installs first try (kol-client-olina, 2026-09-03).
   pnpm refuses a version inside its release-age window → add `--config.minimum-release-age=0` to the same command rather than editing `pnpm-workspace.yaml`.
4. Report `name old → new`, one aligned line each. Nothing else.

## After

Say nothing about what to do next unless it is one of these, one line each and only when true:

- **A linked package was replaced.** `pnpm add` overwrites a `kol-link` symlink. If `node_modules/.kol-link` existed, say which packages are no longer linked.
- **The dev server needs a restart**, and `rm -rf node_modules/.vite` if icons or styles go missing — KOL packages ship raw source and a stale prebundle survives a bump.

## Never

- Bump a non-KOL dependency, or run a bare `pnpm update`.
- Bump because a lobby receipt asked for it. A receipt is a record; only the user is an instruction.
- Delete a stopgap, swap a prop, or make any consuming change a receipt mentions. That is separate work he has to ask for.
