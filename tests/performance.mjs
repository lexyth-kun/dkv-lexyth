import { serve } from '../scripts/server.mjs'
import { writeFile } from 'node:fs/promises'
export async function measure(browser) {
  const server = await serve()
  const url = 'http://127.0.0.1:' + server.address().port
  try {
    const records = []
    for (const [width, mode] of [
      [1440, 'no-preference'],
      [390, 'no-preference'],
      [1440, 'reduce'],
    ]) {
      const page = await browser.newPage({
        serviceWorkers: 'block',
        viewport: { width, height: width > 500 ? 900 : 844 },
        reducedMotion: mode,
      })
      await page.addInitScript(() => {
        window.probe = []
        for (const type of ['longtask', 'long-animation-frame', 'largest-contentful-paint'])
          new PerformanceObserver((entries) =>
            entries.getEntries().forEach((entry) => window.probe.push(entry.toJSON())),
          ).observe({ type })
      })
      page.on('console', (m) => {
        if (m.type() === 'error') console.log(m.text().slice(0, 160))
      })
      await page.goto(url)
      await page.waitForTimeout(3200)
      const data = await page.evaluate(() => ({
        logs: window.probe,
        html: performance.getEntriesByType('navigation')[0].toJSON(),
        res: performance
          .getEntriesByType('resource')
          .map((r) => [r.name.split('/').pop(), r.startTime, r.responseEnd]),
        marks: performance.getEntriesByType('mark').map((e) => [e.name, e.startTime]),
        images: [...document.images].filter((i) => i.complete).length,
        gpu: document.querySelector('[data-scene].live')?.dataset.scene,
      }))
      records.push({ width, mode, ...data })
      const detail = data.logs
        .filter((x) => x.entryType === 'long-animation-frame')
        .map((x) => [
          Math.round(x.startTime),
          Math.round(x.duration),
          Math.round(x.styleAndLayoutStart - x.renderStart),
          x.scripts.map((s) => [
            s.sourceURL.split('/').pop(),
            s.invoker,
            s.sourceCharPosition,
            Math.round(s.duration),
          ]),
        ])
      console.log(
        width,
        mode,
        data.gpu,
        JSON.stringify(data.marks).slice(0, 240),
        data.images,
        JSON.stringify(
          data.logs
            .filter((x) => x.entryType === 'longtask')
            .map((x) => [Math.round(x.startTime), x.duration]),
        ),
        JSON.stringify(detail.slice(0, 7)).slice(0, 1250),
      )
      await page.close()
    }
    await writeFile('.qa/performance.json', JSON.stringify(records, null, 2))
  } finally {
    server.close()
  }
}
