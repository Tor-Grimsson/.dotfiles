---
name: kol-print
description: Turn one kol-docs markdown file into a Kolkrabbi A4 document — PDF, DOCX and MD in the studio's document style (header, parties block, numbered sections, kv tables, footnotes, ✋ 🅿️ 📍 marks) — written to ~/Downloads/NN-<project>-<doc>.*, verified, and optionally laid onto a Design canvas as sheets. Works from any repo. Use on /kol-print, or when the user wants a doc "as PDF / Word / a printable document", a signing pack, or a client-ready export of a markdown page.
---

# kol-print — markdown → Kolkrabbi document

`/kol-print <path-to.md> [--canvas <artifact-url>]`

The pipeline lives in `~/.dotfiles/claude/packages/kol-packages/kol-print/` — run it, never rebuild it. Its traps and scale rule: `~/.dotfiles/docs/operations/systems/print/INDEX.md`.

## 1. Tools present

```
K=~/.dotfiles/claude/packages/kol-packages/kol-print
[ -d $K/node_modules ] || npm install --prefix $K --no-audit --no-fund
```

It also needs Google Chrome and poppler (`pdfinfo`, `pdftoppm`). Missing → tell the user which, and stop. Never install them.

## 2. Project details

They come from `.kol/print.json` at the repo root:

```json
{ "project": "Atlas Brand Identity", "short": "Atlas", "slug": "atlas",
  "client": "Atlas Cloud ehf.", "contact": "Katla Ásgeirsdóttir", "site": "atlas.kolkrabbi.io",
  "dates": "26 Oct 2026 – 5 Feb 2027" }
```

`project`, `slug`, `client` and `dates` are required. The studio's own details (name, designer, address, header contacts) are fixed in the package's `assets/studio.json`. No file yet → fill what the repo states (its brief, its README), ask the user for the rest in one question, then write it.

## 3. Run

```
node $K/kol-print.js <path-to.md>
```

- `--nn 07` sets the file number. By default it is the source's own `NN-` prefix. Use the pack's numbering when the user gives one.
- `--out <dir>` changes the output folder from `~/Downloads`.
- `--canvas-dir <dir>` also writes the sheets as `.dc.html` boards plus `canvas-entries.json` (step 5).

Chrome runs headless from the CLI and exits on its own. No server, no port, nothing to kill.

## 4. Verify — read what it printed

- `sheets N · pdf pages N` — a mismatch prints `✗ MISMATCH` and the run has failed.
- `validate: All validations PASSED!` — anything else has failed.
- Open both page-1 images it names (PDF and DOCX) with Read and look at them.

A failed check is reported as failed, with the line. The DOCX preview cannot draw page-number fields, so a blank `/` in its footer is the preview, not the file.

## 5. Onto a canvas (only with `--canvas <url>`)

Run with `--canvas-dir` into the scratchpad. `Artifact read` the canvas, add each `.dc.html` as a file, and merge `canvas-entries.json` into its `canvas.json`: append `page` to `pages`, add `boards`. Publish to the same `url`. The sheets import the canvas's own `Header` component.

## Report

```
07-atlas-positioning.pdf · .docx · .md → ~/Downloads   5 pages, validates
```
