// Renders the app icons (home screen, browser tab, Apple touch icon) with Chrome, no extra packages.
// A deep gradient tile with a soft highlight, and the logo in white with its accent colour.
// Usage: node scripts/render-icons.mjs   (Chrome must be installed; set CHROME=path if it isn't found)
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, writeFileSync, copyFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

// This app's colours and accent. The book is shared by both apps; the accent (rose bloom or star) is each one's own.
const BRAND = {
  from: '#3B63D6',
  to: '#132A6B',
  accent: '#F6B23C',
  accentPath: 'M32 4.5L34.53 11.02L41.51 11.41L36.09 15.83L37.88 22.59L32 18.8L26.12 22.59L27.91 15.83L22.49 11.41L29.47 11.02Z',
}

const mark = (accentInk) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="100%" height="100%">
  <defs><linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#E9F0EC"/></linearGradient></defs>
  <path d="M7 24c8-1.6 16-.6 23.6 3.2V54C23 50.6 15 49.8 7 51z" fill="url(#pg)"/>
  <path d="M57 24c-8-1.6-16-.6-23.6 3.2V54C41 50.6 49 49.8 57 51z" fill="url(#pg)"/>
  <path d="${BRAND.accentPath}" fill="${accentInk}"/>
</svg>`

const tile = (size, { radius, markScale, bleed }) => `<!doctype html><html><body style="margin:0;background:transparent">
<div style="width:${size}px;height:${size}px;border-radius:${bleed ? 0 : radius}px;overflow:hidden;position:relative;
  background:radial-gradient(120% 120% at 20% 10%, ${BRAND.from} 0%, ${BRAND.to} 70%)">
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(255,255,255,.22),rgba(255,255,255,0) 45%)"></div>
  <div style="position:absolute;inset:0;box-shadow:inset 0 0 0 ${Math.max(1, size / 96)}px rgba(255,255,255,.12);border-radius:inherit"></div>
  <div style="position:absolute;left:50%;top:52%;width:${size * markScale}px;height:${size * markScale}px;transform:translate(-50%,-50%);
    filter:drop-shadow(0 ${size / 64}px ${size / 40}px rgba(0,0,0,.28))">${mark(BRAND.accent)}</div>
</div></body></html>`

const JOBS = [
  ['icon-192.png', 192, { radius: 42, markScale: 0.66 }],
  ['icon-512.png', 512, { radius: 112, markScale: 0.66 }],
  ['maskable-512.png', 512, { bleed: true, markScale: 0.5 }], // Android crops it to a circle or squircle: keep the mark central
  ['apple-touch-icon.png', 180, { bleed: true, markScale: 0.62 }], // iOS rounds the corners itself
  ['favicon-32.png', 32, { radius: 7, markScale: 0.8 }],
]

const CHROME =
  process.env.CHROME ||
  ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(existsSync)
if (!CHROME) throw new Error('Chrome not found: set CHROME=path/to/chrome')
const port = 9600 + Math.floor(Math.random() * 300)
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${join(tmpdir(), 'icons' + port)}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
let list
for (let i = 0; i < 50 && !list?.length; i++) { try { list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json() } catch {} await sleep(200) }
const ws = new WebSocket(list.find((t) => t.type === 'page').webSocketDebuggerUrl)
await new Promise((r) => (ws.onopen = r))
let id = 0
const pending = new Map()
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id) { pending.get(d.id)?.(d.result); pending.delete(d.id) } }
const cdp = (method, params = {}) => new Promise((r) => { pending.set(++id, r); ws.send(JSON.stringify({ id, method, params })) })

mkdirSync('public/icons', { recursive: true })
await cdp('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } })
for (const [file, size, opts] of JOBS) {
  await cdp('Emulation.setDeviceMetricsOverride', { width: size, height: size, deviceScaleFactor: 1, mobile: false })
  await cdp('Page.navigate', { url: 'data:text/html;base64,' + Buffer.from(tile(size, opts)).toString('base64') })
  await sleep(300)
  const shot = await cdp('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: size, height: size, scale: 1 } })
  writeFileSync(`public/icons/${file}`, Buffer.from(shot.data, 'base64'))
}
copyFileSync('public/icons/favicon-32.png', 'app/icon.png')
ws.close()
chrome.kill()
console.log('icons written to public/icons and app/icon.png')
process.exit(0)
