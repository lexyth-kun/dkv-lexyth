import { chromium } from 'playwright-core'
import { mkdir } from 'node:fs/promises'
const browser = await chromium.launch(
  process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH }
    : { channel: process.env.CHROME_CHANNEL || 'chrome' },
)
console.log(browser.version())
try {
  await mkdir('.qa', { recursive: true })
  if (process.argv.includes('--stills')) await (await import('../scripts/render.mjs')).render(browser)
  if (!process.argv[2] || process.argv[2] === '--flows')
    await (await import('./flows.mjs')).flows(browser, process.argv[3])
  if (process.argv.includes('--offline')) await (await import('./offline.mjs')).offline(browser)
  if (process.argv.includes('--measure')) await (await import('./performance.mjs')).measure(browser)
  if (process.argv.includes('--screens')) await (await import('./screens.mjs')).screenshots(browser)
  if (process.argv.includes('--reference')) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
    await page.goto('https://lusion.co/', { waitUntil: 'domcontentloaded', timeout: 40000 })
    await page.waitForTimeout(31000)
    await page.screenshot({ path: '.qa/lusion.png' })
    console.log((await page.locator('body').innerText()).slice(0, 300))
    await page.mouse.wheel(0, 2100)
    await page.waitForTimeout(2500)
    await page.screenshot({ path: '.qa/lusion-work.png' })
  }
} finally {
  await browser.close()
}
