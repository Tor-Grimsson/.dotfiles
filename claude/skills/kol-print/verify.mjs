#!/usr/bin/env node
// verify <out.pdf> <out.docx> — the checks @kolkrabbi/kol-print leaves to the caller, because both lean on local tools:
// the docx skill's validate.py, and page 1 of each file as a PNG (docx-preview in headless Chrome — no Word here).
// Carried from the retired dotfiles kol-print.js (2026-10-28). Zero deps: jszip + docx-preview load from jsdelivr.
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { execFileSync } from 'node:child_process'

const [pdf, docx] = process.argv.slice(2).map((p) => path.resolve(p))
if (!pdf || !docx) { console.error('usage: verify.mjs <out.pdf> <out.docx>'); process.exit(1) }
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'kol-print-verify-'))

const BIN = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const chrome = (args) => execFileSync(BIN, ['--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
  `--user-data-dir=${path.join(work, 'chrome-profile')}`, ...args], { timeout: 90000, stdio: ['ignore', 'pipe', 'ignore'] })

// the docx skill's validate.py, in a cached venv that carries defusedxml + lxml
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

function previewDocx(file) {
  const b64 = fs.readFileSync(file).toString('base64')
  const html = path.join(work, 'docx-preview.html'), png = path.join(work, 'docx-page-1.png')
  fs.writeFileSync(html, `<!doctype html><meta charset=utf-8><style>body{background:#ccc;margin:0}</style><div id=c></div>
<script src="https://cdn.jsdelivr.net/npm/jszip@3.10.2/dist/jszip.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/docx-preview@0.4.1/dist/docx-preview.min.js"></script><script>
const bin=atob("${b64}");const u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
docx.renderAsync(u.buffer,document.getElementById('c'),null,{ignoreLastRenderedPageBreak:false,breakPages:true})</script>`)
  chrome(['--hide-scrollbars', '--window-size=900,1200', '--virtual-time-budget=8000', `--screenshot=${png}`, 'file://' + html])
  return png
}

console.log('validate: ' + validate(docx))
execFileSync('pdftoppm', ['-png', '-r', '60', '-f', '1', '-l', '1', pdf, path.join(work, 'pdf-page')])
console.log('pdf page 1: ' + fs.readdirSync(work).filter((f) => f.startsWith('pdf-page')).map((f) => path.join(work, f))[0])
console.log('docx page 1: ' + previewDocx(docx))
