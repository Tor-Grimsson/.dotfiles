# `kol-link` stops at the first `package.json` above the cwd — wrong one in a workspace

**Staged:** 2026-09-03 · from a kol-client-olina session
**Change:** one function — `repo_root()` in `bin/kol-link` — plus the same walk in `status()`

---

## The problem, in two cases

kol-client-olina is a pnpm workspace: the root `package.json` is workspace-only and
declares no `@kolkrabbi/*`; the apps under `apps/*` each declare their own. Running
from the repo root, in one session:

```
$ kol-link shell
kol-link: @kolkrabbi/kol-shell → packages/shell (source 0.43.0)      ← worked

$ kol-link theme
kol-link: kol-client-olina does not depend on @kolkrabbi/kol-theme — refusing to link what it never imports
                                                                        ← refused; apps/brand declares it

$ kol-link --status
kol-link: kol-client-olina                                             ← empty; the shell IS linked
```

The shell link only worked because it was run from `apps/brand`. `repo_root()` walks
**up** from `pwd -P` and returns the first directory holding a `package.json`:

```sh
repo_root() {
  local d; d=$(pwd -P)
  while [ "$d" != / ]; do
    [ -f "$d/package.json" ] && { printf '%s' "$d"; return 0; }
    d=$(dirname "$d")
  done
}
```

From the root that is the workspace file, which imports nothing — so the dependency
check refuses, and `status()` scans `$root/node_modules/@kolkrabbi/*`, which does not
exist at a pnpm workspace root (each app has its own `node_modules`). Both symptoms,
one lookup.

The bulletin already says the right thing — *"in a monorepo, from the app's own folder
(`kol-website/apps/web`, not the root)"* — but the tool does not enforce or detect it,
so a wrong cwd fails with a message that blames the repo ("does not depend on") rather
than the cwd, and `--status` lies by omission.

## The ask

`repo_root()` should find the **consumer** package, not the nearest file. Two options,
either is fine:

1. **Detect the workspace and say so.** If the found `package.json` has `workspaces` or a
   sibling `pnpm-workspace.yaml`, and the requested package is not in it, print
   *"workspace root — run from the app that imports it: apps/brand, apps/media"* (list
   the apps whose `package.json` declares it) and exit 1. `--status` at a workspace root
   walks every `apps/*/node_modules` and prints per app.
2. **Take the app as an argument** — `kol-link theme --app brand` — and default to the
   cwd's nearest as today.

Option 1 changes no one's habits and turns a wrong-cwd refusal into an instruction.

## Consumer status

Worked around by running from `apps/brand`. The theme was never linked; the padding
change it was for went to kol-ds-ui as a one-line ask instead.

---

## ✅ RESOLUTION — 2026-09-03

**Option 1, as filed.** `bin/kol-link` gained three helpers next to `repo_root()`:

- `is_workspace()` — a `pnpm-workspace.yaml` sibling, or a `"workspaces"` key.
- `ws_members()` — every member `package.json` one and two levels down, skipping
  `node_modules`. Not a YAML parser: the globs in play are `apps/*` and `packages/*`.
- `ws_declarers()` — which members declare the requested package.

**The refusal became an instruction.** At a workspace root, if any member declares the
package, `kol-link` names them and exits 1 instead of blaming the repo. Verified in
kol-client-olina, the exact case in the ticket:

```
$ kol-link theme                      # from the repo root
kol-link: kol-client-olina is a workspace ROOT — run this from the app that imports @kolkrabbi/kol-theme:
  apps/brand
  apps/media
  apps/web
```

**`--status` no longer lies by omission.** A workspace root has no top-level
`node_modules/@kolkrabbi`, so the old scan printed nothing. It now walks the members and
prints per app:

```
kol-link: kol-client-olina
  apps/brand
  installed @kolkrabbi/kol-brand
  installed @kolkrabbi/kol-component
  …
  apps/media
  …
```

**One check the ticket's evidence invited and it came back clean.** The ticket said the
shell link was live while `--status` was empty, so the new output showing `installed
@kolkrabbi/kol-shell` had to be confirmed rather than assumed: `apps/brand/node_modules/
@kolkrabbi/kol-shell` is a symlink into the pnpm store, not the DS source, and there is no
`node_modules/.kol-link` record — the link had already been restored. `installed` is
correct, not a second omission. **Confirmed by the filer the same hour:** they ran
`kol-link --off` from `apps/brand` and pinned shell 0.44.0 over it after filing, so the
ticket described the state at filing and both readings were true at their own moment.

Cited: `bin/kol-link` — `is_workspace`/`ws_members`/`ws_declarers`, the `--status` branch,
and the refusal branch. Bar met: shipped and verified by running it in the filing repo.
