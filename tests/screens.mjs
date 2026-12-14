import { serve } from '../scripts/server.mjs'
import { writeFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
export async function screenshots(browser) {
  const server = await serve()
  const base = 'http://127.0.0.1:' + server.address().port
  const issues = [],
    checks = []
  try {
    for (const [width, height] of [
      [1440, 900],
      [390, 844],
      [768, 1024],
    ]) {
      const context = await browser.newContext({
        isMobile: width === 390,
        hasTouch: width === 390,
        viewport: { width, height },
        reducedMotion: 'no-preference',
        serviceWorkers: 'block',
        permissions: ['clipboard-read', 'clipboard-write'],
      })
      const page = await context.newPage()
      page.setDefaultTimeout(6000)
      page.on('pageerror', (e) => issues.push(e.message))
      page.on('console', (m) => {
        if (m.type() === 'error') issues.push(m.text())
      })
      page.on('response', (r) => {
        if (r.status() >= 400) issues.push(r.status() + ' ' + r.url())
      })
      let eager = false
      page.on('request', (r) => {
        if (r.url().endsWith('/showreel.mp4')) eager = true
      })
      await page.route('https://**/*', (r) => r.fulfill({ json: { status: 'ok', submissions: [] } }))
      const $ = (s) => page.locator(s)
      async function shot(name, selector, shift = 0) {
        if (selector)
          await $(selector)
            .first()
            .evaluate(
              (el, shift) =>
                window.scrollTo({
                  top: scrollY + el.getBoundingClientRect().top + shift,
                  behavior: 'instant',
                }),
              shift,
            )
        await page.waitForTimeout(380)
        // Capture settled layouts, including late IO reveals and the last staggered item.
        await page.waitForFunction(() =>
          document
            .getAnimations()
            .every((a) => a.playState !== 'running' || a.effect.getTiming().iterations === Infinity),
        )
        const result = await page.evaluate(() => {
          const main = document.querySelector('html')
          const cards = [
            ...document.querySelectorAll(
              '.lesson:not([hidden]) .cover, .caption > *, .work .media, .paper, .mask > span, .cta .button',
            ),
          ].filter((el) => el.getClientRects().length)
          return {
            checked: cards.length,
            unsettled: cards
              .filter((el) => {
                const style = getComputedStyle(el)
                return style.opacity !== '1' || style.clipPath !== 'none'
              })
              .map((el) => el.className || el.tagName),
            width: main.clientWidth,
            scroll: main.scrollWidth,
            active: document.querySelector('dialog[open]')?.scrollWidth,
            h1: document.querySelectorAll('h1').length,
            focus: document.activeElement.tagName,
            canvas: document.querySelector('canvas')?.closest('[data-scene]')?.dataset.scene,
            overflow: [...document.querySelectorAll('dialog[open],.paper,.segments,.lesson button,.deck')]
              .filter((el) => el.scrollWidth > el.clientWidth + 1)
              .map((el) => el.className),
          }
        })
        checks.push({ name, ...result })
        if (
          result.width < result.scroll ||
          result.h1 !== 1 ||
          result.overflow.length ||
          result.unsettled.length
        )
          issues.push([width, name, result])
        if (width !== 768 || ['hero', 'kumpul', 'galeri', 'katalog'].includes(name))
          await page.screenshot({ path: `.qa/${width}-${name}.png` })
      }
      await page.goto(base)
      await page.waitForTimeout(1350)
      await $('.live canvas').waitFor()
      await shot('hero')
      console.log(
        width,
        'hero',
        checks.at(-1),
        await page.evaluate(() => [
          navigator.deviceMemory,
          navigator.hardwareConcurrency,
          matchMedia('(prefers-reduced-motion: reduce)').matches,
        ]),
      )
      await $('#menuBtn').click()
      await shot('menu')
      await page.keyboard.press('Escape')
      await page.mouse.move(0, 0)
      await page.evaluate(() => document.activeElement.blur())
      await shot('showreel', '.reel', -82)
      await shot('manifesto', '.manifesto', width > 900 ? 42 : -12)
      await shot('s2', '#secCurriculum', -70)
      await $('[data-sem="1"]').click()
      await shot('s1', '#secCurriculum', -70)
      await $('[data-sem="2"]').click()
      await $('[data-meeting="s2-05"]').click()
      await $('.deck [data-next]').waitFor()
      await shot('detail')
      await $('.deck [data-zoom]').click()
      await shot('slides')
      await page.keyboard.press('Escape')
      await $('.quiz-trigger').click()
      await $('.bb-quiz-root').waitFor()
      await shot('quiz')
      await page.keyboard.press('Escape')
      await shot('studio', '.studio', 200)
      await shot('cta', '.cta')
      await shot('footer', '.footer', width > 900 ? 0 : -56)
      assert.equal(eager, false)
      await page.goto(base + '/kumpul-tugas')
      assert.equal(await $('#taskSelect').inputValue(), 's2-01')
      await shot('kumpul')
      await page.goto(base + '/kumpul-tugas?id=s2-05')
      assert.equal(await $('#taskSelect').inputValue(), 's2-05')
      await shot('deep')
      await shot('summary', '.receipt', -100)
      await page.goto(base + '/materi-siswa')
      await shot('katalog')
      await page.goto(base + '/database-tugas')
      await shot('pin')
      await page.evaluate(() => sessionStorage.setItem('DKV_DB_UNLOCKED', '1'))
      await page.reload()
      await $('#protectedDatabaseContent').waitFor()
      await $('[data-sem="2"]').click()
      await shot('galeri')
      if (width === 1440) {
        await page.goto(base + '/about/')
        await page.waitForTimeout(2400)
        await page.screenshot({ path: '.qa/about-local.png' })
      }
      await context.close()
    }
  } finally {
    console.log('Issues', JSON.stringify(issues).slice(0, 1500))
    await writeFile('.qa/layout.json', JSON.stringify({ issues, checks }, null, 2))
    server.close()
  }
  assert.deepEqual(issues, [])
}
