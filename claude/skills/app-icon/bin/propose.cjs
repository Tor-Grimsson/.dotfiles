#!/usr/bin/env node
// propose.cjs — the app-icon proposal page, in the established shape:
//   tmpl-proposal's law (two panes light+dark, current · proposed · ramp · family refs per row, every
//   asset with its path, one guides toggle per pane, KeylineBg verbatim, quiet mono chrome)
//   with FXR App Icons' head (the app icon on both grounds + favicon tabs) and R2B2's cells (tiles, not plates).
// usage: node propose.cjs <spec.json> <outdir>   → outdir/preview.html · artifact.html · <id>.svg · legend.txt
const fs = require('fs'), path = require('path')
const L = require('./lettering.cjs')
const [specPath, outdir] = process.argv.slice(2)
if (!specPath || !outdir) { console.error('usage: propose.cjs <spec.json> <outdir>'); process.exit(1) }
const spec = JSON.parse(fs.readFileSync(specPath, 'utf8'))
const family = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'family.json'), 'utf8'))
fs.mkdirSync(outdir, { recursive: true })

const readSvg = (p) => fs.readFileSync(p, 'utf8').replace(/<\?xml[^>]*>/, '').replace(/<!--[\s\S]*?-->/g, '').trim()
const abs = (p) => (path.isAbsolute(p) ? p : p.startsWith('assets/') ? path.join(__dirname, '..', p) : path.join(L.PROJECTS, p))
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')

/* the family, as shipped (dark tiles — the ones linked, the ones on the home screen) */
const fam = family.filter((f) => f.id !== spec.repoId && fs.existsSync(abs(f.path))).map((f) => ({ ...f, svg: readSvg(abs(f.path)) }))
const refs = (spec.refs || ['fxr', 'r2b2']).map((id) => fam.find((f) => f.id === id)).filter(Boolean)

/* candidates → one dark 180 tile each, written beside the page so the printed path is real */
const rows = spec.candidates.map((c) => {
  const svg = c.svg ? readSvg(abs(c.svg)) : L.tile(c.glyph, { ground: 'dark', note: `${spec.app} app icon, dark — ${c.id}: ${c.note || ''}` })
  fs.writeFileSync(path.join(outdir, `${c.id}.svg`), svg)
  /* glyphs mode: a row may carry its own current drawing (the set's file) beside the proposal (2026-10-30, the harmony set) */
  return { id: c.id, group: c.group || '', note: c.note || '', heading: c.heading || '', sub: c.sub || '', path: `${spec.candidatePathPrefix || ''}${c.id}.svg`, svg, current: c.current ? readSvg(abs(c.current)) : null, refs: c.refs ? c.refs.map((r) => ({ name: r.name, svg: readSvg(abs(r.svg)) })) : null }
})
const current = spec.current ? { svg: readSvg(abs(spec.current.svg)), label: spec.current.label || spec.current.svg } : null
const pick = spec.pick ? rows.find((r) => r.id === spec.pick) : null
const picked = spec.picked ? { ...spec.picked, svg: readSvg(abs(spec.picked.svg)) } : null
const pickGlyph = pick && spec.candidates.find((c) => c.id === spec.pick).glyph
const icon = picked || pick ? {
  dark: (picked && picked.svg) || pick.svg,
  light: pickGlyph ? L.tile(pickGlyph, { ground: 'light' }) : null,
  favicon: pickGlyph ? L.favicon(pickGlyph) : null,
  paths: { dark: (picked && picked.path) || pick.path, light: 'light — for the record; iOS greys a light clip in dark appearance (FXR plan 25)', favicon: (picked && picked.favicon) || 'the favicon, if it follows' },
} : null
const home = [...fam.map((f) => ({ name: f.name, path: f.path, svg: f.svg })), ...(icon ? [{ name: spec.app, path: icon.paths.dark, svg: icon.dark }] : [])]

