// Shared Playwright launcher for the Semester 2 PDF engine.
// Prefers the installed Google Chrome (same as `npm run qa`), then falls back to
// the bundled Playwright Chromium so the build also works on machines without Chrome.
import { chromium } from 'playwright-core'
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'

export const ROOT = fileURLToPath(new URL('../../', import.meta.url))
export const isMain = (url) => process.argv[1] && url === pathToFileURL(process.argv[1]).href

export async function launch() {
  const channel = process.env.CHROME_CHANNEL || 'chrome'
  try {
    return await chromium.launch({ channel })
  } catch (error) {
    console.warn(`Chrome channel "${channel}" tidak tersedia, mencoba Chromium bawaan Playwright…`)
    return chromium.launch()
  }
}

export async function dataUrl(path, mime) {
  return `data:${mime};base64,${(await readFile(path)).toString('base64')}`
}

// Encode a PNG buffer to WebP (or PNG) inside Chrome: no native image tooling needed.
export async function encodeImage(page, pngBuffer, type = 'image/webp', quality = 0.9) {
  const b64 = await page.evaluate(
    async ({ src, type, quality }) => {
      const img = new Image()
      img.src = src
      await img.decode()
      const canvas = new OffscreenCanvas(img.naturalWidth, img.naturalHeight)
      canvas.getContext('2d').drawImage(img, 0, 0)
      const blob = await canvas.convertToBlob({ type, quality })
      const bytes = new Uint8Array(await blob.arrayBuffer())
      let s = ''
      for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
      return btoa(s)
    },
    { src: 'data:image/png;base64,' + pngBuffer.toString('base64'), type, quality },
  )
  return Buffer.from(b64, 'base64')
}

export async function writeBase64(path, b64) {
  await writeFile(path, Buffer.from(b64, 'base64'))
}
