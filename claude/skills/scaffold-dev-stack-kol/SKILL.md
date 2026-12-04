---
name: scaffold-dev-stack-kol
description: Scaffold a new Vite + React + Tailwind 4 project in the current directory on the PUBLISHED KOL design system — installs @kolkrabbi/kol-{theme,component,framework} from npm, writes pnpm 11's workspace settings, wires the 4-point consumer contract (CSS cascade order, @source, react dedupe, /fonts) and one proof page. No app shell unless asked (AppShell + SideNav is opt-in). No source copying — packages update via npm. For a headless base (this same stack, no design system) use /scaffold-dev-stack. No agent context — run /scaffold-llm-context separately.
disable-model-invocation: true
allowed-tools: Bash, Edit, Write, Read, AskUserQuestion
---

# scaffold-dev-stack-kol

> Sibling: `/scaffold-dev-stack` scaffolds this same Vite + React + Tailwind 4 stack **without** a design system. Use this one only when you want KOL wired in.

Bootstrap a new web app in the current working directory on the **published** KOL design system:

- pnpm 11 · Vite (react jsx template) · Tailwind CSS v4 (`@tailwindcss/vite`)
- `@kolkrabbi/kol-{theme,component,framework}` **installed from npm** — no source copying; `pnpm up` gets new versions
- pnpm 11's settings in `pnpm-workspace.yaml`, `@kolkrabbi/*` exempt from the 24h release-age gate
- The **4-point consumer contract** wired in (this is what makes KOL render correctly):
  1. CSS cascade order: `tailwindcss` → `kol-theme/core` → `kol-brand-color.css` (→ `kol-framework.css` only with the shell)
  2. `@source` the package sources (Tailwind skips `node_modules`) — via the theme's `kol-sources.css` manifest
  3. one React copy (dedupe)
  4. fonts served by the app at `/fonts/`
- One proof page (a heading + a KOL `Button`) — **no app shell**. The app's shape (sidebar, tab row, single page) isn't known at scaffold time, and a guessed shell gets torn out (kol-atlas, 2026-10-19: AppShell, SideNav, router and nav config all retired to `_tmp/` within the hour). `AppShell` + `SideNav` + react-router is **opt-in** — step 7b, only when the user asks for a sidebar app.
- Umami analytics in `index.html`, commented out — uncomment to opt in

> Superseded model: this skill used to copy DS source from a local repo. Since 2026-07-01 the packages are live on npm (`kol-ds-ui` is the maintenance home) — consumers install, never vendor.

---

## Prerequisites

1. `which pnpm` — if missing, stop and tell the user (he runs installs himself).
2. `pwd` — **the cwd IS the project root**; the skill scaffolds into `.`, never a subfolder (monorepo shape: step 3).
3. `ls -A` — if anything besides `.git`/`.DS_Store` exists, stop and tell the user to `cd` into an empty directory.

## Steps

### 1. Derive project name + confirm

`PROJECT_NAME` = `basename "$(pwd)"`. Show a short summary (name, root, pnpm 11, vite react, tailwind 4, `@kolkrabbi/kol-* from npm`, proof page, no shell, umami commented out) and confirm via `AskUserQuestion` before touching anything. Ask in the same call whether it's a **sidebar app** (→ step 7b) — default no.

### 2. pnpm 11 settings — before the first install

pnpm 11 reads its settings from `pnpm-workspace.yaml`, not the `pnpm` field in `package.json`. Write it first, or the first install blocks on today's KOL releases (the design system publishes several times a day; the 24h gate is for third-party code):

```yaml
# pnpm 11 reads settings from here, not the "pnpm" field in package.json.
allowBuilds:
  esbuild: true
# Our own scope ships several times a day; the 24h release-age gate is for third-party code.
minimumReleaseAgeExclude:
  - '@kolkrabbi/*'
```

Never bypass the gate for anything outside `@kolkrabbi/*`.

### 3. Scaffold + deps

```sh
pnpm create vite . --template react
pnpm install
pnpm add tailwindcss @tailwindcss/vite
pnpm add @kolkrabbi/kol-theme @kolkrabbi/kol-component @kolkrabbi/kol-framework
```

