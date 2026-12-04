---
name: repo-layout
description: Put THIS repo's hand-rolled layout on the KOL frame the user names — `/repo-layout site` (SiteLayout from kol-framework) or `/repo-layout app` (AppShell from kol-shell). The user always picks; a bare call asks, never infers. The local layout, its rail fork and its CSS retire to `_local/retired/`. Hub and Studio are not layouts (they are a layout plus a preset set) and are out of scope. Use on /repo-layout, or when the user says to normalise a repo's layout onto the shipped frame.
---

# repo-layout — the repo's layout onto the shipped frame

A consumer picks a **frame**, never a rail. The rail comes with the frame.

| Argument | Frame | Package | Gives |
|---|---|---|---|
| `site` | `SiteLayout` | `@kolkrabbi/kol-framework` | the grouped site rail, the plane, the phone rail |
| `app` | `AppShell` | `@kolkrabbi/kol-shell` | the 48px app rail, the phone bar |

## 0. The choice is the user's

- Argument `site` or `app` → that frame. Nothing else decides it.
- No argument, or anything else → ask with `AskUserQuestion`: **Site · SiteLayout** / **App · AppShell**. Never infer from the repo, never pre-pick, never mark one "Recommended".
- `hub` or `studio` → say they are presets on a layout, not layouts, and point at kol-ds-ui's `docs/operations/07-apps-tier/06-studio-adoption.md`. Stop.

## 1. Read the law, live

The docs live in kol-ds-ui (`~/dev/projects/kol-ds-ui`) and change often. Read them **this run** — never from memory, never copied into this skill. Not cloned on this machine → say so and stop.

| Frame | Read |
|---|---|
| `site` | `docs/operations/07-apps-tier/08-site-adoption.md` (the playbook — run it step by step) · `docs/documentation/04-compositions/18-site-frame.md` |
| `app` | `docs/operations/07-apps-tier/09-app-adoption.md` (the playbook — run it step by step) · `docs/documentation/04-compositions/11-shell-system.md` · `docs/documentation/04-compositions/16-app-anatomy.md` |

Reference implementation: kol-ds-ui `apps/shell` (`pnpm shell`) — the same pages under either frame. The site playbook also names `apps/site-hub/src/App.jsx` for the frame and tree.

## 2. Read the repo

In a monorepo, work in the **app's** folder. Find the current frame: the router's layout route, the local layout component (`BrandLayout.jsx`, `Layout.jsx`, `AppLayout.jsx`, …), any forked rail (`SideNav.jsx`, `Sidebar.jsx`), and the CSS only they use. Note the nav tree's labels and routes — they carry over **verbatim**.

## 3. Bump

Run `/scan`. Anything behind → `/bump`. The frame needs the package versions the docs name.

## 4. Swap

- Mount the frame as the route element; the pages become its children. Follow the doc's props, nothing improvised.
- Rebuild the nav tree in the frame's shape from the old one's labels and routes. Never rename a label.
- Everything the frame now owns leaves: the local layout, the rail fork, scroll spy, hamburger, backdrop, width and collapse rules, and their CSS.

## 5. What leaves goes to `_local/retired/`

Move — never `rm` — each retired file to `_local/retired/NNN-<site|app>-frame/` (next number up). Check `.gitignore` carries `_local/` first and add it if missing. Grep that nothing still imports a moved file.

## 6. Verify

Walk it at 1440 and 390 with Playwright, against the playbook's verification section. Use his dev server if it is up. If not, start one for the walk, note its PID, and kill exactly that PID when done. Screenshots go in `_local/tmp/`.

## Report

```
frame: SiteLayout (kol-framework 0.53.0)
moved: src/BrandLayout.jsx, src/SideNav.jsx, src/brand-layout.css → _local/retired/004-site-frame/
walk: 1440 ✓ · 390 ✓ · console clean
```

A failed walk is reported as failed, with what broke.
