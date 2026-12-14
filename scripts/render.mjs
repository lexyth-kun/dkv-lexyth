import { build } from 'esbuild'
import { mkdir, writeFile } from 'node:fs/promises'
import lessons from '../src/data/syllabus.json' with { type: 'json' }
export async function render(browser) {
  const page = await browser.newPage()
  page.on('console', (msg) => {
    if (msg.type() === 'error') console.error(msg.text())
  })
  const result = await build({ entryPoints: ['scripts/stills.js'], bundle: true, write: false })
  await page.addScriptTag({ content: result.outputFiles[0].text })
  const files = ['lens', 'film', 'studio', ...lessons.slice(4).map((m) => m.id)]
  await mkdir('thumbnails/studio', { recursive: true })
  for (const [i, name] of files.entries()) {
    const b64 = await page.evaluate(([name, i]) => window.renderStill(name, i), [name, i])
    await writeFile('thumbnails/studio/' + name + '.webp', Buffer.from(b64, 'base64'))
  }
  await page.close()
}
