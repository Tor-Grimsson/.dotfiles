---
title: The apps tier — proving UI function before it is published
type: index
status: active
updated: 2026-09-21
description: A tool works before anything consumes it — an apps/* tier inside kol-ds-ui where each product runs as a real, clickable app over fake mutable data, so function and visual behaviour are proved without a publish round trip.
tags:
  - project/dotfiles
  - domain/design-system
  - domain/tooling
  - pattern/workflow
related:
  - "[[operations/systems/INDEX|systems/]]"
  - "[[operations/systems/lobby/INDEX|lobby]]"
  - "[[operations/systems/repo-map/INDEX|repo map]]"
---

# The apps tier

**The idea, in one line: a tool works before anything consumes it.**

Today it is the other way round. A concept is discovered inside whichever consumer happened to need it, pushed upstream a ticket at a time, and published so the consumer can see whether the guess was right. Every publish carries the uncertainty that it is missing a piece, because the piece could not be proved before it shipped.

## The problem, stated by the user

> *"1000 round trips to kol-ds-ui npm package bullshit... every time comes with uncertainty of the publish is missing a piece because we couldn't proof it before publish."*

> *"These mini tools have their validity as products, but no home to reference — I always have to find the latest iteration and upstream that to sync with older models. The latest version should always be before its consumed."*

Three separate costs, one cause:

1. **The publish round trip.** A change cannot be seen working until it is published, versioned, bumped and installed. The mobile-browser arc in kol-r2b2 took **six** published component versions (0.209 → 0.215) to land one screen.
2. **Concept ownership sits in a consumer.** kol-r2b2 owned the media-browser concept because it was the only consumer. With several consumers, changes now route *through* one consumer's specific use case and land in repos that were never consulted.
3. **No home to reference.** A tool's newest iteration lives in whichever repo last touched it. Syncing means finding that copy and pushing it back — the same UI exists in variants with no canonical one.

## The fix — a third tier

A repo of this kind has two tiers today. It needs three.

| tier | what it is | published |
|---|---|---|
| `packages/*` | the design system — what other repos install | **yes** |
| `apps/*` | the products, run as real programs over fake data | **never** |
| consumers (other repos) | the products wired to real providers, auth and data | n/a |

`apps/*` is where a tool is built, used and proved. A consumer repo installs a published package only once the thing already works.

### What an app in this tier is

**A running program you click through.** Create a file, move it, delete it, rename it, tag it, search it, change modes, rearrange things — and watch whether the design holds while you do. The test is *use*, not display.

It is deliberately none of these:

- **Not a component gallery.** A page that renders components next to each other proves layout, not behaviour.
- **Not story isolation.** One component on a blank stage proves the component, not the product.
- **Not a live integration.** No provider, no network, no credentials.

### The data rule

Each app runs on **fake, mutable, in-memory data** with a **Clear changes** button that resets it.

- Content is irrelevant. Any plausible fixture will do.
- Every operation the product offers must actually execute against it.
- State lives in browser memory for the session. Nothing is persisted, nothing is fetched.
- A reset button is required, so a destructive operation can be exercised repeatedly.

**The provider is not the design system's business.** Pages, Vercel, Supabase, R2, a client's own bucket — the design system supplies a functional system, and the consumer wires it to whatever it runs on. An app in this tier therefore has no provider at all.

### One app per product shape

Not one sandbox hosting many UIs. A sandbox with several tools in it is a gallery again, and the point is to *use one product*.

Where several products share a shell — a home-and-settings template, a client brand setup, an editor chrome — **the shell becomes a package** that each app imports. It is never copied into each app. That is the same rule as the rest of the design system, applied one level up.

## Why this removes the round trips

Workspace packages are **linked by name, not by path**. A dependency declared as `workspace:*` is a symlink from `node_modules/@scope/pkg` to the package's source folder, so:

- Folder depth is irrelevant — `apps/media/` reaches `packages/component/` with no path wiring.
- Several apps declaring the same dependency are **not** several copies. They all point at one folder.
- Editing that folder updates every app at once, immediately, with no publish, no version and no bump.

So the "update four times" cost does not exist inside the repo. It exists only for repos *outside* it — which is exactly what publishing is for, and why publishing should happen **after** the work is proved rather than as the means of proving it.

For a consumer that must test against an unpublished change, [[scripts/22-kol-link|kol-link]] points its `node_modules` at the source. That is a stopgap for a consumer; the apps tier is the place the work should have happened first.

## One at a time — a marathon, not a sprint

**One app at a time, built and proved, before the next is started.** The estate has many candidates — media, the 2D editor, effect tools, 3D tools, vector tools, libraries, markdown/note parsers, the shared home-and-settings shell, the per-client brand setup. Pulling them in together produces several half-built apps and proves nothing.

The tier must be *designed* for any number of tools. It must be *populated* one tool at a time.

**First app: media.** It is the furthest along, it has three live consumers, and its missing half is already costing real work.

## The gap the first app exists to close

The media product today has no file-management verbs worth the name. A folder is not a thing that can be created, renamed, moved or deleted — it is derived from object keys. The reference for what it should be is ordinary: Dropbox, iCloud Drive, Google Drive, Finder. Right-click menus, drag to move, search, tags, smart folders, view modes.

None of that can be designed against a live bucket behind credentials, which is why it has not been designed at all. It can be designed in an hour against a fake tree.

Concrete evidence of the cost: the upload surface exists **twice** — once in kol-r2b2 and once as a fork in a client repo, where a folder-creation field and browser-side image conversion were added because the design system had nowhere to put them and the client could not reach the design-system repo. Two copies of one product's upload, diverging, neither canonical.

## Where this is written down

**Here, once.** Each repo keeps a pointer to this file, not a copy of it — the systems rule in [[operations/systems/INDEX|systems/]]: *"Each system documents the map and the machinery here; each repo keeps its own depth in its own docs/. Nothing is written twice."* Variants of the same explanation drifting apart is the failure mode this avoids.
