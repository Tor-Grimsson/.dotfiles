// lettering.cjs — PP Right Grotesk lettering → a 24-box glyph in currentColor, R2B2's two-row geometry.
// The app-icon rule (kol-ds-ui docs/documentation/02-icons/05-app-icons.md) then puts the box in the
// middle 60 % of the tile: `tile()` below. Fonts: ~/Library/Fonts/PPRightGrotesk-<Face>.otf.
// opentype.js is borrowed from a sibling repo's node_modules (never installed here).
const fs = require('fs'), path = require('path'), os = require('os')
const HOME = os.homedir()
const PROJECTS = path.join(HOME, 'dev/projects')
const ot = (() => {
  const roots = ['kol-fxr', 'kol-ds-ui', 'kol-website', 'kol-acyr-website'].map((r) => path.join(PROJECTS, r))
  for (const r of roots) { try { return require(require.resolve('opentype.js', { paths: [r] })) } catch {} }
  for (const r of roots) {
    const p = path.join(r, 'node_modules/.pnpm'); if (!fs.existsSync(p)) continue
    const d = fs.readdirSync(p).find((n) => n.startsWith('opentype.js@'))
    if (d) return require(path.join(p, d, 'node_modules/opentype.js'))
  }
  throw new Error('opentype.js not found in any sibling node_modules (kol-fxr has it as a dependency)')
})()
const parse = ot.parse || (ot.default && ot.default.parse)

/* ---- the geometry (R2B2, 2026-10-09; Mirror, 2026-10-14) ----
   two rows in the 24-box: cap height 11.14, baselines 11.44 / 23.70, letters between x 1.14 and 22.86,
   1.0 between letters. A row wider than the box scales down; both rows take the same scale. */
const CAP = 11.14, L = 1.14, R = 22.86, GAP = 1.0
const GROUND = { dark: '#121215', light: '#FAFAFA' }, INK = { dark: '#FFFFFF', light: '#0E0E11' }

const cache = {}
const load = (face) => {
  if (cache[face]) return cache[face]
  const f = path.join(HOME, 'Library/Fonts', `PPRightGrotesk-${face}.otf`)
  if (!fs.existsSync(f)) throw new Error(`${f}: not installed`)
  const b = fs.readFileSync(f)
  return (cache[face] = parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)))
}
const size = (font) => CAP * font.unitsPerEm / font.tables.os2.sCapHeight
const glyph = (font, ch) => { const p = font.getPath(ch, 0, 0, size(font)); const b = p.getBoundingBox(); return { d: p.toPathData(3), b, w: b.x2 - b.x1, h: b.y2 - b.y1 } }
const rowWidth = (gs) => gs.reduce((a, g) => a + g.w, 0) + GAP * (gs.length - 1)
const rowK = (font, chars) => Math.min(1, (R - L) / rowWidth(chars.split('').map((c) => glyph(font, c))))
/* one row of letters, scaled by k, centred between L and R, on `baseline`;
   flipY reflects it about its own middle (the mirror), flipX about the box's middle, dy shifts it */
const row = (font, chars, baseline, k, { flipY = false, flipX = false, opacity = 1, dy = 0 } = {}) => {
  const gs = chars.split('').map((c) => glyph(font, c))
  let x = L + ((R - L) - rowWidth(gs) * k) / 2
  const parts = gs.map((g) => { const s = `<path d="${g.d}" transform="translate(${(x - g.b.x1 * k).toFixed(3)} ${(baseline + dy).toFixed(3)}) scale(${k.toFixed(4)})" fill="currentColor"/>`; x += (g.w + GAP) * k; return s }).join('')
  const cy = baseline + dy - (CAP * k) / 2
  let t = ''
  if (flipY) t += `translate(0 ${(2 * cy).toFixed(3)}) scale(1 -1) `
  if (flipX) t += `translate(24 0) scale(-1 1) `
  const op = opacity < 1 ? ` opacity="${opacity}"` : ''
  return (t || op) ? `<g${t ? ` transform="${t.trim()}"` : ''}${op}>${parts}</g>` : parts
}
/* the two baselines for a row gap `gap` (1.12 is R2B2's: 11.44 / 23.70), the pair centred on 12 */
const baselines = (gap = 1.12) => ({ top: 12 - gap / 2, bottom: 12 + gap / 2 + CAP })
/* two rows, same scale — the 2×2 (R2B2: 'R2' / 'B2'; Mirror: 'MR' over its reflection with flipY);
   `gap` parts the rows, `topRow` are the top row's own options, the rest the bottom row's */
