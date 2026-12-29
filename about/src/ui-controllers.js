// Fungsi murni untuk gerak dan tampilan. Semuanya diuji di tests/about.test.mjs.
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x))
export const mix = (a, b, t) => a + (b - a) * t
export const ease = (t) => t * t * (3 - 2 * t)
export const outExpo = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t))

/** Kemajuan halus 0..1 saat x bergerak dari a ke b. */
export const seg = (x, a, b) => ease(clamp((x - a) / (b - a)))

/** Baca nilai di antara titik kunci [[posisi, ...nilai], ...]. */
export function track(keys, x) {
  if (x <= keys[0][0]) return keys[0].slice(1)
  const last = keys[keys.length - 1]
  if (x >= last[0]) return last.slice(1)
  let i = 1
  while (keys[i][0] < x) i++
  const a = keys[i - 1]
  const b = keys[i]
  const t = ease((x - a[0]) / (b[0] - a[0]))
  return a.slice(1).map((v, k) => mix(v, b[k + 1], t))
}

export const ROLE_START = 10
export const ROLE_LEN = 1.25
export const WHO_LEN = 15.6

/** Posisi peran 0..4 (bagian pecahan dipakai untuk peralihan). */
export const rolePos = (v, total = 4) => clamp((v - ROLE_START) / ROLE_LEN, 0, total - 0.001)

export function headerTheme(footTop, nextTop, line = 60) {
  return footTop <= line && nextTop > line ? 'light' : 'dark'
}

export function computeNextPageCharge(current, deltaY, atBottom, threshold = 700) {
  if (!atBottom) return 0
  return clamp(+(clamp(Number(current) || 0) + deltaY / threshold).toFixed(4))
}

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
export const BLUE = '#162cff'
export const blendBg = (t) => rgb(BLUE).map((c) => Math.round(c * clamp(t)))

export function contrast(a, b) {
  const lum = (hex) => {
    const [r, g, bl] = rgb(hex).map((v) => {
      const c = v / 255
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
    })
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl
  }
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p)
  return (x + 0.05) / (y + 0.05)
}

// Huruf balok 5 x 6 untuk peran dan kartu
export const GLYPHS = {
  G: ['11111', '11111', '11000', '11011', '11011', '11111'],
  D: ['11110', '11111', '11011', '11011', '11111', '11110'],
  V: ['11011', '11011', '11011', '11011', '11111', '01110'],
  W: ['11011', '11011', '10101', '10101', '11111', '11011'],
  K: ['11011', '11011', '11110', '11110', '11011', '11011']
}

export function glyphSvg(k) {
  const d = GLYPHS[k].map((row, y) => [...row].map((c, x) => (c === '1' ? `M${x} ${y}h1v1h-1z` : '')).join('')).join('')
  return `<svg viewBox="0 0 5 6" aria-hidden="true" shape-rendering="crispEdges"><path d="${d}"/></svg>`
}
