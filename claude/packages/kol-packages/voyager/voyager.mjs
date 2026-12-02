#!/usr/bin/env node
// voyager — read VOYAGER, the KOL fake client, straight from kol-ds-ui's fixture
// (apps/voyager-fixture/src) and print it, or fill {{voyager:path}} tokens.
// Never copies the data: every run imports the live fixture, so it follows the DS.
//
//   voyager.mjs                 the top-level keys
//   voyager.mjs <path>          JSON at a dotted path   (info.contact.email)
//   voyager.mjs fill <file>     print <file> with {{voyager:<path>}} replaced
//
// Fixture: $VOYAGER_FIXTURE or ~/dev/projects/kol-ds-ui/apps/voyager-fixture/src.
import { register } from 'node:module'
import { readFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { pathToFileURL } from 'node:url'

const src = process.env.VOYAGER_FIXTURE ?? `${homedir()}/dev/projects/kol-ds-ui/apps/voyager-fixture/src`

// assets.js is Vite-only (import.meta.glob); under node its file lists become empty,
// so brand + guide still load. Asset files are read from <src>/assets by path instead.
register('data:text/javascript,' + encodeURIComponent(`
  export async function load(url, ctx, next) {
    const r = await next(url, ctx)
    if (!url.endsWith('/assets.js')) return r
    return { ...r, shortCircuit: true, source: String(r.source).replace(/import\\.meta\\.glob\\([^)]*\\)/g, '({})') }
  }`))

const mod = await import(pathToFileURL(`${src}/index.js`).href).catch((e) => {
  console.error(`voyager: cannot load the fixture at ${src} — ${e.message}`)
  process.exit(1)
})

const data = {
  info: mod.BRAND_INFO, bio: mod.BIO, timeline: mod.TIMELINE, press: mod.PRESS, awards: mod.AWARDS,
  companies: mod.COMPANIES, collaborations: mod.COLLABORATIONS, social: mod.SOCIAL, vendors: mod.VENDORS,
  stack: mod.STACK, sites: mod.LIVE_SITE_MAP, playbook: mod.MARKETING_PLAYBOOK, questions: mod.OPEN_QUESTIONS,
  brand: mod.VOYAGER_BRAND, guide: mod.VOYAGER_GUIDE, assets: `${src}/assets`,
}

const at = (path) => path.split('.').reduce((v, k) => (v == null ? undefined : v[k]), data)

const [cmd, arg] = process.argv.slice(2)
if (!cmd) {
  console.log(Object.keys(data).join('\n'))
} else if (cmd === 'fill') {
  let bad = 0
  const out = readFileSync(arg, 'utf8').replace(/\{\{voyager:([\w.]+)\}\}/g, (m, p) => {
    const v = at(p)
    if (v === undefined) { console.error(`voyager: no value at ${p}`); bad++; return m }
    return typeof v === 'object' ? JSON.stringify(v) : String(v)
  })
  process.stdout.write(out)
  process.exit(bad ? 1 : 0)
} else {
  const v = at(cmd)
  if (v === undefined) { console.error(`voyager: no value at ${cmd}`); process.exit(1) }
  console.log(typeof v === 'object' ? JSON.stringify(v, null, 2) : v)
}
