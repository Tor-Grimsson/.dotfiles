# Session: Figma page rules fixed, util Template is the reference

**Date:** 2026-12-04 (work done the evening of 2026-12-03)
**Agent:** Grim (dotfiles, MBP)
**Summary:** A review of kol-website's Figma clean-up plan showed the rule files contradicted each other and the audit could not see where sections sit. Fixed both, and on his word the page setup reference moved from the Atoms page to util's Template page.

## Changes Made

- `claude/skills/kol-figma/SKILL.md`: Dark is set on the page only; screens are 1440×900 one viewport (law 20); after a paste or move the audit runs on the whole page; four new rule names in the lookup table.
- `claude/skills/kol-figma/FILE-SETUP.md`: sections side by side, not one column; "Moving a family out" has a new step 5, reconcile the receiving page and audit it whole.
- `claude/skills/kol-figma/scripts/audit.js`: new checks `section-position`, `section-gap`, `outside-section` (whole-page runs) and `doc-frame-gap`; a page named `↳ Components` counts as a master page in any file.
- `claude/skills/kol-figma/scripts/nesting-check.js`: same `↳ Components` rule.
- `claude/skills/kol-figma/PAGE-SETUP.md`, `LAW.md` law 24, `SKILL.md`, `claude/agents/kol-figma-agent.md`: the reference is `❖ library--util` page `↳ Template` (`48:10`), copied whole. Atoms is kept as the naming example, its faults listed as never to copy. Section naming written into row b.
- Lobby: `figma-audit-preset-exception-general` closed after a live run (0 `sheet-wrapper` on metrics page `2:4`). The queue is empty.

## Current State

### Working
- Run live: the three section checks on Atoms and on kol-website's Components page (0 false hits), the `↳ Components` rule (29 false errors gone), the preset exception.
- `one-source.sh` clean; both scripts pass a syntax check.

### Known Issues
- `doc-frame-gap` was run by kol-website on one page (0 hits) but never on a page that should fail it.
- Atoms itself has four faults: IconToggle and SortHeader overlap, Input to Textarea gap is 20, the Button Specimen spills, Kbd is a two-value list. Its sets also lack the dashed stroke of row e. Nobody has been asked to fix them.
- The metrics file page `2:4` has 48 audit errors of its own (section style, doc frame tree with a Wrapper layer).

## Next Steps
1. His call: bring Atoms up to the Template (the faults above).
2. Still open from before: restart the sessions opened before memory was switched off; plan 06 W3 and plan 07 W3 rulings; the dead humpty files in `~/.claude`.
