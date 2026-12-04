// kol-figma nesting check — read-only, by component KEY, never by name (issue 99, 2026-11-07).
// Paste as the body of one use_figma call per page; set PAGE_ID (and optionally ROOT_IDS to narrow).
// A layer whose name equals a KOL master's name (or `Master/variant`) passes ONLY if it is the master itself
// or an INSTANCE whose mainComponent (or its parent set) IS that master. Any FRAME / GROUP / other node,
// or an instance of a different component, carrying a master's name is a FAKE.
// Two instance cases pass by key too: an icon-named layer on an IconLoader instance (the code's <Icon name>),
// and X on a sibling master named `X <qualifier>` (Input → `Input float`: the code's one component, its float variant).
// ponytail: names are resolved against the master pages only (trash and instance pages hold no masters);
// instances are not descended — their internals are their master's job, checked on the master's own page.

const PAGE_ID = 'REPLACE';
const ROOT_IDS = []; // empty = the whole page
const MASTER_PAGES = ['29:2', '309:88', '1103:28123', '1103:28124', '1103:28125', '1218:87', '2144:9849']; // Iconset, Atoms, Molecules, Organisms, Modules, Utilities, Styleguide
const CAP = 200;

// 1. every master: name → [ids] (a set, or a component that is not a variant); icon names kept apart
const masters = new Map();
const iconNames = new Set();
// plus any page named `↳ Components` in this file: a consumer file's masters live there, and ids differ per file (2026-12-03)
const masterPages = [...new Set([...MASTER_PAGES, ...figma.root.children.filter((p) => /↳[\s\u3000]*Components$/.test(p.name)).map((p) => p.id)])];
for (const pid of masterPages) {
  const p = await figma.getNodeByIdAsync(pid);
  if (!p) continue;
  await p.loadAsync();
  for (const n of p.findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] })) {
    if (n.type === 'COMPONENT' && n.parent && n.parent.type === 'COMPONENT_SET') continue;
    if (n.name.startsWith('_') || n.name.startsWith('.')) continue;
    if (!masters.has(n.name)) masters.set(n.name, []);
    masters.get(n.name).push(n.id);
    if (pid === '29:2') iconNames.add(n.name);
  }
}

const loaderIds = masters.get('IconLoader') || [];
const siblingIds = (name) => [...masters.entries()].filter(([k]) => k.startsWith(name + ' ')).flatMap(([, v]) => v);
const masterFor = (name) => masters.get(name) || masters.get(name.split('/')[0].trim()) || null;
const ownerMaster = (n) => { for (let a = n.parent; a && a.type !== 'PAGE'; a = a.parent) if (a.type === 'COMPONENT_SET' || (a.type === 'COMPONENT' && a.parent.type !== 'COMPONENT_SET')) return a.name; return null; };

const page = await figma.getNodeByIdAsync(PAGE_ID);
await figma.setCurrentPageAsync(page);
const roots = ROOT_IDS.length ? await Promise.all(ROOT_IDS.map((id) => figma.getNodeByIdAsync(id))) : [page];

const out = { page: page.name, checked: 0, passed: 0, fakes: [], fakeCount: 0, byOwner: {} };
async function walk(n) {
  const ids = n.type !== 'PAGE' && n.type !== 'SECTION' ? masterFor(n.name) : null;
  // a text layer named by its own characters is not claiming to be a component
  const autoText = n.type === 'TEXT' && n.autoRename;
  // a board that holds the master itself (the family's doc frame) is not posing as it
  const board = ids && n.type !== 'INSTANCE' && 'findOne' in n && !!n.findOne((d) => ids.includes(d.id));
  // icon names are plain words (line, image): a non-instance only poses as an icon if it is a small drawn glyph
  const notGlyph = ids && iconNames.has(n.name) && n.type !== 'INSTANCE' && !(n.width <= 32 && n.height <= 32 && 'findOne' in n && n.findOne((d) => d.type === 'VECTOR' || d.type === 'BOOLEAN_OPERATION'));
  if (ids && !autoText && !board && !notGlyph) {
    out.checked++;
    let ok = ids.includes(n.id);
    if (!ok && n.type === 'INSTANCE') {
      const mc = await n.getMainComponentAsync();
      const key = mc && (mc.parent && mc.parent.type === 'COMPONENT_SET' ? mc.parent.id : mc.id);
      const base = masters.has(n.name) ? n.name : n.name.split('/')[0].trim();
      // a remote main (library-util `Swatch`, `Header`…) is another library's component by key, never a fake of a local name
      ok = !!mc && (mc.remote || ids.includes(mc.id) || ids.includes(key) || (iconNames.has(base) && loaderIds.includes(key)) || siblingIds(base).includes(key));
    }
    if (ok) out.passed++;
    else {
      out.fakeCount++;
      const owner = ownerMaster(n) || '(none)';
      out.byOwner[owner] = (out.byOwner[owner] || 0) + 1;
      if (out.fakes.length < CAP) out.fakes.push([n.name, n.id, n.type, owner].join('|'));
    }
  }
  if (n.type === 'INSTANCE' || !('children' in n)) return;
  for (const c of n.children) await walk(c);
}
for (const r of roots) if (r) await walk(r);
return out;
