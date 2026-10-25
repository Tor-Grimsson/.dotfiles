#!/usr/bin/env node
// kol-print <doc.md> [--meta <print.json>] [--nn 07] [--out ~/Downloads] [--canvas-dir <dir>] [--work <dir>]
// One kol-docs markdown file → NN-<slug>-<doc>.{pdf,docx,md} in the Kolkrabbi A4 document style, then verifies them.
const fs = require('fs'), path = require('path'), os = require('os')
const { execFileSync } = require('child_process')
const { flow, frontmatter } = require('./lib/flow')
const { paginate } = require('./lib/paginate')
const { docx } = require('./lib/docx')
const { chrome } = require('./lib/chrome')

const ASSETS = path.join(__dirname, 'assets')
const STUDIO = require(path.join(ASSETS, 'studio.json'))
const CSS = fs.readFileSync(path.join(ASSETS, 'sheet.css'), 'utf8')

const argv = process.argv.slice(2), opt = {}, pos = []
for (let i = 0; i < argv.length; i++) argv[i].startsWith('--') ? (opt[argv[i].slice(2)] = argv[++i]) : pos.push(argv[i])
const die = (m) => { console.error('kol-print: ' + m); process.exit(1) }
const home = (p) => p && p.replace(/^~(?=\/|$)/, os.homedir())
if (!pos[0]) die('usage: kol-print <doc.md> [--meta print.json] [--nn NN] [--out dir] [--canvas-dir dir]')
const MD = path.resolve(home(pos[0]))
if (!fs.existsSync(MD)) die('no such file: ' + MD)

// project details: --meta, else the nearest .kol/print.json above the file
function findMeta(dir) {
  for (; dir !== path.dirname(dir); dir = path.dirname(dir)) { const f = path.join(dir, '.kol', 'print.json'); if (fs.existsSync(f)) return f }
}
const metaFile = home(opt.meta) || findMeta(path.dirname(MD))
if (!metaFile) die('no project details: pass --meta or write .kol/print.json at the repo root (see the skill)')
const meta = JSON.parse(fs.readFileSync(metaFile, 'utf8'))
for (const k of ['project', 'slug', 'client', 'dates']) if (!meta[k]) die(`${metaFile} is missing "${k}"`)

const base = path.basename(MD, '.md')
const nn = opt.nn || (base.match(/^(\d+)-/) || [])[1] || '01'
const docSlug = base.replace(/^\d+-/, '')
const name = `${nn}-${meta.slug}-${docSlug}`
const OUT = path.resolve(home(opt.out) || path.join(os.homedir(), 'Downloads'))
const work = home(opt.work) || fs.mkdtempSync(path.join(os.tmpdir(), 'kol-print-'))
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(work, { recursive: true })

