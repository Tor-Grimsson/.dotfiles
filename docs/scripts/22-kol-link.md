---
title: kol-link — run a KOL package from source, not the registry
type: reference
status: active
updated: 2026-08-31
audience: internal
aliases:
  - kol-link
tags:
  - project/dotfiles
  - domain/scripts
related:
  - "[[INDEX|Scripts]]"
  - "[[operations/systems/lobby/02-lifecycle|Lobby lifecycle — linked development]]"
---

# kol-link

Points a consumer repo's `node_modules/@kolkrabbi/<pkg>` at the kol-ds-ui source, so a DS edit shows up on the next HMR tick instead of after publish → version → bump → install. `package.json` is never touched, so the link is invisible to git, the other machine and CI.

## Usage

| Command | Does |
|---|---|
| `kol-link component theme` | link those packages in the current repo (`component`, `kol-component` and `@kolkrabbi/kol-component` all name the same one) |
| `kol-link --status` | what is linked here, and at which source version |
| `kol-link --list` | the packages kol-ds-ui publishes |
| `kol-link --off` | restore the published copies |
| `kol-link -h` | its own help |

## Dependencies

| Needs | For | If missing |
|---|---|---|
| a kol-ds-ui checkout | the source to link | set `KOL_DS_ROOT`; default is `~/dev/projects/kol-ds-ui` |
| the package declared in `package.json` | linking what the repo actually imports | it refuses — a package the app never imports cannot be linked |
| `resolve.dedupe` + `optimizeDeps.exclude` in the consumer's vite config | see the two traps below | it prints the exact missing entries and links anyway |

## The two traps it checks for

Both are invisible until the app runs, and both were paid for once in kol-chess.

1. **Two Reacts.** Vite resolves a symlink to its *real* path, so a linked package imports react — and its own `@kolkrabbi/*` deps — from the DS monorepo's workspace. Hooks then break with an error that blames the component. `resolve.dedupe` pins them to the consumer's copy. What needs deduping is what the linked package **drags in**, never the linked package itself.
2. **A broken prebundle.** Every KOL package ships raw JSX with `import.meta.glob`, which esbuild cannot prebundle — and a package that merely *imports* one carries the broken copy. The whole family goes in `optimizeDeps.exclude`.

It reports these, never repairs them: the vite config belongs to the consumer repo and the right dedupe list depends on what that repo imports.

## Why `--off` does not just run `pnpm install`

Because that does not work, and finding out cost kol-chess a package on 2026-08-31. With the symlink in place `pnpm install` reads it as a satisfied dependency and says *Already up to date*; **remove the link first and it still says that**, because the lockfile and `node_modules/.modules.yaml` both still match. `--force` changes nothing, and neither does deleting `.modules.yaml`. The store entry was never gone — only the top-level link.

So `kol-link` records the original symlink target in `node_modules/.kol-link` **before** replacing it, and `--off` puts that exact target back. Linking twice never overwrites the record. Verified byte-identical in kol-chess.

## The rule it prints

Linked-and-working is 🟠 `addressed` on the lobby ticket, never 🟢 — a link skips the pack step, so the published version still gets checked once. See [[operations/systems/lobby/02-lifecycle|the lifecycle doc]].

## Sources

- Generalized 2026-08-31 from `kol-chess/scripts/link-chess-package.mjs`, which proved the mechanism for one package in one repo. That script's vite comments are the origin of both traps above.
