// kol-figma audit — read-only. Paste as the body of one use_figma call.
// DEFAULT SCOPE IS EVERY PAGE (2026-11-12): leave ROOT_IDS empty and it walks every page of the file, `_trash` and
// `_stash` included (their hits carry the page name — report them apart). Set ROOT_IDS to narrow it to what you touched,
// or to one page id per call when a whole-file walk is too slow for one call (fan the pages out in parallel).
// Any `errors` entry blocks the report: fix, re-run on the fixed roots, report the clean result.
// ponytail: geometry by absoluteBoundingBox, instances not descended (their internals are the master's job).

const ROOT_IDS = [];
const MASTER_PAGES = ['309:88', '1103:28123', '1103:28124', '1103:28125', '1218:87', '29:2', '309:87', '1138:88', '1138:87', '40:8923', '1232:89', '2144:9849', '31:16']; // library--util Components (31:16, 2026-12-03); library: Atoms · Molecules · Organisms · Modules · Utilities · Iconset · Foundations · ❖ 01 Buttons · _util; float file: Parts · library Identity (1232:89, the mark system), Styleguide (2144:9849, @kolkrabbi/styleguide masters)
const ICON_PAGE = '29:2';
const CAP = 15; // entries per rule; counts are always full. FULL = true lists every error entry (the sweep); warnings stay capped.
const FULL = false;
// LAW 15 · 16 (2026-11-12): sheets, wrappers, clip on the sheet, list rows.
const SHEET = /^(PopoverPanel|ModalShell|RailFloat|FloatModule|Card|_Field|Field|Sheet|Panel)$/;
const ROW = /^(?!.*card)(?:.*(?:(^|[^a-z])(row|item|option)s?([^a-z]|$)|Row$|Item$|Option$))/i; // list rows only — a card (SectionCardItem…) is not a row (2026-11-12)
const LIT = /^(selected|current|active|on|checked|true)$/i;
const STATE_KEY = /^(state|selected|current|active|checked|status)$/i;
const CONTROL = /^(Dropdown|Slider|Input|ToggleSwitch|TabsRow)\b/;
const RAIL = /^(RailFloat|FloatModule|PropertyRail|NavRail ?float|NavRailFloat)$/; // ReadingContents is body content of FloatModule rail=contents
const RAIL_W = [264, 360];
const SHELL_PARTS = ['header', 'body', 'footer'];
const TAILWIND = /^-?(?:(?:min-|max-)?[wh]-(?:\d+(?:\.\d+)?|full|auto|fit|screen|px|min|max|\[.*\])|flex-(?:1|auto|none|col|row|wrap)|(?:grow|shrink)(?:-0)?|gap(?:-[xy])?-\d+(?:\.\d+)?|[pm][xytblr]?-\d+(?:\.\d+)?|items-(?:center|start|end|stretch|baseline)|justify-(?:center|start|end|between|around)|self-(?:auto|start|end|center|stretch)|truncate|overflow-(?:hidden|auto|scroll|visible)|rounded(?:-(?:sm|md|lg|xl|full|none))?|inset-\d+|z-\d+)$/;

