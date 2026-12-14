import { serve } from '../scripts/server.mjs'
import assert from 'node:assert/strict'
import { writeFile } from 'node:fs/promises'
export async function offline(browser) {
  const server = await serve()
  const base = 'http://127.0.0.1:' + server.address().port
  const errors = [],
    requests = []
  const ctx = await browser.newContext({ reducedMotion: 'reduce' })
  try {
    const page = await ctx.newPage()
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text() + ' ' + m.location().url)
    })
    ctx.on('request', (req) => requests.push(req.url()))
    await ctx.addCookies([{ name: 'session-check', value: 'retained', url: base }])
    await page.goto(base)
    await page.evaluate(async () => {
      await navigator.serviceWorker.ready
      await caches.open('other-application')
      await caches.open('bb-static-bb-nexus-pwa-v46')
      await Promise.all((await navigator.serviceWorker.getRegistrations()).map((r) => r.unregister()))
    })
    await page.reload()
    await page.evaluate(async () => {
      await navigator.serviceWorker.ready
    })
    await page.waitForFunction(() => !!navigator.serviceWorker.controller)
    const keys = await page.evaluate(() => caches.keys())
    console.log('Cache', keys)
    assert.ok(keys.includes('other-application'))
    assert.ok(!keys.includes('bb-static-bb-nexus-pwa-v46'))
    assert.ok(keys.includes('bb-static-bb-nexus-pwa-v48'))
    assert.ok((await ctx.cookies()).some((c) => c.name === 'session-check' && c.value === 'retained'))
    assert.ok(!requests.some((url) => url.endsWith('showreel.mp4')))
    const cacheTest = await page.evaluate(async () => {
      const js = document.querySelector('script[type=module]').src
      const expected = await caches.match(js)
      const text = await (await fetch(js)).text()
      const fromCache = performance.getEntriesByName(js).at(-1).transferSize === 0
      return [text === (await expected.text()), fromCache]
    })
    assert.ok(cacheTest[0])
    await page.goto(base + '/kumpul-tugas?id=s2-05')
    await page.waitForFunction(() => document.querySelector('#taskSelect')?.value === 's2-05')
    await ctx.setOffline(true)
    for (const [path, title] of [
      ['/kumpul-tugas?id=s2-08', 'Kumpul Tugas'],
      ['/database-tugas', 'Galeri Karya'],
      ['/materi-siswa/', 'Katalog Materi'],
      ['/', 'Editing Audio'],
    ]) {
      await page.goto(base + path)
      assert.match(await page.locator('h1').textContent(), new RegExp(title))
      if (path.startsWith('/kumpul')) assert.equal(await page.locator('#taskSelect').inputValue(), 's2-08')
    }
    console.log(
      'Offline navigations 4, cookies intact, no video fetch, cached JS',
      cacheTest,
      'errors',
      errors,
    )
    await writeFile('.qa/offline.json', JSON.stringify({ keys, cacheTest, errors, navigations: 4 }, null, 2))
    assert.deepEqual(errors, [])
  } finally {
    await ctx.close()
    server.close()
  }
}
