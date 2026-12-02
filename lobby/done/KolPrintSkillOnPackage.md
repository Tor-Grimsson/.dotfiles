# KolPrintSkillOnPackage — /kol-print runs @kolkrabbi/kol-print

**Staged:** 2026-10-28 · from a kol-ds-ui session (PdfToolsFromStudio, closed)
**Change:** the skill calls the published package; `claude/packages/kol-packages/kol-print/` retires

---

## The problem
The `/kol-print` pipeline now lives in kol-ds-ui as **`@kolkrabbi/kol-print` 0.1.0** (published), its code carried verbatim and proved identical (PDF pixel-identical, DOCX body and MD identical, on the probe and a two-page doc). The dotfiles copy is now a second copy.

## The fix
1. The skill runs `npx @kolkrabbi/kol-print <doc.md> --studio <studio.json> [--meta print.json] [--out ~/Downloads]` (or a global install).
2. **The studio moves out of the package:** the CLI takes `--studio` — `{ studio, designer, address, contacts, logoSvg?, logoPng? }`, logo paths relative to the JSON — or finds `.kol/studio.json` above the document. Keep the studio's file (with the logo SVG and PNG) in dotfiles, outside any published package; it carries a kennitala and a phone number.
3. Kept in the skill, not the package: the DOCX validation (the docx skill's `validate.py`) and the docx-preview screenshot — both lean on local tools; run them on the output as before.
4. `claude/packages/kol-packages/kol-print/` to `_tmp/` once the skill runs the package.

## Definition of done
- [x] `/kol-print` produces the same PDF · DOCX · MD through the package
- [x] the studio's file outside the package, passed with `--studio`
- [x] the dotfiles package retired to `_tmp/`

## ✅ RESOLUTION — 2026-10-28 · @kolkrabbi/kol-print@0.1.0

/kol-print now runs `npx -y @kolkrabbi/kol-print <doc.md> --studio ~/.dotfiles/claude/skills/kol-print/studio/studio.json`. The studio's details and logo live in the skill (`claude/skills/kol-print/studio/`), outside any package. The DOCX validation and both page-1 previews moved to `claude/skills/kol-print/verify.mjs` (zero deps; docx-preview from jsdelivr). Proved on the probe: PDF pixel-identical, DOCX document.xml and MD identical to the dotfiles tool; `claude/skills/kol-print/check.sh` passes through the published 0.1.0. The dotfiles package retired to `_tmp/2026-10-28-kol-print-package/`; skill, print doc and kol-packages INDEX updated.

**Remainder here:** none — kol-ds-ui none.

