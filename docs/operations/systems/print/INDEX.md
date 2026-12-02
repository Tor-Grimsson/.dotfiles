---
title: Print — markdown to a Kolkrabbi document
type: reference
status: active
updated: 2026-10-28
description: The /kol-print pipeline — one kol-docs markdown file to an A4 PDF, DOCX and MD in the studio's document style, from any repo. The commands, the scale rule, and the traps that cost kol-atlas three rebuilds.
tags:
  - project/dotfiles
  - domain/tooling
related:
  - "[[operations/systems/INDEX|systems/]]"
---

# Print

| Do | Command |
|---|---|
| Print a doc | `npx -y @kolkrabbi/kol-print <doc.md> --studio ~/.dotfiles/claude/skills/kol-print/studio/studio.json` |
| Check the output | `node ~/.dotfiles/claude/skills/kol-print/verify.mjs <out>.pdf <out>.docx` |
| Check the pipeline | `~/.dotfiles/claude/skills/kol-print/check.sh` |
| Project details | `.kol/print.json` at the consumer repo's root |
| Studio details | `claude/skills/kol-print/studio/studio.json` (+ logo) — passed with `--studio`, never in the package |

Driven by the `/kol-print` skill. The engine is `@kolkrabbi/kol-print` (kol-ds-ui `packages/print`, since 2026-10-28); the dotfiles copy retired to `_tmp/`. The module names below are the package's `src/`. Output: `~/Downloads/NN-<slug>-<doc>.{pdf,docx,md}`.

## The flow

1. **Flow** (`lib/flow.js`). The markdown becomes the sheet vocabulary: eyebrow, h1, parties, lead, numbered h3, kv tables (an empty header row means kv), footnotes, the ✋ 🅿️ 📍 marks. Raw HTML in prose is escaped.
2. **Paginate** (`lib/paginate.js`). Headless Chrome pours the flow into 1318px pages. Headings never end a page. A table splits only when both halves keep two rows, and its header repeats. A block taller than a page is left whole.
3. **PDF.** The pages are wrapped in the 1190×1684 sheet with header and footer, then printed with `--print-to-pdf`.
4. **DOCX** (`lib/docx.js`). The pages are rejoined and written with docx-js.
5. **MD.** The source body is written under the export frontmatter.
6. **Verify.** It checks the PDF page count against the sheet count and runs the docx skill's `validate.py`. It renders page 1 of each file to PNG.

## The scale rule

The sheet is 1190px wide for A4's 595pt.

- **In Word:** 1 px = 0.5 pt = 10 twips. A font of N px is N half-points.
- **In the PDF:** the print page carries `html{zoom:0.6665}`. Without it, five sheets print as ten pages.

## The traps

- **No Word, Pages or LibreOffice** on the machines. The docx skill's `soffice` check can't run, so docx-preview renders the file in headless Chrome instead.
- **The Playwright MCP blocks `file://`.** A looping page there hangs the browser for good. Chrome runs from the CLI instead, with `--dump-dom`, `--print-to-pdf` and `--screenshot`.
- **macOS has no `timeout`.** A guarded shell call silently wrote an empty file. Node's `execFileSync` timeout does the job instead.
- **`validate.py` needs `defusedxml` and `lxml`.** They live in a cached venv at `~/.cache/kol-print/venv`, made on first run.
- **The skills folder is a symlink.** `find` needs `-L` to reach `validate.py`.
- **Raw HTML in prose.** A literal `<title>` opens a raw-text element that swallows the page and the pagination script with it. Escaped at the renderer.

## Not carried over

- **The hand-built quote** (`quote.js`) stays in kol-atlas. It is a fixed layout, not a markdown flow.
- **Sheets back to markdown** (`md.js`) is not carried over. It only served docs that existed as canvas sheets alone.