/* the wordmark (step 1's yes): each candidate as the boot loader on the pane's ground and as the share card */
const wordmarks = (spec.wordmarks || []).map((w) => ({ id: w.id, note: w.note || '', path: w.path, svg: readSvg(abs(w.svg)), og: w.og ? readSvg(abs(w.og)) : null, ogPath: w.ogPath || '' }))
const DATA = { glyphs: !!spec.glyphs, app: spec.app, title: spec.title || `${spec.app} App Icon`, lede: spec.lede || '', icon, home, rows, wordmarks, wordmarkSub: spec.wordmarkSub || '', refs: refs.map((r) => ({ name: r.name, path: r.path, svg: r.svg })), current, labels: spec.labels || null, hidePath: !!spec.hidePath, words: spec.words || [], sizes: spec.sizes || { big: 120, ramp: [60, 40, 29, 16], ref: 40, home: 60 } }
const displayFont = spec.displayFontCss ? fs.readFileSync(abs(spec.displayFontCss), 'utf8').trim() : ''
const displayFamily = spec.displayFamily || (displayFont.match(/font-family:\s*"([^"]+)"/) || [])[1] || 'system-ui'

const body = `<title>${esc(DATA.title)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap">
<style>
${displayFont}
:root { color-scheme: dark; }
* { box-sizing: border-box; }
html, body { margin: 0; }
body { font: 13px/1.5 "JetBrains Mono", ui-monospace, Menlo, monospace; display: flex; min-height: 100vh; background: #111; color: #fafafa; }
.pane { flex: 1 1 0; min-width: 0; padding: 32px 40px 110px; }
.pane.light { background: #fafafa; color: #111; --line: rgba(0,0,0,.14); }
.pane.dark  { background: #111; color: #fafafa; --line: rgba(255,255,255,.14); }
h1 { font-family: "${displayFamily}", "Arial Black", "Helvetica Neue", Arial, sans-serif; font-weight: 700; font-size: clamp(40px, 6vw, 80px); line-height: .9; margin: 0 0 10px; letter-spacing: -.01em; }
.lede { margin: 0; opacity: .6; max-width: 70ch; }
.facts { margin: 10px 0 0; font-size: 10px; opacity: .45; }
h2 { font-size: 11px; font-weight: 500; letter-spacing: .14em; text-transform: uppercase; margin: 40px 0 4px; }
.sub { margin: 0 0 16px; opacity: .55; max-width: 80ch; }
.head { display: flex; gap: 28px; font-size: 10px; opacity: .45; margin: 0 0 14px; flex-wrap: wrap; }
.head .c { width: var(--big); text-align: left; }
.row { margin-bottom: 24px; padding-bottom: 24px; border-bottom: 1px solid var(--line); }
.name { font-size: 12px; opacity: .55; margin-bottom: 10px; }
.name .cat { opacity: .75; } .name .note { opacity: .75; }
.name .path { display: block; font-size: 10px; opacity: .75; }
.cells { display: flex; align-items: flex-end; gap: 28px; flex-wrap: wrap; }
.cell { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; }
.tag { font-size: 10px; opacity: .45; }
.ramp { display: flex; align-items: flex-end; gap: 14px; }
.refs { display: flex; gap: 14px; align-items: flex-end; padding-left: 20px; margin-left: 8px; border-left: 1px solid var(--line); }
.icel { position: relative; display: inline-block; line-height: 0; }
.icel > svg:first-child { display: block; border-radius: 22.37%; }
body.glyphs .icel > svg:first-child { border-radius: 0; }
/* visibility, not display — .icel > svg { display:block } would out-specify a display:none guide */
.guide { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; visibility: hidden; opacity: .6; }
body.guides-on .guide { visibility: visible; }
.home { display: flex; gap: 22px; flex-wrap: wrap; align-items: flex-start; }
.home figure { margin: 0; display: flex; flex-direction: column; align-items: center; gap: 8px; width: 132px; }
.home figcaption { font-size: 10px; opacity: .55; text-align: center; overflow-wrap: anywhere; }
.approw { display: flex; gap: 28px; flex-wrap: wrap; align-items: flex-end; }
.tabs { display: flex; flex-direction: column; gap: 8px; }
.tab { display: flex; align-items: center; gap: 10px; padding: 8px 14px; border-radius: 8px; font-size: 13px; width: 160px; }
.tab.tl { background: #ececea; color: #0e0e11; } .tab.td { background: #2a2a2f; color: #fff; }
.fi { width: 16px; height: 16px; display: block; flex: none; } .fi svg { width: 100%; height: 100%; display: block; }
.words { max-width: 80ch; }
.words div { display: grid; grid-template-columns: 140px 1fr; gap: 16px; padding: 8px 0; border-top: 1px solid var(--line); }
.words span:first-child { font-size: 10px; letter-spacing: .14em; text-transform: uppercase; opacity: .5; padding-top: 3px; }
.words em { font-style: normal; opacity: .6; }
.guides-btn { position: fixed; bottom: calc(16px + env(safe-area-inset-bottom, 0px)); transform: translateX(-50%); z-index: 10; font: 11px/1 "JetBrains Mono", monospace; letter-spacing: 1px; padding: 8px 14px; border-radius: 4px; cursor: pointer; border: 1px solid rgba(128,128,128,.4); }
#guides-btn-l { left: 25%; background: #1a1a1d; color: rgba(250,250,250,.92); }
#guides-btn-r { left: 75%; background: #fafafa; color: rgba(17,17,17,.92); }
body:not(.guides-on) #guides-btn-l { color: rgba(250,250,250,.45); }
body:not(.guides-on) #guides-btn-r { color: rgba(17,17,17,.45); }
@media (max-width: 960px) { body { flex-direction: column; } .pane { padding: 24px 16px 110px; } #guides-btn-l { left: 30%; } #guides-btn-r { left: 70%; } .words div { grid-template-columns: 1fr; gap: 4px; } }
</style>
<button id="guides-btn-l" class="guides-btn" type="button" aria-pressed="true">guides · on</button>
<button id="guides-btn-r" class="guides-btn" type="button" aria-pressed="true">guides · on</button>
<div class="pane light"><div id="mount-light"></div></div>
<div class="pane dark"><div id="mount-dark"></div></div>
<script>
document.body.classList.add('guides-on');
const DATA = ${JSON.stringify(DATA)};
if (DATA.glyphs) document.body.classList.add('glyphs');
const S = DATA.sizes;
let n = 0;
/* every inlined svg gets its own ids — the glitch cut's clipPaths, FXR's, would otherwise share one */
const uniq = (svg) => { const k = ++n; return svg.replace(/id="([^"]+)"/g, (m, id) => 'id="' + id + '-' + k + '"').replace(/url\\(#([^)]+)\\)/g, (m, id) => 'url(#' + id + '-' + k + ')'); };
const sized = (svg, px) => uniq(svg).replace(/^<svg([^>]*?)(\\s+width="[^"]*")?(\\s+height="[^"]*")?/, '<svg$1').replace(/^<svg/, '<svg width="' + px + '" height="' + px + '"');
const dark = (svg) => !/<rect[^>]*fill="#FAFAFA"/i.test(svg);
/* KeylineBg verbatim (kol-ds-ui showcase/src/lib/icon-controls.jsx) + the app-icon rule's 60 % box; key colour by the TILE's ground */
/* glyphs mode (2026-10-30, the user: "make them full strength so I can see them"): key colour by the PANE, solid 0.2 strokes */
let paneLight = false;
const GUIDE = (isDark) => { const key = (DATA.glyphs ? !paneLight : isDark) ? '#F2D24B' : '#CA3ABC'; const w = '0.1'; const dash = ' stroke-dasharray="0.4 0.6"'; return '<svg class="guide" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
  + '<g stroke="#0A8DA4" stroke-width="' + w + '"' + dash + ' fill="none"><path d="M0 0L24 24"/><path d="M24 0L0 24"/></g>'
  + '<g stroke="' + key + '" stroke-width="' + w + '"' + dash + ' fill="none"><rect x="4" y="2" width="16" height="20" rx="1"/><rect x="3" y="3" width="18" height="18" rx="1"/><rect x="2" y="4" width="20" height="16" rx="1"/><circle cx="12" cy="12" r="4"/></g>'
  + (DATA.glyphs ? '' : '<rect x="4.8" y="4.8" width="14.4" height="14.4" fill="none" stroke="' + key + '" stroke-width="0.18"/>') + '</svg>'; };
/* a wide svg (wordmark, share card) at a width, its height from the viewBox */
const wide = (svg, px) => uniq(svg).replace(/^<svg([^>]*?)\\s+width="[^"]*"/, '<svg$1').replace(/^<svg([^>]*?)\\s+height="[^"]*"/, '<svg$1').replace(/^<svg/, '<svg width="' + px + '" style="display:block;height:auto;max-width:100%;color:inherit"');  // inherit: an inlined favicon's <style>svg{color}</style> would ink every svg on the page
const tile = (svg, px) => '<span class="icel">' + sized(svg, px) + GUIDE(dark(svg)) + '</span>';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
function render(mount, label) {
  paneLight = label === 'light';
  let h = '<h1>' + esc(DATA.app).toUpperCase() + '</h1><p class="lede">' + esc(DATA.lede) + '</p>'
    + '<p class="facts">' + (DATA.glyphs ? 'stroke 1.5u on the 24 grid → 1px  · 1.25px  · 1.5px  · 2px  · 3px  · 6px  · the keyline guide on every cell' : 'tiles are the 180 × 180 export at page scale · the mark in the middle 60 % (4.8–19.2 of 24) · ground #121215 · radius 22.37 %') + ' · ' + label + ' pane</p>';
  if (DATA.icon) {
    h += '<h2>The app icon</h2><p class="sub">What ships: the dark tile is what apple-touch-icon links; the favicon in a light and a dark tab.</p><div class="approw">';
    h += '<div class="cell">' + tile(DATA.icon.dark, S.big) + '<span class="tag">dark · ' + esc(DATA.icon.paths.dark) + '</span></div>';
    if (DATA.icon.light) h += '<div class="cell">' + tile(DATA.icon.light, S.big) + '<span class="tag">' + esc(DATA.icon.paths.light) + '</span></div>';
    if (DATA.icon.favicon) h += '<div class="cell"><div class="tabs"><div class="tab tl"><span class="fi">' + sized(DATA.icon.favicon, 16) + '</span>' + esc(DATA.app) + '</div><div class="tab td"><span class="fi">' + sized(DATA.icon.favicon, 16) + '</span>' + esc(DATA.app) + '</div></div><span class="tag">favicon · ' + esc(DATA.icon.paths.favicon) + '</span></div>';
    h += '</div>';
  }
  if (DATA.wordmarks.length) {
    h += '<h2>The wordmark</h2><p class="sub">' + esc(DATA.wordmarkSub) + '</p>';
    h += '<div class="head"><span style="width:200px">loader · 166 wide, this pane\\'s ground</span><span>share card · 1200 × 630 at 360</span></div>';
    for (const w of DATA.wordmarks) {
      h += '<div class="row"><div class="name">' + esc(w.id) + (w.note ? ' <span class="note">— ' + esc(w.note) + '</span>' : '') + '<span class="path">' + esc(w.path) + (w.ogPath ? ' · ' + esc(w.ogPath) : '') + '</span></div><div class="cells">';
      h += '<div class="cell" style="width:200px">' + wide(w.svg, 166) + '</div>';
      if (w.og) h += '<div class="cell">' + wide(w.og, 360) + '</div>';
      h += '</div></div>';
    }
  }
  if (!DATA.glyphs) {
  h += '<h2>On the home screen</h2><p class="sub">Every KOL app as it ships, at the phone\\'s own size (60 pt), ' + (DATA.icon ? 'with ' + esc(DATA.app) + ' in the row.' : 'the row ' + esc(DATA.app) + ' joins.') + '</p><div class="home">';
  for (const f of DATA.home) h += '<figure>' + tile(f.svg, S.home) + '<figcaption>' + esc(f.name) + '<br>' + esc(f.path) + '</figcaption></figure>';
  h += '</div>';
  }
  h += '<h2>Current and proposed</h2><p class="sub">' + (DATA.current ? 'Current = ' + esc(DATA.current.label) + '. ' : '') + (DATA.glyphs ? 'Each at ' + S.big + ', then the ramp down to 16, then its set references at ' + S.ref + '.' : 'Proposed at ' + S.big + ', then the ramp down to the favicon, then the two lettering siblings at ' + S.ref + ' for weight.') + '</p>';
  h += '<div class="head" style="--big:' + S.big + 'px">' + (DATA.current ? '<span class="c">current · ' + S.big + '</span>' : DATA.rows.some((r) => r.current) ? '<span class="c">current · ' + S.big + '</span>' : '') + '<span class="c">proposed · ' + S.big + '</span><span>ramp ' + S.ramp.join(' · ') + '</span><span>' + (DATA.glyphs ? 'set refs' : 'family') + ' · ' + S.ref + '</span></div>';
  for (const r of DATA.rows) {
    if (r.heading) h += '<h2>' + esc(r.heading) + '</h2>' + (r.sub ? '<p class="sub">' + esc(r.sub) + '</p>' : '');
    h += '<div class="row"><div class="name">' + esc(r.id) + (r.group ? ' <span class="cat">· ' + esc(r.group) + '</span>' : '') + (r.note ? ' <span class="note">— ' + esc(r.note) + '</span>' : '') + (DATA.hidePath ? '' : '<span class="path">' + esc(r.path) + '</span>') + '</div><div class="cells">';
    const L = DATA.labels; const lab = (t) => (L && t ? '<span class="tag">' + esc(t) + '</span>' : '');
    if (r.current) h += '<div class="cell">' + tile(r.current, S.big) + lab(L && L.current) + '</div>'; else if (DATA.current) h += '<div class="cell">' + tile(DATA.current.svg, S.big) + lab(L && L.current) + '</div>';
    h += '<div class="cell">' + tile(r.svg, S.big) + lab(L && L.proposed) + '</div>';
    h += '<div class="cell"><div class="ramp">' + S.ramp.map((px) => '<div class="cell">' + tile(r.svg, px) + '<span class="tag">' + px + '</span></div>').join('') + '</div></div>';
    /* glyphs mode: a row may name its own set neighbours (2026-11-18, kolbox round 2) */
    h += '<div class="refs">' + (r.refs || DATA.refs).map((f) => '<div class="cell">' + tile(f.svg, S.ref) + '<span class="tag">' + esc(f.name) + '</span></div>').join('') + '</div>';
    h += '</div></div>';
  }
  if (DATA.words.length) {
    h += '<h2>Words</h2><p class="sub">Brand register — clear, structured, quietly confident. These ship with the icon.</p><div class="words">';
    for (const [k, v, note] of DATA.words) h += '<div><span>' + esc(k) + '</span><span>' + esc(v) + (note ? ' <em>— ' + esc(note) + '</em>' : '') + '</span></div>';
    h += '</div>';
  }
  mount.innerHTML = h;
}
render(document.getElementById('mount-light'), 'light');
render(document.getElementById('mount-dark'), 'dark');
const btns = [document.getElementById('guides-btn-l'), document.getElementById('guides-btn-r')];
btns.forEach((b) => b.addEventListener('click', () => {
  const on = document.body.classList.toggle('guides-on');
  btns.forEach((x) => { x.textContent = 'guides · ' + (on ? 'on' : 'off'); x.setAttribute('aria-pressed', String(on)); });
}));
</script>`

fs.writeFileSync(path.join(outdir, 'preview.html'), `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n</head>\n<body class="guides-on">\n${body}\n</body>\n</html>\n`)
fs.writeFileSync(path.join(outdir, 'artifact.html'), body + '\n')
fs.writeFileSync(path.join(outdir, 'legend.txt'), [
  `${spec.app} app icon — proposal, ${new Date().toISOString().slice(0, 10)}`,
  `page: preview.html (open it) · artifact.html (the same, published)`,
  `current: ${current ? spec.current.svg : 'none'}`,
  `pick: ${spec.pick || 'open'}${picked ? ` → ${picked.path}` : ''}`,
  'candidates:',
  ...rows.map((r) => `  ${r.id}  ${r.path}  ${r.group}${r.note ? ' — ' + r.note : ''}`),
  ...(wordmarks.length ? ['wordmarks:', ...wordmarks.map((w) => `  ${w.id}  ${w.path}${w.note ? ' — ' + w.note : ''}`)] : []),
  'family (as shipped):',
  ...fam.map((f) => `  ${f.name}  ${f.path}`),
].join('\n') + '\n')
console.log(`${outdir}: preview.html · artifact.html · ${rows.length} candidate svgs · legend.txt`)