// NARROW EXEMPTIONS (plan-2026-11-12-float-rails-figma W12, 2026-11-12) — matched by component family (and layer name), never a
// broad pattern. Each hit lands in `out.exempt` (listed by node), never in errors. Add a line only on the user's ruling.
const EXEMPT = [
  { rule: 'raw-label', fam: /^Modal$/, why: 'Modal title beside its control: a heading, not a label row (W12.1)' },
  { rule: 'raw-label', fam: /^MediaLibrary\/stats$/, why: 'MediaLibrary count line beside the unlabelled tile-size slider: a heading (W12.1)' },
  { rule: 'not-instance-part', fam: /^TimelineRail$/, name: /^settings$/, why: 'TimelineRail toolbar settings: a one-off named group, not repeated (W12.2)' },
  { rule: 'not-instance-part', fam: /^HubSettings$/, name: /^about$/, why: 'HubSettings about column: a one-off named group, not repeated (W12.2)' },
  { rule: 'sheet-wrapper', fam: /^ThemeToggle$/, name: /^hop-icon$/, why: 'kol-sidenav-hop-icon: the 20 column for the 16 glyph (W12.4)' },
  { rule: 'sheet-wrapper', fam: /^ToggleCheckbox$/, name: /^indicator$/, why: 'toggle-checkbox-indicator: the drawn box (W12.4)' },
  { rule: 'sheet-wrapper', fam: /^ViewToggle$/, name: /^option$/, why: 'the option button: 32 round, hover fill (W12.4)' },
  { rule: 'sheet-wrapper', fam: /^Delta$/, name: /^change$/, why: 'arrow + value, 4 apart vs 8 to from (W12.4)' },
  { rule: 'list-no-gap', fam: /^$/, detail: /· _?(Role|Type|Token) row/, why: 'Styles doc tables: rows ruled by hairlines (the library-util doc parts Role row, Type row, Token row), not list rows with hover or selection (LAW 16)' },
  { rule: 'row-selected-filled', fam: /^(LayerRow|LayerStack\/row)$/, why: 'the LayerStack selection is an fg-12 fill, the user\'s pick 2026-11-12 (code: LayerRow selected)' },
  { rule: 'raw-label', fam: /^PlaybackBar$/, why: 'time and duration are clock readouts beside the scrubber, not labels (PlaybackBar.jsx; his ruling 2026-12-02, code wins)' },
  { rule: 'list-no-gap', fam: /^(SpecimenLive|SpecimenSpec)$/, why: 'specimen rows ruled by hairlines, no fill (SpecimenLive.jsx, SpecimenSpec.jsx; his ruling 2026-12-02, code wins)' },
  { rule: 'list-no-gap', fam: /^Table$/, why: 'table rows ruled by hairlines, gap 0 (Table.jsx; his ruling 2026-12-03, code wins)' },
];
const out = { errors: [], warnings: [], info: [], counts: {}, exempt: [] };
const shown = {};
let curPage = null;
const push = (lvl, rule, n, detail) => {
  if (lvl === 'errors') {
    const o0 = n.type === 'COMPONENT' ? n : ownerOf(n), f0 = o0 ? famName(o0) : '';
    const x = EXEMPT.find((e) => e.rule === rule && e.fam.test(f0) && (!e.name || e.name.test(n.name)) && (!e.detail || e.detail.test(String(detail))));
    if (x) { out.exempt.push({ rule, id: n.id, name: n.name, page: curPage && curPage.name, comp: f0, why: x.why }); return; }
  }
  out.counts[rule] = (out.counts[rule] || 0) + 1;
  shown[rule] = (shown[rule] || 0) + 1;
  if (shown[rule] <= CAP || (FULL && lvl === 'errors')) {
    const o = n.type === 'COMPONENT' ? n : ownerOf(n);
    out[lvl].push({ rule, id: n.id, name: n.name, page: curPage && curPage.name, comp: o ? famName(o) + (o.parent && o.parent.type === 'COMPONENT_SET' ? ' / ' + o.name : '') : '', detail });
  }
};
const mains = new Map();
const mainOf = async (n) => { if (!mains.has(n.id)) mains.set(n.id, await n.getMainComponentAsync()); return mains.get(n.id); };
const famName = (c) => !c ? '' : c.parent && c.parent.type === 'COMPONENT_SET' ? c.parent.name : c.name;
const ownerOf = (n) => { let p = n.parent; while (p && p.type !== 'COMPONENT' && p.type !== 'PAGE') p = p.parent; return p && p.type === 'COMPONENT' ? p : null; };
const isFloatMaster = (c) => {
  if (!c) return false;
  let s = c; while (s && s.type !== 'SECTION' && s.type !== 'PAGE') s = s.parent;
  const fam = famName(c);
  return /float/i.test(c.name) || /float/i.test(fam) || (s && s.type === 'SECTION' && /float/i.test(s.name)) || /PropertyRail|ReadingContents|RailFloat|FloatModule/.test(fam);
};
const isShell = (c) => famName(c) === 'FloatModule' || c.children.filter((k) => SHELL_PARTS.includes(k.name)).length >= 2;
const painted = (n) => ['fills', 'strokes', 'effects'].some((k) => Array.isArray(n[k]) && n[k].some((p) => p.visible !== false));
const box = (n) => n.absoluteBoundingBox;
const hit = (a, b) => a && b && a.x < b.x + b.width - 0.5 && b.x < a.x + a.width - 0.5 && a.y < b.y + b.height - 0.5 && b.y < a.y + a.height - 0.5;
const inside = (a, b) => a.x >= b.x - 0.5 && a.y >= b.y - 0.5 && a.x + a.width <= b.x + b.width + 0.5 && a.y + a.height <= b.y + b.height + 0.5;
const pageOf = (n) => { while (n && n.type !== 'PAGE') n = n.parent; return n; };
const isLayoutChild = (n) => n.parent && 'layoutMode' in n.parent && n.parent.layoutMode !== 'NONE' && n.layoutPositioning !== 'ABSOLUTE';
const lit = (paints) => Array.isArray(paints) && paints.some((p) => p.visible !== false && (p.opacity == null || p.opacity > 0.001));
const shadow = (n) => Array.isArray(n.effects) && n.effects.some((e) => e.visible !== false && e.type === 'DROP_SHADOW');
const spills = (k, p) => { const b = box(k), c = box(p); if (!b || !c) return false; return k.effects.some((e) => { if (e.visible === false || e.type !== 'DROP_SHADOW') return false; const r = (e.radius || 0) + (e.spread || 0), ox = e.offset ? e.offset.x : 0, oy = e.offset ? e.offset.y : 0; return b.x + ox - r < c.x - 0.5 || b.y + oy - r < c.y - 0.5 || b.x + b.width + ox + r > c.x + c.width + 0.5 || b.y + b.height + oy + r > c.y + c.height + 0.5; }); };
const rounded = (n) => 'cornerRadius' in n && (n.cornerRadius === figma.mixed || n.cornerRadius > 0);
const draws = (n) => lit(n.fills) && rounded(n); // a sheet: fill + radius (shadow optional)
const noPad = (n) => !('paddingLeft' in n) || [n.paddingLeft, n.paddingRight, n.paddingTop, n.paddingBottom].every((v) => !v);
const fillDesc = (n) => (lit(n.fills) ? n.fills.filter((p) => p.visible !== false).map((p) => (p.boundVariables && p.boundVariables.color ? 'var' : p.type) + (p.opacity != null && p.opacity < 1 ? '@' + Math.round(p.opacity * 100) : '')).join('+') : 'none');
async function isSheet(k) {
  if (k.type !== 'INSTANCE') return false;
  const f = famName(await mainOf(k));
  return SHEET.test(f) || (draws(k) && shadow(k));
}

