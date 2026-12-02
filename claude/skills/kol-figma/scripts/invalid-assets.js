// kol-figma invalid-assets check — read-only. Mirrors the publish dialog's "INVALID ASSETS".
// Paste as the body of one use_figma call; PAGE_IDS = pages to scan (default: every page; split if it times out).
// Finds (a) UNUSED component properties: a non-VARIANT property on a component/set that no layer of any of its
// variants references (componentPropertyReferences) and (b) CORRUPT layer names: empty, control chars,
// `#id:id` property-suffix residue, variant names not shaped `prop=value`. Trash components (`_name`) count — they still publish as invalid.
// Both lists must be empty before a pass is handed back. Fix: bind the property to the layer the code carries it on, else delete it.
// ponytail: instances' internals are skipped (their master is checked on its own page); DETACH-able nesting not walked.

const PAGE_IDS = []; // empty = all pages
const CAP = 300;
const BAD_NAME = /[\u0000-\u001f\u007f​﻿]|#\d+:\d+/;

const pages = PAGE_IDS.length ? PAGE_IDS.map(id => figma.root.children.find(p => p.id === id)) : figma.root.children;
const unused = [], corrupt = [];
let scannedComponents = 0;

function* walk(n) { // does not descend into instances
  yield n;
  if ('children' in n && n.type !== 'INSTANCE') for (const c of n.children) yield* walk(c);
}

for (const page of pages) {
  if (!page) continue;
  await page.loadAsync();
  for (const n of walk(page)) {
    if (n.type !== 'PAGE' && (n.name.trim() === '' || BAD_NAME.test(n.name)))
      corrupt.push({ page: page.name, id: n.id, type: n.type, name: JSON.stringify(n.name) });
  }
  const owners = page.findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] })
    .filter(n => !(n.type === 'COMPONENT' && n.parent && n.parent.type === 'COMPONENT_SET'));
  for (const o of owners) {
    scannedComponents++;
    if (o.type === 'COMPONENT_SET') for (const v of o.children) // a variant name must be `prop=value[, prop=value]`
      if (!/^[^=,]+=[^,]*(, [^=,]+=[^,]*)*$/.test(v.name)) corrupt.push({ page: page.name, id: v.id, type: 'VARIANT', name: JSON.stringify(v.name) });
    const defs = o.componentPropertyDefinitions;
    const keys = Object.keys(defs).filter(k => defs[k].type !== 'VARIANT');
    if (!keys.length) continue;
    const used = new Set();
    const variants = o.type === 'COMPONENT_SET' ? o.children : [o];
    for (const v of variants) for (const n of walk(v)) {
      const r = n.componentPropertyReferences;
      if (r) for (const k of Object.values(r)) used.add(k);
    }
    for (const k of keys) if (!used.has(k))
      unused.push({ page: page.name, id: o.id, name: o.name, key: k, type: defs[k].type, def: defs[k].defaultValue });
  }
}
return { scannedComponents, unusedCount: unused.length, corruptCount: corrupt.length, unused: unused.slice(0, CAP), corrupt: corrupt.slice(0, CAP) };
