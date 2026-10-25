// Headless Chrome from the CLI. The Playwright MCP blocks file:// and a hung page there is unkillable;
// execFileSync's own timeout replaces the `timeout` macOS doesn't have.
const { execFileSync } = require('child_process')
const path = require('path')
const BIN = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
function chrome(work, args, ms = 90000) {
  return execFileSync(BIN, ['--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
    `--user-data-dir=${path.join(work, 'chrome-profile')}`, ...args], { timeout: ms, maxBuffer: 256 << 20, stdio: ['ignore', 'pipe', 'ignore'] }).toString()
}
module.exports = { chrome }