(`@floating-ui/react`, `embla-carousel-react` etc. are the packages' own deps/peers — add only if `pnpm install` reports an unmet peer. Other `@kolkrabbi/*` packages — kol-icons, kol-shell, kol-loader — get added when the app uses them, not up front.)

**Monorepo shape** (`apps/<name>` under a root workspace): add `packages: ['apps/*']` to the same `pnpm-workspace.yaml`, scaffold inside `apps/<name>`, and keep only `--filter` scripts in the root `package.json`. The packages then live in `apps/<name>/node_modules`, which changes the `@source` lines in step 5.

### 4. vite.config.js + dev script

Add the Tailwind plugin and keep KOL out of Vite's pre-bundle (read the file, apply the equivalent edit if the template drifted):

```js
import tailwindcss from '@tailwindcss/vite'
// plugins: [react(), tailwindcss()]
// KOL ships raw JSX that updates often — never pre-bundle it:
// optimizeDeps: { exclude: ['@kolkrabbi/kol-theme', '@kolkrabbi/kol-component', '@kolkrabbi/kol-framework'] }
// Listen on the LAN so a phone on the same wifi opens it — in the config, never a `--host` script flag (pnpm doesn't pass it through):
// server: { host: true }   // add `port` here when the app has one
```

In `package.json`, make the dev script `"dev": "vite --force"` — a KOL bump otherwise leaves stale pre-bundles.

### 5. src/index.css — the contract, points 1 + 2

Overwrite entirely:

```css
@import "tailwindcss";

/* Cascade order is load-bearing (contract point 1) — never reorder. */
@import "@kolkrabbi/kol-theme/core";
@import "@kolkrabbi/kol-framework/kol-brand-color.css";

/* KOL packages ship raw JSX and Tailwind skips node_modules (contract point 2):
   the theme's manifest declares every package as a source. */
@import "@kolkrabbi/kol-theme/kol-sources.css";
```

**Monorepo shape:** the manifest's pnpm paths assume the packages sit in the repo-root `node_modules`, so in `apps/<name>` they resolve to nothing, silently. Add one line per package used, pointing at the app's own copy — `@source "../node_modules/@kolkrabbi/kol-component/src";`, likewise kol-framework and each package added later. Unstyled KOL chrome after the first render means a missed source.

If an import specifier 404s, check the installed package's `exports` and use the real path — the contract order is the invariant, not the exact specifier.

### 6. Fonts — contract point 4

The theme references brand fonts at absolute `/fonts/…`; packages don't bundle them. If `~/dev/projects/kol-ds-ui/public/fonts/` exists locally, copy it to `public/fonts/`. Otherwise leave `public/fonts/` empty and tell the user the app falls back to system fonts until fonts land there.

### 7. The proof page

- `src/App.jsx` — minimal: an `<h1>` of `PROJECT_NAME` and one KOL `Button` (kol-component), laid out with Tailwind utilities. It exists to prove the wiring renders, not to be the app.
- `src/main.jsx` — renders `<App />`. No router.
- `src/App.css` → retire to `_local/retired/NNN-scaffold/` (gitignore `_local/` first).

### 7b. Sidebar shell — only when asked in step 1

`pnpm add react-router-dom`, then:
- `src/nav.config.js` — a one-entry `NAV_TREE` (`{ id: 'home', label: PROJECT_NAME, to: '/', icon: 'book-open' }`) + `getActivePage` helper; extend to add routes.
- `src/main.jsx` — `BrowserRouter` → route element `<AppShell navTree={NAV_TREE} getActivePage={getActivePage} />` (from `@kolkrabbi/kol-framework`) → index route `<App />`.
- `src/index.css` gains `@import "@kolkrabbi/kol-framework/kol-framework.css";` after `kol-brand-color.css`.

### 8. index.html

- `<title>` = PROJECT_NAME.
- Umami snippet commented out with a `<!-- uncomment to opt in -->` note.

### 9. Verify — without starting his server

Run `pnpm build` once (dependency setup is a build-worthy change) and `pnpm why react` — only ONE react copy (contract point 3). Do **not** start `pnpm dev` for the user: hand him `pnpm dev` and what to look for — the KOL button renders styled (contract point 2), no console errors, and the **Network** URL Vite prints (`http://<LAN IP>:<port>`) is the address for his phone. If a browser check is genuinely needed, a task-scoped server of the agent's own is fine (note the PID, kill exactly it after). Report what works and anything left for him (fonts, umami).

## Docs

The design-system documentation is NOT copied — it lives with the system (`kol-ds-ui/docs/documentation/`, and each package's README covers install/use). For per-repo agent context, run `/scaffold-llm-context` (lands `LLM_RULES.md` + `.kol/llm-context/`); for the docs system, run `/scaffold-docs-system` separately.
