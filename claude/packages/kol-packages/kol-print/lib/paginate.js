// Pours the flow into 1318px pages in a real browser. Headings never end a page, a table splits only when
// both halves keep ≥2 rows (the header repeats), and a block taller than a page is left whole, never looped on.
const fs = require('fs'), path = require('path')
const { chrome } = require('./chrome')

const SCRIPT = `
const LIMIT = 1318, src = document.getElementById('src'), out = document.getElementById('out'), pages = []
let page
const newPage = () => { page = document.createElement('div'); page.className = 'c page'; out.appendChild(page); pages.push(page) }
const over = () => page.scrollHeight > LIMIT + 1
const isHead = (el) => /^H[1-4]$/.test(el.tagName) || el.classList.contains('eyebrow') || el.classList.contains('kn')
const rows = (t) => t.tBodies[0] ? t.tBodies[0].rows : []
function place(el, fresh) {
  page.appendChild(el)
  if (!over()) return
  if (el.tagName === 'TABLE' && rows(el).length > 1) {
    const rest = el.cloneNode(true); rest.classList.add('cont'); rest.tBodies[0].innerHTML = ''
    while (over() && rows(el).length > 1) rest.tBodies[0].prepend(rows(el)[rows(el).length - 1])
    if (!over() && rows(el).length >= 2 && rows(rest).length >= 2) { newPage(); place(rest, true); return }
    while (rows(rest).length) el.tBodies[0].appendChild(rows(rest)[0])
  }
  if (fresh) return // already at the top of a page: taller than a page, leave it whole
  el.remove()
  const carry = []
  while (page.lastElementChild && isHead(page.lastElementChild)) carry.unshift(page.removeChild(page.lastElementChild))
  if (!page.children.length) { carry.forEach((c) => page.appendChild(c)); page.appendChild(el); return }
  newPage(); carry.forEach((c) => page.appendChild(c)); place(el, true)
}
newPage()
for (const el of [...src.children]) place(el, false)
const json = JSON.stringify(pages.map((p) => p.innerHTML))
document.body.setAttribute('data-pages', btoa(unescape(encodeURIComponent(json))))
`

function paginate(html, css, work) {
  const file = path.join(work, 'paginate.html')
  fs.writeFileSync(file, `<!doctype html><meta charset="utf-8"><style>body{margin:0}${css}
.page{width:1062px;height:1318px;overflow:hidden;position:relative}</style>
<body><div id="src" class="c" style="width:1062px">${html}</div><div id="out"></div><script>${SCRIPT}</script></body>`)
  const dom = chrome(work, ['--dump-dom', 'file://' + file])
  const m = dom.match(/data-pages="([^"]+)"/)
  if (!m) throw new Error('pagination produced no pages — open ' + file + ' in a browser to see why')
  return JSON.parse(Buffer.from(m[1], 'base64').toString('utf8'))
}

module.exports = { paginate }