const two = (font, top, bottom, { gap = 1.12, topRow = {}, ...opts } = {}) => {
  const k = Math.min(rowK(font, top), rowK(font, bottom)); const b = baselines(gap)
  return row(font, top, b.top, k, topRow) + row(font, bottom, b.bottom, k, opts)
}
/* a row's vertical middle, for the glitch cut */
const rowMid = (baseline, k) => baseline - (CAP * k) / 2
/* FXR's cut (dith-glitch's middle row): the lettering split at `mid`, the halves slid ±shift */
const glitch = (inner, mid, shift = 1, id = 'g') =>
  `<clipPath id="${id}-t"><rect x="-4" y="${(mid - 13).toFixed(2)}" width="32" height="13"/></clipPath><clipPath id="${id}-b"><rect x="-4" y="${mid.toFixed(2)}" width="32" height="13"/></clipPath>` +
  `<g clip-path="url(#${id}-t)" transform="translate(${-shift} 0)">${inner}</g><g clip-path="url(#${id}-b)" transform="translate(${shift} 0)">${inner}</g>`
/* one letter filling the box's width, bottom on `baseline` */
const single = (font, ch, baseline = 23.70, maxH = 23.4) => {
  const g = glyph(font, ch); const s = Math.min((R - L) / g.w, maxH / g.h)
  return `<path d="${g.d}" transform="translate(${(12 - (g.w * s) / 2 - g.b.x1 * s).toFixed(3)} ${(baseline - g.b.y2 * s).toFixed(3)}) scale(${s.toFixed(4)})" fill="currentColor"/>`
}
/* one letter stretched (non-uniform) to fill exactly the box x1–x2 × y1–y2 — the mark as a block */
const stretched = (font, ch, { x1 = L, x2 = R, y1 = 0.30, y2 = 23.70 } = {}) => {
  const g = glyph(font, ch); const sx = (x2 - x1) / g.w, sy = (y2 - y1) / g.h
  return `<path d="${g.d}" transform="translate(${(x1 - g.b.x1 * sx).toFixed(3)} ${(y2 - g.b.y2 * sy).toFixed(3)}) scale(${sx.toFixed(4)} ${sy.toFixed(4)})" fill="currentColor"/>`
}
/* a mark and its reflection about y = 12, the reflection at `opacity` */
const reflected = (inner, opacity = 0.4) => inner + `<g transform="translate(0 24) scale(1 -1)"${opacity < 1 ? ` opacity="${opacity}"` : ''}>${inner}</g>`
/* a mark and its reflection as water / a reflective surface: the reflection fades from `top` opacity
   at the join to nothing at the foot (a luminance mask), and with `ripple` a low-frequency
   displacement waves it. Both filters render in browsers and in librsvg (sharp), so the export holds. */
const water = (inner, { top = 0.7, foot = 0.0, ripple = 0, id = 'w', join = 12, y2 = 23.70 } = {}) =>
  inner + `<defs><linearGradient id="${id}-g" gradientUnits="userSpaceOnUse" x1="0" y1="${join}" x2="0" y2="${y2}"><stop offset="0" stop-color="#fff" stop-opacity="${top}"/><stop offset="1" stop-color="#fff" stop-opacity="${foot}"/></linearGradient><mask id="${id}-m" maskUnits="userSpaceOnUse" x="-4" y="${join}" width="32" height="${y2 - join + 1}"><rect x="-4" y="${join}" width="32" height="${y2 - join + 1}" fill="url(#${id}-g)"/></mask>` +
  (ripple ? `<filter id="${id}-f" filterUnits="userSpaceOnUse" x="-4" y="${join - 1}" width="32" height="${y2 - join + 3}"><feTurbulence type="fractalNoise" baseFrequency="0.02 0.45" numOctaves="1" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${ripple}" xChannelSelector="R" yChannelSelector="G"/></filter>` : '') +
  `</defs><g mask="url(#${id}-m)"${ripple ? ` filter="url(#${id}-f)"` : ''}><g transform="translate(0 ${2 * join}) scale(1 -1)">${inner}</g></g>`
/* the oil-spill blends (Mirror, 2026-10-14 — "a fade is not a reflection"): full-ink shapes that MELT.
   `goo` runs the whole mark through blur → alpha contrast, so where shapes touch they merge like
   liquid and every corner softens; `smear` liquifies only a band around `join` with a turbulence
   displacement, crisp above and below, the seam oily. Both render in librsvg. */
