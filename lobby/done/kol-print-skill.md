# A global `/kol-print` skill: markdown → Kolkrabbi document as PDF + DOCX + MD

**Staged:** 2026-10-24 · from a kol-atlas session
**Change:** new skill `claude/skills/kol-print/` (SKILL.md + scripts + bundled style assets), a `ref/skill.md` row, and a docs page; no repo changes

---

## The problem, in one case

On 2026-10-24 the user needed the Atlas signing pack as files: quote, Overview, Project, Plan, Client brief, Brand summary, then a new Positioning page. Each was wanted as A4 PDF, Word and markdown in the Kolkrabbi document style (the "Atlas print" canvas, https://claude.ai/artifact/CDa6gqMtdMBD3Ca9QKWDAG). The kol-atlas agent built the pipeline by hand three times in one session, each time from scratch, and hit the same traps each time:

- **No Word, Pages or LibreOffice on the MBP**, so the docx skill's `soffice` check is impossible. Verification needed docx-preview in a browser instead.
- **The Playwright MCP blocks `file://`.** An infinite loop in a pagination script hung its browser for good, and `browser_close` timed out. Headless Chrome via the CLI (`--dump-dom`, `--print-to-pdf`) was the dependable path.
- **macOS has no `timeout`.** A guarded Chrome call silently produced an empty file.
- **A 1190px sheet printed as A4 came out at 10 pages for 5 sheets** until `html{zoom:0.6665}` was set.
- **Pagination bugs:** a heading stranded at a page foot, a table split within one page, one-row orphans. Fixed in `pos.js` (keep headings and intros with what follows; split tables only when both halves get ≥2 rows; repeat the header).
- **The docx skill's `validate.py` needs `defusedxml` + `lxml`**, which aren't installed. A scratch venv was required.

A session that hadn't seen this would pay all of it again. The user also handed the method to kol-branding, which needs the same thing.

## The fix

A user-level skill, **`/kol-print <path-to.md> [--canvas <artifact-url>]`**, callable from any repo.

1. **Input:** one kol-docs markdown file. The frontmatter gives the title; the user or the repo context gives the project and client details for the eyebrow, the Client · Dates · Designer block and the footer.
2. **Render** to the sheet vocabulary: eyebrow, h1, parties, lead, h2/h3 with a number column, kv tables (an empty header row means kv), footnotes, ✋ 🅿️ 📍 marks. Then **paginate** in headless Chrome at 1190×1684 with a 1318px content box.
3. **Outputs** to `~/Downloads/NN-<project>-<doc>.{pdf,docx,md}`:
   - PDF: headless Chrome `--print-to-pdf`, `@page A4`, zoom 0.6665.
   - DOCX: docx-js at 1 canvas px = 0.5pt = 10 twips, a font of N px = N half-points; header table (logo + contacts), footer with PAGE / NUMPAGES fields, fixed table layout, repeating header rows, page breaks before chapters only.
   - MD: the source body with export frontmatter (`title document type status updated description client contact designer dates tags`).
4. **Optional `--canvas`:** write the sheets as `.dc.html` from the bundled template and add a page plus boards to `canvas.json` on the named Design artifact.
5. **Verify:** the docx skill's `validate.py` in a venv, `pdfinfo` page count = sheet count, and one rendered page viewed.
6. **Bundle in the skill:** the stylesheet (`helmet.html`, the Contract register), the Grid header markup, the Kolkrabbi logo SVG, the sheet template, and `package.json` (docx, node-html-parser, marked, docx-preview, jszip).

**Source, all on disk:** `~/dev/projects/kol-atlas/_tmp/2026-10-24-docx-build/`
- `build.js`: canvas sheet HTML → docx. The core of the DOCX step, including the merge of `.cont` blocks across sheets.
- `pos.js`: md → sheet HTML, browser pagination (`paginate.html`), `.dc.html` writer, print HTML. The core of steps 2 and 4.
- `md.js`: canvas sheets → md (for docs that exist only as sheets). `quote.js` + `quote.md`: the hand-built quote, the pattern for a fixed-layout document.
- `mkpreview.js`: docx → docx-preview HTML, for the visual check. `helmet.html`, `logo.png`, `package.json`.
- `canvas-source/`: every sheet of the Atlas canvas, `Header.dc.html` (Grid · Compact · Display variants), the logo SVG and `canvas.json`.
- Finished examples: `~/Downloads/01-atlas-quote.*` … `07-atlas-positioning.*`, `atlas-print-pack.docx` (one section per document, `SECTIONPAGES`, outline levels).

## Rejected alternative

- **A per-repo script in kol-atlas.** kol-branding needs it now and every client repo will, and the style is the studio's, not the client's.
- **Producing everything through the canvas and having the user export it.** That's manual per document, and the canvas can't produce DOCX or MD.
- **LibreOffice for the docx → pdf check.** It isn't installed, and provisioning is the user's.

## Definition of done

- [ ] `claude/skills/kol-print/SKILL.md` exists with the steps above, and its scripts and style assets sit inside the skill folder, not pointing into kol-atlas `_tmp/`
- [ ] `/kol-print` run on `kol-atlas/docs/documentation/03-client/03-positioning.md` produces a 5-page A4 PDF, a .docx that passes `validate.py`, and a .md, matching `~/Downloads/07-atlas-positioning.*`
- [ ] The same run from a second repo (kol-branding) works without kol-atlas paths
- [ ] Row in `ref/skill.md`; a docs page under `docs/operations/` documents the pipeline, the scale rule and the traps above
- [ ] Never launches a server for the user; any temporary one is killed by PID before the skill ends

## ✅ RESOLUTION — 2026-10-25

Shipped as `/kol-print` — `claude/skills/kol-print/SKILL.md`. The pipeline sits in `claude/packages/kol-packages/kol-print/` rather than inside the skill folder: this repo's contract keeps skill code in `claude/packages/`. Nothing points into kol-atlas.

- **Positioning, re-run against the Downloads originals:** 5 sheets, 5 A4 PDF pages with the same text page by page, `document.xml` byte-identical, `.md` byte-identical, all five canvas sheets identical, `validate.py` passes.
- **From kol-branding:** a one-page index and the 57-page Cloudflare research note both print, paginate and validate.
- **Fixed along the way:** raw HTML in prose (a literal `<title>`) swallowed the page and the pagination script, so it is now escaped. Blockquotes, rules and code blocks gained Word output. The paginator can no longer loop on a block taller than a page.
- **Project details** come from `.kol/print.json` at the consumer's repo root; the skill asks for missing fields and writes it on first run.
- **Not carried over:** `quote.js` (fixed layout, stays in kol-atlas) and `md.js` (sheets → md, only for sheet-only docs).
- Row in `ref/skill.md`; docs at `docs/operations/systems/print/INDEX.md`; `check.sh` in the package is the regression check. No server is started.
