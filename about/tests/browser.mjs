// Cek di browser sungguhan: node about/tests/browser.mjs [tenang|gerak|semua] [folder gambar]
// CHROME_PATH menunjuk ke Chrome khusus tes.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { chromium } from 'playwright-core'

const part = process.argv[2] || 'semua'
const out = process.argv[3] && path.resolve(process.argv[3])
if (out) fs.mkdirSync(out, { recursive: true })
const axe = createRequire(import.meta.url).resolve('axe-core')
process.chdir(new URL('../..', import.meta.url).pathname)
const { serve } = await import('../../scripts/server.mjs')
const site = await serve()
const base = `http://127.0.0.1:${site.address().port}`
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] })
const ok = (m) => console.log('ok', m)
const problems = []

async function open(w, h, extra = {}) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block', ...extra })
  const page = await ctx.newPage()
  page.on('console', (m) => m.type() === 'error' && problems.push(`${w} ${m.text()}`))
  page.on('pageerror', (e) => problems.push(`${w} ${e.message}`))
  page.on('response', (r) => r.status() >= 400 && problems.push(`${w} ${r.status()} ${r.url()}`))
  await page.goto(base + '/about/')
  await page.waitForSelector('html.ready', { timeout: 45000 })
  return { ctx, page }
}
const wide = (page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)

try {
  if (part !== 'gerak') for (const [w, h] of [[1440, 900], [390, 844], [360, 740]]) {
    const { ctx, page } = await open(w, h, { reducedMotion: 'reduce' })
    assert.equal(await wide(page), 0, `geser samping ${w}`)
    await page.addScriptTag({ path: axe })
    const bad = await page.evaluate(async () => (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa'] })).violations.map((v) => v.id + ': ' + v.nodes.slice(0, 3).map((n) => n.target).join(' | ')))
    assert.deepEqual(bad, [], `axe ${w}`)
    for (const t of ['Guru DKV', 'Perancang web', 'KARYA KLIEN', 'Mau kumpulkan']) assert.ok(await page.getByText(t, { exact: false }).first().isVisible(), t)
    if (out && w !== 360) {
      // Kanvas disembunyikan setelah layar pertama supaya gambar layar penuh ringan
      await page.screenshot({ path: `${out}/tenang-${w}-a.jpg`, type: 'jpeg', quality: 70 })
      await page.addStyleTag({ content: '.stage{display:none}' })
      await page.screenshot({ path: `${out}/tenang-${w}.jpg`, fullPage: true, type: 'jpeg', quality: 60 })
    }
    await ctx.close()
    ok(`${w}: versi tanpa gerak, isi lengkap, aksesibilitas`)
  }

  if (part !== 'tenang') await gerak()
  assert.deepEqual(problems, [])
  ok('Tidak ada galat konsol atau berkas hilang')
} finally {
  await browser.close()
  site.closeAllConnections?.()
  site.close()
}

async function gerak() {
  const { ctx, page } = await open(1000, 640)
  assert.equal(await wide(page), 0)
  await page.click('#menuBtn')
  assert.ok(await page.isVisible('#menu'))
  await page.click('#motion')
  assert.equal(await page.getAttribute('#motion', 'aria-pressed'), 'true')
  await page.keyboard.press('Escape')
  assert.ok(!(await page.isVisible('#menu')))
  assert.equal(await page.evaluate(() => document.activeElement.id), 'menuBtn')
  await page.click('#sound')
  assert.equal(await page.getAttribute('#sound', 'aria-pressed'), 'true')
  await page.click('#sound')
  ok('Menu, Escape, jeda gerak, dan suara')

  await page.evaluate(() => scrollTo(0, innerHeight * 10.4))
  await page.waitForFunction(() => document.querySelector('#roleNo').textContent === '001' && document.querySelector('.team.on'), null, { timeout: 20000 })
  await page.evaluate(() => document.querySelector('#nextRole').click())
  await page.waitForFunction(() => document.querySelector('#roleNo').textContent === '002', null, { timeout: 30000 })
  ok('Tombol panah pindah ke peran berikutnya')
  await page.waitForTimeout(3000)

  await page.evaluate(() => scrollTo(0, 1e6))
  await page.waitForFunction(() => document.querySelector('#top').dataset.t === 'light', null, { timeout: 20000 })
  await page.selectOption('#kelas', 'XI DKV 2')
  await page.click('.fld button')
  await page.waitForURL('**/kumpul-tugas?kelas=XI+DKV+2')
  ok('Kelas terkirim ke halaman kumpul tugas')
  await page.goto(base + '/about/')
  await page.waitForSelector('html.ready', { timeout: 45000 })
  await page.evaluate(() => scrollTo(0, 1e6))
  await page.waitForTimeout(1500)
  for (let i = 0; i < 12 && page.url().includes('/about'); i++) await page.mouse.wheel(0, 140).catch(() => {})
  await page.waitForURL(base + '/#silabus', { timeout: 20000 })
  ok('Terus menggulir di dasar halaman membuka silabus')
  await ctx.close()
}
