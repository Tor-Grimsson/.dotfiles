---
name: front-door
description: Audit and agree what a KOL app shows a visitor, a crawler and a share card before anything changes — title, description, canonical, Open Graph / Twitter tags and the 1200×630 share image, robots meta and robots.txt, sitemap, manifest metadata, theme-color, lang, the boot curtain. A checklist and a conversation, never a one-shot build. Loads /tone-of-voice for copy and /app-icon for icons. Use for "/front-door", "metadata", "SEO", "OG image", "share card", "robots.txt", "sitemap", "link preview", or "what does <app> look like when shared".
---

# front-door

A ground to stand on, not a build. Audit, report, agree, then act on what the user approves.

**Prereqs, loaded when their part comes up:** `/tone-of-voice` (brand register) before writing any
copy; `/app-icon` for the icon files, favicon and the manifest's icon list. This skill never redoes
either.

## 1. Audit — read-only

Read the app's `index.html`, `public/` (`manifest.webmanifest`, `robots.txt`, `sitemap.xml`,
`og/`), the deploy config, and what the app is (a tool or a front door). Check every item in
`reference.md` § Checklist: present · missing · wrong, with the file and line.

## 2. Report and agree

One table: item · state · path · the proposed fix. Copy is drafted in the brand register and shown
in full. Ask the open calls as one proposal each — indexable or not, the share-image design, the
description. **Nothing is touched before the user's yes.**

## 3. Act on the approved items

Static tags in `index.html` (crawlers never run the app's JavaScript), absolute image URLs, the
share image derived from the icon source (`pnpm icons`, see `/app-icon`). Verify on the built
`dist/`; the real unfurl is the user's check after deploy.
