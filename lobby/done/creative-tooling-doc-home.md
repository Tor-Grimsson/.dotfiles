# Give the creative-tooling doc a home in the dotfiles vault

**Staged:** 2026-10-29 · from a kol-website session
**Change:** one doc moved into `docs/documentation/` (likely `08-screen-capture/` or a new section), stale Remotion part trimmed or marked

---

## The problem, in one case
kol-website's docs were restructured to one section per app (user, 2026-10-29: *"this should be in dotfiles or DS, not website right? how is this website related?"*). `docs/operations/03-creative-tooling/01-creative-tooling.md` there documented the general production toolchain, nothing about the website:
- **Remotion:** points at `apps/video/`, which no longer exists in kol-website.
- **Playwright screen recording:** pipeline, scripts and skill.
- **GLIF image generation:** setup, models, input format, skill.
- **Figma MCP captures:** pipeline and gotchas.

It left kol-website; the file is preserved at `~/dev/projects/kol-website/_tmp/2026-10-29-docs-restructure/retired/docs/operations/03-creative-tooling/01-creative-tooling.md`. Its sibling, the GLIF print matrix, stayed in kol-website (record's prints).

## The fix
- Read the preserved file and place it in the vault (`docs/documentation/08-screen-capture/` fits Playwright; GLIF and Figma MCP may want their own home).
- Mark or trim the Remotion section: its app is gone from kol-website.
- Update the vault INDEX for wherever it lands.

## Rejected alternative
Keeping it in kol-website's operations: it describes how the user works, not the website, and its Remotion half points at an app that no longer exists there.

## Definition of done
- [x] the doc lives in the dotfiles vault and its INDEX lists it
- [x] the Remotion part is marked or trimmed to what still exists

## ✅ RESOLUTION — 2026-10-30

Placed at `docs/documentation/08-screen-capture/04-creative-tooling.md`, listed in the section INDEX and the vault INDEX (Screen Capture 3 → 4). Remotion trimmed to one retired row: `apps/video/` is gone and no repo carries Remotion. The recording scripts and the screen-recording / glif skills went with it, so the doc keeps the methods and says so. GLIF's MCP server is still in `~/.claude.json`.

**Remainder here:** none — kol-website none.
