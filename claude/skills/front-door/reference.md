# front-door — reference

## Checklist

| Item | What right looks like |
|---|---|
| `<html lang>` | `en` (or the content's language) |
| `<title>` | the bare app name, the family's way: `FXR`, `R2B2`, `Mirror` |
| `meta description` | one or two sentences, brand register; the same sentence in og, twitter and the manifest |
| `link rel=canonical` | the production URL |
| `og:type` · `og:site_name` · `og:title` · `og:description` · `og:url` | `website` · `Kolkrabbi` · the name · the description · the canonical |
| `og:image` + `:width` `:height` `:alt` | absolute URL, 1200 × 630, `alt` = the name |
| `twitter:card` · title · description · image | `summary_large_image`, the same values |
| share image | `public/og/<app>.{svg,png}`: the icon's mark on `#121215`, generated with the icon, never drawn twice |
| robots meta | a **tool** keeps `noindex, nofollow` (FXR); a **front door** is indexable (Mirror) — the user's call |
| `robots.txt` | front doors only: `Allow: /`, dev/quarantine routes disallowed, the `Sitemap:` line (kol-ds-ui) |
| `sitemap.xml` | front doors only: the rail's paths, generated at build (`kol-ds-ui/scripts/extract-sitemap.mjs`) |
| manifest metadata | `name` · `short_name` (bare) · `description` · `id` `/` · `start_url` · `scope` · `standalone` · `#121215` colours — icons via `/app-icon` |
| iOS / PWA head | `apple-mobile-web-app-title` · `mobile-web-app-capable` · status bar `black-translucent` · two `theme-color` by scheme · `viewport-fit=cover` |
| boot curtain | for a large bundle: a static curtain in `index.html` (inline CSS, theme from the boot script), removed after React's first commit, reduced-motion honoured (`kol-fxr/index.html`, plan 25 § 5) |

## Precedents

- `kol-fxr/.kol/llm-plan/25-the-front-door.md` — the shape: share tags, OG image, dark touch icon, boot curtain. Tool → noindex.
- `kol-mirror/index.html` — a front door: indexable, canonical, the full tag set.
- `kol-ds-ui` showcase — `public/robots.txt`, `public/sitemap.xml`, `scripts/extract-sitemap.mjs`.