async function walk(n, fn) {
  await fn(n);
  if (n.type === 'INSTANCE' || !('children' in n)) return;
  for (const c of n.children) await walk(c, fn);
}

// A paint list is one visible SOLID bound to library-util's doc variable `name` (inside library--util itself, its local one).
const DOC_W = 1600; // the default doc frame width
const DOC_LADDER = [1200, 1600, 2000, 2200, 2400]; // PAGE-SETUP.md row d
const isUtilDoc = async (paints, name) => {
  const vis = Array.isArray(paints) ? paints.filter((p) => p.visible !== false) : [];
  if (vis.length !== 1 || vis[0].type !== 'SOLID') return false;
  const id = vis[0].boundVariables && vis[0].boundVariables.color && vis[0].boundVariables.color.id;
  const v = id && (await figma.variables.getVariableByIdAsync(id));
  // inside util itself figma.root.name reads "Document", so the file key decides (2026-12-03)
  return !!v && v.name === name && (v.remote || figma.fileKey === 'l0tvnukIzRz2TzVCfmJhav' || /library--util/i.test(figma.root.name));
};
const ROOTS = ROOT_IDS.length ? ROOT_IDS : figma.root.children.map((p) => p.id);
for (const id of ROOTS) {
  const root = await figma.getNodeByIdAsync(id);
  if (!root) { out.errors.push({ rule: 'missing-root', id }); continue; }
  if (root.type === 'PAGE') await root.loadAsync();
  const page = pageOf(root);
  curPage = page;
  // a consumer file keeps its masters on a page named `↳ Components`; ids differ per file, so the name decides there (2026-12-03, kol-website)
  const masterPage = page && (MASTER_PAGES.includes(page.id) || /↳[\s\u3000]*Components$/.test(page.name));
  const trashPage = page && /^_trash/i.test(page.name.trim());

  await walk(root, async (n) => {
    // 1. Layout: boards on a free canvas (page, section, a wrapper frame sitting on either) must not overlap or spill.
    //    Not inside screens or components — vectors and absolute layers overlap there on purpose.
    const board = n.type === 'PAGE' || n.type === 'SECTION' || (n.type === 'FRAME' && n.parent && (n.parent.type === 'PAGE' || n.parent.type === 'SECTION') && n.layoutMode === 'NONE' && n.children.some((c) => c.type === 'TEXT') && n.children.length > 2);
    if (board) {
      const kids = n.children.filter((c) => c.visible && box(c));
      for (let i = 0; i < kids.length; i++) for (let j = i + 1; j < kids.length; j++) {
        const a = kids[i], b = kids[j];
        if (!hit(box(a), box(b))) continue;
        const text = a.type === 'TEXT' || b.type === 'TEXT';
        push('errors', text ? 'label-on-frame' : 'overlap', a, `with ${b.id} "${b.name}"`);
      }
      if (n.type === 'SECTION') for (const c of kids) if (!inside(box(c), box(n))) push('errors', 'spill', c, `outside section ${n.id}`);
    }
    // 9. Section style (plan-2026-12-03-library-widths W3): a section is filled with library-util's doc/section and has no stroke.
    if (n.type === 'SECTION' && !trashPage) {
      if (lit(n.strokes)) push('errors', 'section-style', n, 'stroke on a section; sections carry none');
      if (!(await isUtilDoc(n.fills, 'doc/section'))) push('errors', 'section-style', n, `fill ${fillDesc(n)}; bind library-util doc/section (FFFFFF 10 %)`);
      // PAGE-SETUP row c: doc frames stacked down a section, 200 padding, 200 apart. A doc frame is a frame holding a Header and a Footer.
      const docs = ('children' in n ? n.children : []).filter((c) => c.type === 'FRAME' && c.visible !== false && 'children' in c && c.children.some((k) => k.name === 'Header') && c.children.some((k) => k.name === 'Footer')).sort((a, b) => a.y - b.y);
      for (let i = 0; i < docs.length; i++) {
        if (Math.round(docs[i].x) !== 200) push('errors', 'doc-frame-gap', docs[i], `x ${Math.round(docs[i].x)} in its section; the padding is 200`);
        const gap = i ? Math.round(docs[i].y - (docs[i - 1].y + docs[i - 1].height)) : Math.round(docs[i].y);
        if (gap !== 200) push('errors', 'doc-frame-gap', docs[i], i ? `${gap} below ${docs[i - 1].name}; doc frames sit 200 apart` : `y ${gap}; the first doc frame sits 200 from the top`);
      }
    }
    // 10. Set gap (W1): a set of several masters is auto layout, 64 apart both ways.
    if (n.type === 'COMPONENT_SET' && n.children.length > 1 && !trashPage) {
      const wrap = n.layoutWrap === 'WRAP';
      // A GRID set (labelled rows and columns) keeps its grid: it passes on 64 row and column gaps.
      const gridOk = n.layoutMode === 'GRID' && n.gridRowGap === 64 && n.gridColumnGap === 64;
      if (!gridOk && (n.layoutMode === 'NONE' || n.layoutMode === 'GRID' || n.itemSpacing !== 64 || (wrap && n.counterAxisSpacing !== 64))) push('errors', 'set-gap', n, `layout ${n.layoutMode}, gap ${n.layoutMode === 'GRID' ? n.gridRowGap + ' / ' + n.gridColumnGap : n.itemSpacing}${wrap ? ' / ' + n.counterAxisSpacing : ''}; want auto layout, gap 64`);
    }
    // 11. Unused property (W0): every non-variant property drives a layer, or Figma refuses to publish the component.
    if ((n.type === 'COMPONENT_SET' || (n.type === 'COMPONENT' && n.parent.type !== 'COMPONENT_SET')) && !n.remote) {
      const defs = Object.keys(n.componentPropertyDefinitions).filter((k) => n.componentPropertyDefinitions[k].type !== 'VARIANT');
      if (defs.length) {
        const used = new Set();
        for (const v of n.type === 'COMPONENT_SET' ? n.children : [n])
          for (const x of [v, ...v.findAll(() => true)]) { const r = x.componentPropertyReferences; if (r) for (const k of Object.values(r)) used.add(k); }
        const unused = defs.filter((k) => !used.has(k));
        if (unused.length) push('errors', 'unused-property', n, unused.map((k) => k.split('#')[0]).join(', '));
      }
    }
    // Sections on the page must not overlap each other.
    if (n.type === 'PAGE') {
      const secs = n.children.filter((c) => c.type === 'SECTION');
      for (let i = 0; i < secs.length; i++) for (let j = i + 1; j < secs.length; j++)
        if (hit(box(secs[i]), box(secs[j]))) push('errors', 'section-overlap', secs[i], `with ${secs[j].id}`);
      // PAGE-SETUP row b: sections side by side from 0,0, top-aligned, 200 apart; nothing loose beside them.
      // Cover and `_` pages are exempt (a Cover page holds its one frame; trash has no layout).
      const pname = n.name.replace(/[\s\u3000]/g, '');
      if (secs.length && !/^(Cover|---|_)/i.test(pname)) {
        const row = secs.slice().sort((a, b) => a.x - b.x);
        if (Math.round(row[0].x) !== 0 || Math.round(row[0].y) !== 0) push('errors', 'section-position', row[0], `first section at ${Math.round(row[0].x)},${Math.round(row[0].y)}; the row starts at 0,0`);
        for (let i = 0; i < row.length; i++) {
          if (row[i].x < 0 || row[i].y < 0) push('errors', 'section-position', row[i], `at ${Math.round(row[i].x)},${Math.round(row[i].y)}; nothing sits at a negative position`);
          else if (Math.round(row[i].y) !== Math.round(row[0].y)) push('errors', 'section-position', row[i], `y ${Math.round(row[i].y)}; sections are top-aligned at ${Math.round(row[0].y)}`);
          if (i) { const gap = Math.round(row[i].x - (row[i - 1].x + row[i - 1].width)); if (gap !== 200) push('errors', 'section-gap', row[i], `${gap} from ${row[i - 1].name}; sections sit 200 apart`); }
        }
        for (const c of n.children) if (c.type !== 'SECTION' && c.visible !== false) push('errors', 'outside-section', c, `${c.type} "${c.name}" at ${Math.round(c.x)},${Math.round(c.y)} sits on the page outside every section`);
      }
    }

    // 2. Component sets: no duplicate combos, same keys on every variant, no duplicate property names.
    if (n.type === 'COMPONENT_SET') {
      const seen = new Map();
      const keys = Object.keys(n.componentPropertyDefinitions).filter((k) => n.componentPropertyDefinitions[k].type === 'VARIANT').sort().join('|');
      for (const v of n.children) {
        const vp = v.variantProperties || {};
        const sig = Object.keys(vp).sort().map((k) => `${k}=${vp[k]}`).join(', ');
        if (Object.keys(vp).sort().join('|') !== keys) push('errors', 'variant-keys', v, sig);
        if (seen.has(sig)) push('errors', 'variant-duplicate', v, `${sig} also ${seen.get(sig)}`); else seen.set(sig, v.id);
      }
      const names = Object.keys(n.componentPropertyDefinitions).map((k) => k.split('#')[0]);
      const dup = names.filter((x, i) => names.indexOf(x) !== i);
      if (dup.length) push('errors', 'property-duplicate', n, [...new Set(dup)].join(', '));
      if (!n.description) push('warnings', 'no-description', n, '');
      // variants must not stack
      const vs = n.children;
      for (let i = 0; i < vs.length; i++) for (let j = i + 1; j < vs.length; j++)
        if (hit(box(vs[i]), box(vs[j]))) push('errors', 'variant-stacked', vs[i], `with ${vs[j].id}`);
    }

    // 3. Masters only on master pages.
    if ((n.type === 'COMPONENT' && n.parent.type !== 'COMPONENT_SET' || n.type === 'COMPONENT_SET') && !masterPage && !n.name.startsWith('_') && !n.name.startsWith('.'))
      push('errors', 'master-off-master-page', n, page && page.name);

    // 3b. Clip content ON (LAW 2026-11-12): every float master and every screen frame. A frame's clip cuts its children,
    //     never its own drop shadow. Float master = a component whose own name, set name or family section says float,
    //     or a float Rail (PropertyRail · ReadingContents · FloatModule). Screen frame = a frame or instance sitting
    //     straight on a page or section of a non-master page (SectionText and `_` doc-part labels excepted).
    // LAW 4 (2026-11-12): clip belongs on the frame that DRAWS the sheet. A float master that paints no fill of its own and only groups floats (AppFloatNav, RailTrigger open…) must NOT clip — its children cast the shadows
    if (n.type === 'COMPONENT' && masterPage && isFloatMaster(n) && !n.clipsContent && Array.isArray(n.fills) && n.fills.some((f) => f.visible !== false && (f.opacity ?? 1) > 0)) push('errors', 'clip-off', n, `float master ${famName(n)}`);
    if (!masterPage && (n.type === 'FRAME' || n.type === 'INSTANCE') && n.parent && (n.parent.type === 'PAGE' || n.parent.type === 'SECTION') && !n.clipsContent) {
      let label = false;
      if (n.type === 'INSTANCE') { const m = await n.getMainComponentAsync(); const nm = m ? (m.parent && m.parent.type === 'COMPONENT_SET' ? m.parent.name : m.name) : ''; label = /^SectionText$|^_/.test(nm); }
      if (!label) push('errors', 'clip-off', n, 'screen frame');
    }

    // 6. The LAW card checks (LAW.md beside SKILL.md, 2026-11-12). Inside any master, trash included.
    const owner = n.type === 'COMPONENT' ? n : ownerOf(n);
    if (owner) {
      const fam = famName(owner);
      // shell parts: header · body · footer are SLOTS; header/footer carry an instance
      if (n.type === 'COMPONENT' && isShell(n)) for (const k of n.children) {
        if (!SHELL_PARTS.includes(k.name)) continue;
        if (k.type !== 'SLOT') push('errors', 'frame-not-slot', k, `${k.type} in shell ${fam}`);
        if (k.name !== 'body') {
          const ok = k.type === 'INSTANCE' || (k.type === 'SLOT' && k.children.every((c) => c.type === 'INSTANCE'));
          if (!ok) push('errors', 'not-instance-part', k, `${k.name} is ${k.type} of loose layers in ${fam}`);
        }
      }
      // rail width
      if (n.type === 'COMPONENT' && RAIL.test(fam)) {
        const w = Math.round(n.width), vp = n.variantProperties || {};
        if (!RAIL_W.includes(w) && !(vp.collapsed === 'true' && w === 72)) push('errors', 'rail-width', n, `${w} ∉ {264, 360}`);
      }
      // folded = the open tree, body/footer hidden
      // collapse-v (plan-2026-11-12-one-header W2; `folded` until every shell is renamed) — shells only: Header's collapsedV is not a shell
      const CV = n.variantProperties && ('collapse-v' in n.variantProperties ? 'collapse-v' : 'folded' in n.variantProperties ? 'folded' : null);
      if (n.type === 'COMPONENT' && CV && n.variantProperties[CV] === 'true' && n.parent.type === 'COMPONENT_SET' && isShell(n)) {
        const want = Object.entries(n.variantProperties).map(([k, v]) => (k === CV ? 'false' : v));
        const keys = Object.keys(n.variantProperties);
        const open = n.parent.children.find((v) => keys.every((k, i) => v.variantProperties[k] === want[i]));
        const sig = (c) => c.children.map((k) => `${k.type}:${k.name}`).join(' · ');
        const bad = [];
        if (!open) bad.push('no open twin');
        else if (sig(open) !== sig(n)) bad.push(`tree [${sig(n)}] ≠ open [${sig(open)}]`);
        for (const k of n.children) if ((k.name === 'body' || k.name === 'footer') && k.visible) bad.push(`${k.name} visible`);
        if (!n.children.some((k) => k.name === 'body')) bad.push('body missing');
        if (bad.length) push('errors', 'folded-tree', n, bad.join('; '));
      }
      if (n.type === 'FRAME') {
        // unnamed / empty / spacer frames
        if (/^Frame( \d+)?$/.test(n.name)) push('errors', 'unnamed-frame', n, `in ${fam}`);
        if (n.children.length === 0 && !painted(n)) push('errors', isLayoutChild(n) ? 'spacer-frame' : 'empty-frame', n, `${Math.round(n.width)}×${Math.round(n.height)} in ${fam}`);
        // a named frame holding glyph + text + button with no instance for the part
        if (!/^Frame( \d+)?$/.test(n.name)) {
          let glyph = false, button = false;
          const text = n.children.some((k) => k.type === 'TEXT');
          for (const k of n.children) if (k.type === 'INSTANCE') {
            const m = await mainOf(k), mp = m && pageOf(m), mf = famName(m);
            if ((mp && mp.id === ICON_PAGE) || /^IconLoader$/.test(mf)) glyph = true;
            if (/button/i.test(mf) || /button/i.test(k.name)) button = true;
          }
          if (glyph && text && button) push('errors', 'not-instance-part', n, `loose glyph + text + button in ${fam}`);
        }
      }
      // a text label beside a control, outside LabeledControl
      if (n.type === 'TEXT' && !/^LabeledControl/.test(fam) && n.parent && 'children' in n.parent) {
        for (const k of n.parent.children) if (k.type === 'INSTANCE' && CONTROL.test(famName(await mainOf(k)))) { push('errors', 'raw-label', n, `beside ${k.name} (${famName(await mainOf(k))}) in ${fam}`); break; }
      }
      // chevrons bound to the chevron variable (size/float/chev-*), searched through instances
      if (n.type === 'INSTANCE' && isFloatMaster(owner)) {
        for (const g of [n, ...n.findAllWithCriteria({ types: ['INSTANCE'] })]) {
          const m = await mainOf(g);
          if (!m || !/chevron|caret/i.test(m.name) || pageOf(m).id !== ICON_PAGE) continue;
          // LAW 9 binds the FLOAT chevron token: the glyph sits directly in the float master (an icon) or rides a float part (Dropdown float, Button float…); a non-float Dropdown inside a float section is not float (2026-11-12)
          const nm = await mainOf(n); let floatChain = !!nm && (pageOf(nm).id === ICON_PAGE || /^IconLoader$/.test(famName(nm)));
          for (let p = g; p && p !== n.parent && !floatChain; p = p.parent) if (p.type === 'INSTANCE') { const pm = await mainOf(p); if (pm && /float(?!\s*=\s*false)/i.test(pm.name + ' ' + famName(pm))) floatChain = true; /* `float=false` variants are not float */ }
          if (!floatChain) continue;
          let bound = false;
          for (let p = g; p && p !== n.parent && !bound; p = p.parent) {
            const b = p.boundVariables || {};
            for (const id of [b.width && b.width.id, b.height && b.height.id].filter(Boolean)) { const v = await figma.variables.getVariableByIdAsync(id); if (v && /chev/.test(v.name)) bound = true; }
          }
          if (!bound) push('errors', 'chevron-size', n, `${m.name} ${Math.round(g.width)} not bound to size/float/chev-* in ${fam}`);
        }
      }
    }
    // variant property with exactly two values must be a boolean
    if (n.type === 'COMPONENT_SET') for (const [k, d] of Object.entries(n.componentPropertyDefinitions))
      if (d.type === 'VARIANT' && d.variantOptions.length === 2 && ![...d.variantOptions].sort().join() .toLowerCase().match(/^false,true$/)) push('errors', 'two-value-variant', n, `${k} [${d.variantOptions.join(', ')}] — two options must be a toggle: boolean, or a true/false variant (LAW 7)`);
    // Tailwind class names as layer names
    if (n.type !== 'PAGE' && n.type !== 'SECTION' && TAILWIND.test(n.name)) push('errors', 'tailwind-name', n, n.parent && n.parent.name);
    // LAW 18 (2026-11-13): an instance's layer name IS its component's name — never renamed, so the source is readable
    if (n.type === 'INSTANCE') { const fam = famName(await mainOf(n)); if (fam && n.name !== fam) push('errors', 'instance-renamed', n, `"${n.name}" is ${fam}`); }
    // LAW 23 (2026-11-21): doc parts come from library--util — a local copy of one is an error everywhere but in that file
    if ((n.type === 'COMPONENT' || n.type === 'COMPONENT_SET') && !n.remote && /^_(Annotation|Header|Footer|Name|Label|Track|Keyline)$/i.test(n.name) && !/library--util/i.test(figma.root.name)) push('errors', 'local-util-copy', n, 'use the instance from library--util; do not make a local copy');
    // LAW 19 (2026-11-13): a section holds frames only — no loose text items
    if (n.type === 'TEXT' && n.parent && n.parent.type === 'SECTION') push('errors', 'loose-text-in-section', n, n.parent.name);

    // 7. LAW 15 · 4 · 16 (2026-11-12) — everywhere: masters, specimens, screens.
    if (n.type !== 'INSTANCE' && 'children' in n && n.type !== 'PAGE' && n.type !== 'SECTION' && n.type !== 'COMPONENT_SET') {
      const kids = n.children;
      // [sheet-background] a sheet instance as a background layer with the content as its sibling; or a hidden `_` base layer
      for (const k of kids) {
        if (!k.visible && /^_/.test(k.name) && (k.type === 'INSTANCE' || k.type === 'FRAME')) { push('errors', 'sheet-background', k, `hidden base layer "${k.name}" in ${n.name}`); continue; }
        if (!k.visible || !(await isSheet(k))) continue;
        const sb = box(k), sibs = kids.filter((o) => o !== k && o.visible && box(o));
        const over = sibs.filter((o) => { const b = box(o); const ix = Math.max(0, Math.min(b.x + b.width, sb.x + sb.width) - Math.max(b.x, sb.x)), iy = Math.max(0, Math.min(b.y + b.height, sb.y + sb.height) - Math.max(b.y, sb.y)); return ix * iy > 0.5 * b.width * b.height; });
        if (over.length && over.some((o) => kids.indexOf(o) > kids.indexOf(k))) push('errors', 'sheet-background', k, `${famName(await mainOf(k))} under sibling(s) ${over.map((o) => `"${o.name}"`).join(', ')} in ${n.name}`);
      }
      // [sheet-wrapper] a frame or component whose only job is to wrap a sheet instance
      const vis = kids.filter((k) => k.visible);
      /* LAW 15: "A preset component may hold exactly one shell instance when its own frame draws nothing (no fill, stroke, shadow, radius, clip)" — any sheet, not only FloatModule (his ruling 2026-11-12, RailSettings; the six Card presets in metrics--kol-ds-ui, 2026-12-02) */
      const presetShell = n.type === 'COMPONENT' && !n.clipsContent && vis.length === 1 && !painted(n) && !rounded(n) && (await isSheet(vis[0]));
      if (!presetShell && (n.type === 'COMPONENT' || (n.type === 'FRAME' && ownerOf(n))) && vis.length === 1 && !painted(n) && noPad(n) && (await isSheet(vis[0])))
        push('errors', 'sheet-wrapper', n, `wraps only ${famName(await mainOf(vis[0]))} (${vis[0].id}); no fill, shadow or padding of its own`);
      // [clip-off-sheet] the frame that draws the sheet (fill + radius) must clip
      if ((n.type === 'COMPONENT' || n.type === 'FRAME') && kids.length && draws(n) && !n.clipsContent)
        push('errors', 'clip-off-sheet', n, `fill ${fillDesc(n)} + radius ${n.cornerRadius === figma.mixed ? 'mixed' : n.cornerRadius}${shadow(n) ? ' + shadow' : ''}, clip off`);
      // [clip-cuts-shadow] a clipping frame whose own child draws the drop shadow (the clip cuts it)
      if (n.clipsContent && !(n.parent && (n.parent.type === 'PAGE' || n.parent.type === 'SECTION'))) for (const k of vis) if (shadow(k) && spills(k, n)) push('errors', 'clip-cuts-shadow', k, `${k.type} "${k.name}" draws a drop shadow inside clipping ${n.type} "${n.name}"`);
      // [list-rows] a vertical list of ≥2 rows: two lit at once, or 0 gap so fills touch
      if (n.layoutMode === 'VERTICAL') {
        const rows = [];
        for (const k of vis) {
          if (k.type === 'INSTANCE') { const f = famName(await mainOf(k)); if (ROW.test(f) || ROW.test(k.name)) rows.push(k); }
          else if (k.type === 'FRAME' && ROW.test(k.name)) rows.push(k);
        }
        if (rows.length >= 2) {
          const litRows = rows.filter((r) => lit(r.fills));
          const sig = rows.map((r) => `${r.name}${r.variantProperties ? '{' + Object.entries(r.variantProperties).map(([a, b]) => a + '=' + b).join(',') + '}' : ''}:${fillDesc(r)}`).join(' | ');
          if (litRows.length >= 2) push('errors', 'list-two-lit', n, `${litRows.length}/${rows.length} rows filled · gap ${n.itemSpacing} · ${sig}`.slice(0, 400));
          if (!n.itemSpacing && n.primaryAxisAlignItems !== 'SPACE_BETWEEN') push('errors', 'list-no-gap', n, `${rows.length} rows, gap 0 · ${sig}`.slice(0, 400));
        }
      }
    }
    // [row-selected-filled] LAW 16 (2026-11-12, superseded "dot, no fill"): a row master's selected/current variant, when
    // filled, is the fg/12 wash; its hover variant, when filled, is fg/04 (no stroke either way)
    if (n.type === 'COMPONENT_SET' && ROW.test(n.name)) for (const v of n.children) {
      const vp = v.variantProperties || {};
      const on = Object.entries(vp).find(([k, val]) => (STATE_KEY.test(k) && LIT.test(val)) || /^(selected|current|active)$/i.test(val));
      const hov = Object.entries(vp).find(([k, val]) => /^hover$/i.test(val) || (/^hover$/i.test(k) && /^true$/i.test(val)));
      const want = on ? 'fg/12' : hov ? 'fg/04' : null;
      if (want && lit(v.fills)) {
        const names = [];
        for (const p of v.fills) if (p.visible !== false) { const vid = p.boundVariables && p.boundVariables.color && p.boundVariables.color.id; const vv = vid && (await figma.variables.getVariableByIdAsync(vid)); names.push(vv ? vv.name : p.type); }
        if (names.join('+') !== want) push('errors', 'row-selected-filled', v, `${(on || hov)[0]}=${(on || hov)[1]} filled ${names.join('+')}, LAW 16 wants ${want}`);
      }
    }

    // 8. The doc frame rule (FigmaDocFrameRule, 2026-11-28; SKILL.md §5): a frame holding a Header and a Footer instance is a
    //    doc frame: Header, Wrapper, Specimen, the masters and a floating Annotation, Footer. Fails: a `Grid` or `Column(s)`
    //    layer, an Annotation inside auto layout, a raw colour on a doc part (the frame, Wrapper, Specimen, the set).
    //    Master internals (COMPONENT, INSTANCE) are the master's job and are not entered.
    if (n.type === 'FRAME' && n.children.length >= 2) {
      const fams = [];
      for (const k of n.children) fams.push(k.type === 'INSTANCE' ? famName(await mainOf(k)) : '');
      if (fams.some((f) => /^_?Header$/.test(f)) && fams.some((f) => /^_?Footer$/.test(f))) {
        const docWalk = async (x) => {
          if (x !== n && x.type !== 'INSTANCE' && /^(Grid|Columns?)( · .*)?$/.test(x.name)) push('errors', 'doc-grid-column', x, `"${x.name}" in doc frame ${n.name}; one layer holds the masters`);
          if (x.type === 'INSTANCE') {
            if (/^_?Annotation$/.test(famName(await mainOf(x))) && x.layoutPositioning !== 'ABSOLUTE' && x.parent && x.parent.layoutMode && x.parent.layoutMode !== 'NONE') push('errors', 'doc-annotation-in-layout', x, `in ${x.parent.name} of doc frame ${n.name}; set ignore auto layout`);
            return;
          }
          if (x.type !== 'COMPONENT') for (const prop of ['fills', 'strokes']) {
            const ps = x[prop], styled = prop === 'fills' ? x.fillStyleId : x.strokeStyleId;
            if (Array.isArray(ps) && !styled && ps.some((p) => p.type === 'SOLID' && p.visible !== false && !(p.boundVariables && p.boundVariables.color))) push('errors', 'doc-raw-colour', x, `raw ${prop} on doc part "${x.name}" of ${n.name}; bind a doc/* variable`);
          }
          if (x.type === 'COMPONENT' || !('children' in x)) return;
          for (const c of x.children) await docWalk(c);
        };
        await docWalk(n);
        // Atoms (309:88): a set with variants carries util Annotation labels in its doc frame (LAW 24 f).
        { const sets = n.findAll((x) => x.type === 'COMPONENT_SET' && x.children.length > 1);
          if (sets.length) { const notes = []; for (const x of n.findAll((y) => y.type === 'INSTANCE')) if (/^_?Annotation$/.test(famName(await mainOf(x)))) notes.push(x);
            if (!notes.length) push('errors', 'doc-no-labels', n, `${sets.map((x) => x.name).join(', ')} has variants and no Annotation label`); } }
        // Atoms (309:88): a doc frame is exactly Header, Specimen, Footer.
        { const kids = n.children.filter((k) => !(k.type === 'INSTANCE' && k.layoutPositioning === 'ABSOLUTE')).map((k) => k.name).join(',');
          if (kids !== 'Header,Specimen,Footer') push('errors', 'doc-frame-tree', n, `[${kids}]; Atoms is [Header,Specimen,Footer]`); }
        if (!trashPage) {
          // 06-page-setup.md row d: a doc frame's width is on the ladder.
          if (!DOC_LADDER.includes(Math.round(n.width))) push('errors', 'doc-frame-too-wide', n, `${Math.round(n.width)} is off the ladder ${DOC_LADDER.join(', ')}`);
          // W1: nothing in a doc frame reaches past its edges (a fixed frame narrower than its Specimen hides the overflow).
          { const B = box(n); const spill = n.findAll((x) => x.visible && (x.parent === n || (x.parent && x.parent.parent === n) || (x.layoutPositioning === 'ABSOLUTE' && x.type === 'INSTANCE' && !ownerOf(x) && !x.id.startsWith('I')))).find((x) => { const b = box(x); return b && (b.x < B.x - 1 || b.y < B.y - 1 || b.x + b.width > B.x + B.width + 1 || b.y + b.height > B.y + B.height + 1); });
            if (spill) push('errors', 'doc-frame-spill', spill, `"${spill.name}" reaches past doc frame ${n.name} (${Math.round(n.width)} wide); let the frame hug or wrap the Specimen`); }
        }
      }
    }

    // 4. Instances: linked, glyphs square.
    if (n.type === 'INSTANCE') {
      const main = await n.getMainComponentAsync();
      if (!main) { push('errors', 'instance-unlinked', n, ''); return; }
      const mp = pageOf(main);
      // stretched = aspect differs from its master's (wordmarks, og cards are non-square masters; 2026-11-05)
      if (mp && mp.id === ICON_PAGE && Math.abs(n.width / n.height - main.width / main.height) > 0.02) push('errors', 'glyph-stretched', n, `${n.width}×${n.height} vs master ${main.width}×${main.height}`);
    }

    // 5. Values: raw colours, unstyled text, fractional positions (outside instances only — walk never enters them).
    if (n.type !== 'INSTANCE' && n.type !== 'PAGE' && n.type !== 'SECTION') {
      for (const prop of ['fills', 'strokes']) {
        const paints = n[prop];
        if (!Array.isArray(paints)) continue;
        const styled = prop === 'fills' ? n.fillStyleId : n.strokeStyleId;
        paints.forEach((p) => { if (p.type === 'SOLID' && p.visible !== false && !(p.boundVariables && p.boundVariables.color) && !styled) push('warnings', `raw-${prop}`, n, ''); });
      }
      if (n.type === 'TEXT') {
        if (!n.textStyleId && !(n.boundVariables && n.boundVariables.fontFamily)) push('warnings', 'text-unstyled', n, n.characters.slice(0, 40));
        if (/lorem|ipsum|^placeholder$|^sample text$|^label$/i.test(n.characters)) push('errors', 'sample-text', n, n.characters.slice(0, 40));
        // clipped by a clipping ancestor
        let p = n.parent;
        while (p && p.type !== 'PAGE' && !(('clipsContent' in p) && p.clipsContent)) p = p.parent;
        if (p && p.type !== 'PAGE' && box(n) && box(p) && !inside(box(n), box(p))) push('warnings', 'text-clipped', n, `by ${p.id}`);
      }
      if (!isLayoutChild(n) && 'x' in n && (n.x % 1 || n.y % 1)) push('info', 'fractional-position', n, `${n.x},${n.y}`);
    }
  });
}

out.clean = out.errors.length === 0;
return out;
