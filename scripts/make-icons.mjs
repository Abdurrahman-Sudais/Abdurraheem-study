// Renders the logo mark (same SVG as components/ui/Logo.tsx) to PWA icons with the pre-installed Chromium.
// Usage: npm run icons
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
// Uses the project's playwright if installed, else a global one.
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright')
import { mkdir } from 'node:fs/promises'

const MARK = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
<path d="M7 24c8-1.6 16-.6 23.6 3.2V54C23 50.6 15 49.8 7 51z" fill="#1E3A8A"/>
<path d="M57 24c-8-1.6-16-.6-23.6 3.2V54C41 50.6 49 49.8 57 51z" fill="#1E3A8A"/>
<path d="M32 4.5L34.53 11.02L41.51 11.41L36.09 15.83L37.88 22.59L32 18.8L26.12 22.59L27.91 15.83L22.49 11.41L29.47 11.02Z" fill="#E8971F"/></svg>`

const jobs = [
  ['icon-192.png', 192, 0.72, 40],
  ['icon-512.png', 512, 0.72, 108],
  ['maskable-512.png', 512, 0.56, 0], // full-bleed square; mark inside the maskable safe zone
  ['apple-touch-icon.png', 180, 0.72, 0],
  ['favicon-32.png', 32, 0.9, 6],
]
await mkdir('public/icons', { recursive: true })
const browser = await chromium.launch()
const page = await browser.newPage({ deviceScaleFactor: 1 })
for (const [file, size, markScale, radius] of jobs) {
  await page.setViewportSize({ width: size, height: size })
  await page.setContent(`<html><body style="margin:0;background:transparent">
    <div style="width:${size}px;height:${size}px;background:#E8EEFB;border-radius:${radius}px;display:grid;place-items:center">
      <div style="width:${size * markScale}px;height:${size * markScale}px">${MARK.replace('<svg ', '<svg width="100%" height="100%" ')}</div>
    </div></body></html>`)
  await page.screenshot({ path: `public/icons/${file}`, omitBackground: true })
}
await browser.close()
console.log('icons written to public/icons')
