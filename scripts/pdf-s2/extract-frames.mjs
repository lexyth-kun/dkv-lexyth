// Extract the original Semester 1 halftone corner ornaments into reusable master frames.
//
//   node scripts/pdf-s2/extract-frames.mjs
//
// The ornaments are cropped pixel-for-pixel from the Canva exports in assets/slides/pr-0X.
// Everything outside the keep-regions is cleared to the canvas colour. Inside a region,
// every pixel is re-based from the original lilac paper (#F6F3F7) onto the S2 canvas
// (#F3F4F6) with an ink/paper alpha split: out = p + (1 - a) * (canvas - paper).
// Ink pixels (a = 1) stay byte-identical; only the paper around the dots changes tone,
// so the corners sit on the new canvas without a visible seam.
import { mkdir, writeFile } from 'node:fs/promises'
import { launch, dataUrl, ROOT, isMain } from './browser.mjs'

export const CANVAS = '#F3F4F6'
const INK = '#243DFF' // solid ornament blue sampled from the originals

// Coordinates are in the 1440 × 810 space of the original exports.
export const FRAMES = {
  // Master Frame A: concept / brief slides (pr-01/slide-02)
  'frame-a': {
    source: 'assets/slides/pr-01/slide-02.webp',
    keep: [
      [0, 0, 292, 136], // woven halftone "XXX" top-left
      [1188, 0, 252, 134], // thin halftone half circle top-right
      [0, 596, 236, 214], // sunburst wedges bottom-left
      [1226, 412, 214, 398], // heavy dot half circle bottom-right
    ],
    clear: [],
    paper: [300, 600, 800, 190], // empty strip under the bullets
  },
  // Master Frame B: practice / diagram slides (pr-02/slide-05)
  'frame-b': {
    source: 'assets/slides/pr-02/slide-05.webp',
    keep: [
      [0, 0, 250, 80], // pixel checker top-left (stops above the title swash)
      [0, 622, 96, 128], // small wedges bottom-left
      [1252, 596, 188, 214], // dot cluster bottom-right
    ],
    // The content box of every Frame B slide (cards sit on top of the dots), plus its anti-aliased edge.
    clear: [[75, 223, 1290, 473]],
    paper: [600, 10, 560, 70], // empty band between the checker and "PERTEMUAN"
  },
  // Master Frame C: cover & closing (pr-01/slide-13)
  'frame-c': {
    source: 'assets/slides/pr-01/slide-13.webp',
    keep: [
      [0, 0, 292, 124], // woven halftone top-left
      [512, 0, 256, 120], // halftone half circle top-centre
      [0, 124, 236, 336], // three sunburst wedges left
      [90, 528, 140, 138], // small halftone ball
      [1268, 428, 172, 382], // heavy dot half circle bottom-right
    ],
    clear: [],
    paper: [780, 130, 340, 60], // empty band right of "Plan it"
  },
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))

export async function extractFrames({ quiet = false } = {}) {
  const outDir = ROOT + 'assets/pdf-engine'
  await mkdir(outDir, { recursive: true })
  const browser = await launch()
  try {
    const page = await browser.newPage()
    for (const [name, spec] of Object.entries(FRAMES)) {
      const src = await dataUrl(ROOT + spec.source, 'image/webp')
      const b64 = await page.evaluate(
        async ({ src, spec, canvas, ink }) => {
          const img = new Image()
          img.src = src
          await img.decode()
          const W = img.naturalWidth,
            H = img.naturalHeight
          const c = new OffscreenCanvas(W, H)
          const g = c.getContext('2d', { willReadFrequently: true })
          g.drawImage(img, 0, 0)
          const data = g.getImageData(0, 0, W, H)
          const px = data.data
          // Paper colour: median of an empty area of the original slide.
          const samples = [[], [], []]
          const [sx, sy, sw, sh] = spec.paper
          for (let y = sy; y < sy + sh; y += 2)
            for (let x = sx; x < sx + sw; x += 2) {
              const i = (y * W + x) * 4
              for (let k = 0; k < 3; k++) samples[k].push(px[i + k])
            }
          const paper = samples.map((s) => s.sort((a, b) => a - b)[s.length >> 1])
          const d = paper.map((p, k) => p - ink[k])
          const dd = d.reduce((s, v) => s + v * v, 0)
          const inside = (x, y, rects) => rects.some(([x0, y0, w, h]) => x >= x0 && x < x0 + w && y >= y0 && y < y0 + h)
          for (let y = 0; y < H; y++)
            for (let x = 0; x < W; x++) {
              const i = (y * W + x) * 4
              if (!inside(x, y, spec.keep) || inside(x, y, spec.clear)) {
                px[i] = canvas[0]
                px[i + 1] = canvas[1]
                px[i + 2] = canvas[2]
              } else {
                let a = 0
                for (let k = 0; k < 3; k++) a += (paper[k] - px[i + k]) * d[k]
                a = Math.min(1, Math.max(0, a / dd))
                if (a < 0.035) a = 0 // compression noise on the paper
                for (let k = 0; k < 3; k++)
                  px[i + k] = Math.round(Math.min(255, Math.max(0, px[i + k] + (1 - a) * (canvas[k] - paper[k]))))
              }
              px[i + 3] = 255
            }
          g.putImageData(data, 0, 0)
          const blob = await c.convertToBlob({ type: 'image/png' })
          const bytes = new Uint8Array(await blob.arrayBuffer())
          let s = ''
          for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
          return btoa(s) + '|' + paper.join(',')
        },
        { src, spec, canvas: hex(CANVAS), ink: hex(INK) },
      )
      const [png, paper] = b64.split('|')
      await writeFile(`${outDir}/${name}.png`, Buffer.from(png, 'base64'))
      if (!quiet) console.log(`✓ ${name}.png  (sumber ${spec.source}, kertas asli rgb(${paper}))`)
    }
  } finally {
    await browser.close()
  }
}

if (isMain(import.meta.url)) await extractFrames()