async function main() {
  const src = fs.readFileSync(MD, 'utf8')
  const { fm, doc, html } = flow(src, meta, STUDIO)
  const pages = paginate(html, CSS, work)
  const n = pages.length
  const foot = `${STUDIO.studio}, ${meta.project} · ${doc}`

  // PDF: the sheets with the header drawn in place, printed at A4 (1190px sheet → zoom 0.6665, or 5 sheets print as 10 pages)
  const logo = fs.readFileSync(path.join(ASSETS, 'logo.svg'), 'utf8').replace('<svg ', '<svg style="height:71.4px;width:auto;display:block" ')
  const header = `<div style="position:absolute;left:64px;right:64px;top:64px;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:22.7px;align-items:start;font-size:20px;line-height:30px"><div style="grid-column:1/4;height:71.4px">${logo}</div><div style="grid-column:10/13">${STUDIO.contacts.join('<br>')}</div></div>`
  const sheet = (body, i) => `<section class="sheet"><div style="width:1190px;height:1684px;position:relative;box-sizing:border-box;background:#fff;color:#111;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:18px;line-height:27px;font-variant-numeric:tabular-nums">${header}<div class="c" style="position:absolute;left:64px;right:64px;top:226px;height:1318px;overflow:hidden">${body}</div><div style="position:absolute;left:64px;right:64px;bottom:64px;display:flex;justify-content:space-between;font-size:15px;line-height:22px;color:#888;border-top:1.5px solid #E2E2E2;padding-top:17px"><span>${foot}</span><span>${i + 1} / ${n}</span></div></div></section>`
  const printFile = path.join(work, 'print.html')
  fs.writeFileSync(printFile, `<!doctype html><meta charset="utf-8"><title>${doc}</title><style>@page{size:A4;margin:0}html{zoom:0.6665}body{margin:0}.sheet{width:1190px;height:1684px;overflow:hidden;break-after:page}${CSS}</style>${pages.map(sheet).join('')}`)
  const pdf = path.join(OUT, name + '.pdf')
  chrome(work, ['--no-pdf-header-footer', '--print-to-pdf-no-header', `--print-to-pdf=${pdf}`, 'file://' + printFile])

  // DOCX
  const docxFile = path.join(OUT, name + '.docx')
  await docx(pages, foot, `${doc} ${meta.project}`, docxFile)

  // MD: the source body under the export frontmatter
  const { body } = frontmatter(src)
  const y = (v) => (/[:#'"]/.test(v) ? JSON.stringify(v) : v)
  const lines = [['title', `${doc} ${meta.project}`], ['document', doc], ['type', fm.type], ['status', fm.status], ['updated', fm.updated],
    ['description', fm.description], ['client', meta.client], ['contact', meta.contact], ['designer', `${STUDIO.studio}, ${STUDIO.designer}`], ['dates', meta.dates]]
    .filter(([, v]) => v).map(([k, v]) => `${k}: ${y(v)}`)
  const tags = (fm.tags || []).map((t) => `  - ${t}`)
  fs.writeFileSync(path.join(OUT, name + '.md'), `---\n${lines.join('\n')}\n${tags.length ? 'tags:\n' + tags.join('\n') + '\n' : ''}---\n${body.startsWith('\n') ? '' : '\n'}${body}`)

  // optional: the sheets as canvas boards (.dc.html) + the canvas.json entries to merge into the Design artifact
  if (opt['canvas-dir']) {
    const dir = path.resolve(home(opt['canvas-dir'])); fs.mkdirSync(dir, { recursive: true })
    const tpl = fs.readFileSync(path.join(ASSETS, 'sheet.dc.html'), 'utf8')
    const docKey = doc.replace(/[^\w]+/g, '-'), boards = {}
    pages.forEach((p, i) => {
      const f = `${docKey}-${i + 1}.dc.html`
      fs.writeFileSync(path.join(dir, f), tpl.replace('{{TITLE}}', `${meta.short || meta.project} ${doc} ${i + 1} of ${n}`)
        .replace('{{DOCREF}}', meta.project.toUpperCase()).replace('{{BODY}}', p).replace('{{FOOT}}', foot).replace('{{PAGE}}', `${i + 1} / ${n}`))
      boards[f] = { x: i * 1270, y: 0, w: 1190, h: 1684, title: `${doc} · ${i + 1}/${n}`, page: docSlug }
    })
    fs.writeFileSync(path.join(dir, 'canvas-entries.json'), JSON.stringify({ page: { id: docSlug, name: doc }, boards }, null, 2))
  }

  // verify: page count, OOXML validation, one rendered page of each
  const pdfPages = +(execFileSync('pdfinfo', [pdf]).toString().match(/Pages:\s+(\d+)/) || [])[1]
  console.log(`sheets ${n} · pdf pages ${pdfPages}${pdfPages === n ? '' : '  ✗ MISMATCH'}`)
  console.log('validate: ' + validate(docxFile))
  execFileSync('pdftoppm', ['-png', '-r', '60', '-f', '1', '-l', '1', pdf, path.join(work, 'pdf-page')])
  console.log('pdf page 1: ' + fs.readdirSync(work).filter((f) => f.startsWith('pdf-page')).map((f) => path.join(work, f))[0])
  console.log('docx page 1: ' + previewDocx(docxFile))
  for (const e of ['pdf', 'docx', 'md']) console.log('wrote ' + path.join(OUT, `${name}.${e}`))
  if (opt['canvas-dir']) console.log('canvas: ' + path.resolve(home(opt['canvas-dir'])))
}

// the docx skill's validate.py, run in a cached venv that carries defusedxml + lxml
function validate(file) {
  let v
  try { v = execFileSync('find', ['-L', path.join(os.homedir(), '.claude', 'skills'), '-path', '*docx/scripts/office/validate.py']).toString().split('\n')[0] } catch {}
  if (!v) return 'skipped — the docx skill\'s validate.py is not installed'
  const venv = path.join(os.homedir(), '.cache', 'kol-print', 'venv'), py = path.join(venv, 'bin', 'python')
  if (!fs.existsSync(py)) {
    execFileSync('python3', ['-m', 'venv', venv])
    execFileSync(py, ['-m', 'pip', 'install', '-q', 'defusedxml', 'lxml'], { stdio: 'ignore' })
  }
  try { return execFileSync(py, [v, file], { cwd: path.dirname(v), stdio: ['ignore', 'pipe', 'pipe'] }).toString().trim().split('\n').pop() }
  catch (e) { return 'FAILED\n' + (e.stdout || '') + (e.stderr || '') }
}

// no Word, Pages or LibreOffice: render the .docx with docx-preview in headless Chrome and screenshot page 1
function previewDocx(file) {
  const nm = (p) => path.join(__dirname, 'node_modules', p)
  const b64 = fs.readFileSync(file).toString('base64')
  const html = path.join(work, 'docx-preview.html'), png = path.join(work, 'docx-page-1.png')
  fs.writeFileSync(html, `<!doctype html><meta charset=utf-8><style>body{background:#ccc;margin:0}</style><div id=c></div><script>${fs.readFileSync(nm('jszip/dist/jszip.min.js'), 'utf8')}</script><script>${fs.readFileSync(nm('docx-preview/dist/docx-preview.min.js'), 'utf8')}</script><script>
const bin=atob("${b64}");const u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
docx.renderAsync(u.buffer,document.getElementById('c'),null,{ignoreLastRenderedPageBreak:false,breakPages:true})</script>`)
  chrome(work, ['--hide-scrollbars', '--window-size=900,1200', '--virtual-time-budget=8000', `--screenshot=${png}`, 'file://' + html])
  return png
}

main().catch((e) => die(e.stack || String(e)))
