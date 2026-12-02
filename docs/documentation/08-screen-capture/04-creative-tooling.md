---
title: Creative Tooling
type: reference
status: active
updated: 2026-10-30
description: Playwright screen recording, GLIF image generation, Figma MCP captures — the creative production toolchain. Remotion retired.
tags:
  - domain/screen-capture
  - integration/mcp
related:
  - "[[documentation/08-screen-capture/INDEX|Screen Capture]]"
---

# Creative Tooling

Pipelines for generating visual assets: screen recordings, AI images, Figma captures. All exploratory, none are production dependencies. Moved here from kol-website on 2026-10-30: it describes how I work, not the website.

| Pipeline | Status |
|---|---|
| Playwright screen recording | method stands — the scripts left with `apps/video/` |
| GLIF image generation | MCP server still in `~/.claude.json` |
| Figma MCP captures | method stands |
| Remotion | retired — `apps/video/` is gone from kol-website, no repo has it |

---

## 1. Playwright Screen Recording

**What it does:** Records the real running dev server as MP4 video. Playwright launches Chromium, navigates to a page, performs scripted interactions, and ffmpeg converts the output.

### Pipeline
1. Playwright launches Chromium with `deviceScaleFactor: 2` and `recordVideo` at 2x resolution
2. Navigates to localhost dev server, scrolls target component into viewport
3. Performs scripted interactions (slider drags, dropdown clicks, toggle clicks)
4. Stops recording, ffmpeg converts `.webm` → H.264 MP4 (CRF 18)
5. Outputs both 2x retina and 1x versions

### Why this over Remotion
- Real components with real design system, fonts, dark mode
- No dependency resolution issues
- Authentic interactions (eased cubic mouse movement)
- ~120 lines per script

The old scripts (`record-font-preview.mjs` at 1080x1350, `record-chess-analysis.mjs` at 1440x900) and the `screen-recording` skill went with `apps/video/`.

---

## 2. GLIF Image Generation

**What it does:** AI image generation using KOL art print CDN assets as style references. Generates new art remixing the visual DNA of existing prints. The print run log stayed in kol-website (record's prints).

### Setup
MCP server configured in `~/.claude.json`:
```json
"glif": {
  "type": "stdio",
  "command": "npx",
  "args": ["-y", "@glifxyz/glif-mcp-server@latest"],
  "env": { "GLIF_API_TOKEN": "..." }
}
```

**MCP bug:** `glif_info` and `run_glif` tools fail with schema errors. Use curl to `https://simple-api.glif.app` directly.

### Recommended models

| Model | ID | Cost | Use case |
|-------|------|------|----------|
| Nano Banana Pro (style refs) | `cmi7zv3zf0000kz04qjv58j3t` | ~16.6 credits | New art from multiple style reference images |
| Nano Banana Pro Edit (img2img) | `cmi7nb3vd0000l804jfykbdrd` | ~16.5 credits | Restyle existing image while preserving composition |

Cheap glifs (Z-Image Turbo, bad xerox flux, Flux Pro remix) use a "describe then generate" pipeline — an LLM describes the image as text, then generates from that. No visual fidelity to source. Avoid for style transfer.

### Input format (Nano Banana Pro Style Refs)
1. Text prompt
2. Style references — comma-separated CDN URLs in a single field
3. Aspect ratio — `"2:3"`, `"3:2"`, `"1:1"`, `"16:9"`, `"9:16"`
4. Resolution — `"1K"` (default) or `"2K"`

---

## 3. Figma MCP Captures

**What it does:** Captures live pages (localhost or external URLs) into a Figma file via the Figma MCP server + Playwright browser.

### Pipeline
1. Playwright navigates to target URL (dev server or external)
2. Resizes viewport to desired dimensions (typically 1440x720)
3. Injects Figma capture script via `browser_run_code`
4. Fire-and-forget pattern (don't `await` — it hangs), wait 5s, poll for completion
5. Capture lands in specified Figma file/node

### Gotchas
- `captureForDesign()` hangs when awaited in Playwright's `browser_run_code` — must use fire-and-forget
- Playwright MCP server disconnects frequently, requiring `/mcp` reconnect
- Tools must be re-loaded via ToolSearch after each reconnect