const goo = (inner, { blur = 0.5, id = 'goo' } = {}) =>
  `<defs><filter id="${id}-f" filterUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceGraphic" stdDeviation="${blur}" result="b"/><feColorMatrix in="b" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8"/></filter></defs><g filter="url(#${id}-f)">${inner}</g>`
const smear = (inner, { join = 12, band = 3.2, scale = 2.6, freq = '0.07 0.1', seed = 5, id = 'sm' } = {}) =>
  `<defs><filter id="${id}-f" filterUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32"><feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="2" seed="${seed}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${scale}" xChannelSelector="R" yChannelSelector="G"/></filter>` +
  `<linearGradient id="${id}-g" gradientUnits="userSpaceOnUse" x1="0" y1="${join - band}" x2="0" y2="${join + band}"><stop offset="0" stop-color="#000"/><stop offset=".35" stop-color="#fff"/><stop offset=".65" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>` +
  `<linearGradient id="${id}-gi" gradientUnits="userSpaceOnUse" x1="0" y1="${join - band}" x2="0" y2="${join + band}"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#000"/><stop offset=".65" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient>` +
  `<mask id="${id}-m" maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32"><rect x="-4" y="${join - band}" width="32" height="${2 * band}" fill="url(#${id}-g)"/></mask>` +
  `<mask id="${id}-mi" maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32"><rect x="-4" y="-4" width="32" height="32" fill="#fff"/><rect x="-4" y="${join - band}" width="32" height="${2 * band}" fill="url(#${id}-gi)"/></mask></defs>` +
  `<g mask="url(#${id}-mi)">${inner}</g><g mask="url(#${id}-m)" filter="url(#${id}-f)">${inner}</g>`
/* marbling (the user's reference, 2026-10-14: paint swirled on water — ribbons, full ink, sharp edges):
   a large, smooth turbulence displacement pulls the shapes into streaks and curls. `scale` is how far
   ink travels (24-box units), `freq` how big the swirls are (lower = larger). */
const marble = (inner, { scale = 6, freq = '0.025 0.035', octaves = 2, seed = 11, type = 'fractalNoise', id = 'mb' } = {}) =>
  `<defs><filter id="${id}-f" filterUnits="userSpaceOnUse" x="-8" y="-8" width="40" height="40"><feTurbulence type="${type}" baseFrequency="${freq}" numOctaves="${octaves}" seed="${seed}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${scale}" xChannelSelector="R" yChannelSelector="B"/></filter></defs><g filter="url(#${id}-f)">${inner}</g>`
/* one letter scaled uniformly to FIT a box (centred in it), as opposed to `stretched` which fills it */
const fitted = (font, ch, { x1 = L, x2 = R, y1 = 0.30, y2 = 23.70 } = {}) => {
  const g = glyph(font, ch); const s = Math.min((x2 - x1) / g.w, (y2 - y1) / g.h)
  const w = g.w * s, h = g.h * s
  return `<path d="${g.d}" transform="translate(${(x1 + ((x2 - x1) - w) / 2 - g.b.x1 * s).toFixed(3)} ${(y2 - ((y2 - y1) - h) / 2 - g.b.y2 * s).toFixed(3)}) scale(${s.toFixed(4)})" fill="currentColor"/>`
}
/* the tile: the 24-box glyph in the middle 60 % of an opaque ground — the export (180 × 180) */
const tile = (inner, { ground = 'dark', scale = 0.6, note = '' } = {}) => `<svg width="180" height="180" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
${note ? `<!-- ${note} -->\n` : ''}<rect width="24" height="24" fill="${GROUND[ground]}"/>
<g transform="translate(${((1 - scale) * 12).toFixed(2)} ${((1 - scale) * 12).toFixed(2)}) scale(${scale})" style="color:${INK[ground]}">${inner}</g>
</svg>`
/* the favicon: the glyph alone, ink by colour scheme — the tab's icon, not under the 60 % rule */
const favicon = (inner, note = '') => `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
${note ? `<!-- ${note} -->\n` : ''}<style>svg { color: #0E0E11; } @media (prefers-color-scheme: dark) { svg { color: #FFFFFF; } }</style>
${inner}
</svg>`

module.exports = { load, glyph, row, rowK, baselines, rowMid, two, glitch, single, stretched, fitted, reflected, water, goo, smear, marble, tile, favicon, CAP, L, R, GAP, GROUND, INK, PROJECTS }
