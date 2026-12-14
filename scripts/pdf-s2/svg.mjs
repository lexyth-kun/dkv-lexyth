// Tiny SVG toolkit for the technical diagrams and cover illustrations.
export const B = '#173BF0' // Electric Royal Blue
export const R = '#E53935' // Crimson Red
export const W = '#FFFFFF'
export const LB = '#E9EDFE' // light blue tint used inside diagram panels
export const LB2 = '#C9D3FD'
export const INK = '#0F172A'
export const MUTE = '#5B6BB5'

export const esc = (s) =>
  String(s ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

const attrs = (o) =>
  Object.entries(o)
    .filter(([, v]) => v !== undefined && v !== null && v !== false)
    .map(([k, v]) => `${k}="${esc(v)}"`)
    .join(' ')

export function svg(w, h, body, extra = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="100%" height="100%" ${extra}>${defs()}${body}</svg>`
}

let uid = 0
export const id = (p = 'g') => `${p}${++uid}`

export function defs() {
  return `<defs>
<marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${B}"/></marker>
<marker id="ahr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${R}"/></marker>
<marker id="ahw" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${W}"/></marker>
<pattern id="ht" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="2.1" fill="${B}"/></pattern>
<pattern id="htf" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="1.25" fill="${B}"/></pattern>
<pattern id="htw" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="2" fill="${W}"/></pattern>
<pattern id="hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="${B}" stroke-width="3"/></pattern>
<pattern id="hatchr" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="${R}" stroke-width="2.5"/></pattern>
</defs>`
}

export function T(x, y, text, o = {}) {
  const {
    size = 22,
    weight = 600,
    fill = B,
    anchor = 'start',
    family = 'Inter',
    ls,
    italic,
    baseline,
    opacity,
  } = o
  const lines = String(text).split('\n')
  const lh = o.lh ?? size * 1.22
  const dy0 = baseline === 'middle' ? -((lines.length - 1) * lh) / 2 : 0
  return `<text ${attrs({
    x,
    y: y + dy0,
    'font-size': size,
    'font-weight': weight,
    'font-family': family === 'Inter' ? 'Inter, sans-serif' : family,
    fill,
    'text-anchor': anchor,
    'letter-spacing': ls,
    'font-style': italic ? 'italic' : undefined,
    'dominant-baseline': baseline === 'middle' ? 'central' : undefined,
    opacity,
  })}>${lines.map((l, i) => `<tspan x="${x}" dy="${i ? lh : 0}">${esc(l)}</tspan>`).join('')}</text>`
}

export function Rc(x, y, w, h, o = {}) {
  const { r = 0, fill = 'none', stroke, sw = 3, dash, opacity } = o
  return `<rect ${attrs({ x, y, width: w, height: h, rx: r, fill, stroke, 'stroke-width': stroke ? sw : undefined, 'stroke-dasharray': dash, opacity })}/>`
}

export function L(x1, y1, x2, y2, o = {}) {
  const { stroke = B, sw = 3, dash, arrow, start, cap = 'round', opacity } = o
  const m = arrow === 'red' ? 'url(#ahr)' : arrow === 'white' ? 'url(#ahw)' : arrow ? 'url(#ah)' : undefined
  return `<line ${attrs({ x1, y1, x2, y2, stroke, 'stroke-width': sw, 'stroke-dasharray': dash, 'stroke-linecap': cap, 'marker-end': m, 'marker-start': start ? m : undefined, opacity })}/>`
}

export function C(cx, cy, r, o = {}) {
  const { fill = 'none', stroke, sw = 3, dash, opacity } = o
  return `<circle ${attrs({ cx, cy, r, fill, stroke, 'stroke-width': stroke ? sw : undefined, 'stroke-dasharray': dash, opacity })}/>`
}

export function P(d, o = {}) {
  const { fill = 'none', stroke, sw = 3, dash, arrow, join = 'round', cap = 'round', opacity, transform } = o
  const m = arrow === 'red' ? 'url(#ahr)' : arrow === 'white' ? 'url(#ahw)' : arrow ? 'url(#ah)' : undefined
  return `<path ${attrs({ d, fill, stroke, 'stroke-width': stroke ? sw : undefined, 'stroke-dasharray': dash, 'stroke-linejoin': join, 'stroke-linecap': cap, 'marker-end': m, opacity, transform })}/>`
}

export const G = (body, transform = '', o = {}) => `<g ${attrs({ transform, opacity: o.opacity })}>${body}</g>`

// Deterministic pseudo-random for waveforms.
export function rng(seed = 1) {
  let s = seed >>> 0 || 1
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296)
}

// Vertical-bar audio waveform centred on y.
export function wave(x, y, w, h, o = {}) {
  const { seed = 3, step = 7, fill = B, env = () => 1, bar = 3.2, spikes = [] } = o
  const r = rng(seed)
  let out = ''
  for (let px = 0; px <= w; px += step) {
    const t = px / w
    let a = (0.25 + 0.75 * r()) * env(t)
    for (const s of spikes) if (Math.abs(t - s) < 0.012) a = 1
    const hh = Math.max(2, a * h)
    out += `<rect x="${(x + px).toFixed(1)}" y="${(y - hh / 2).toFixed(1)}" width="${bar}" height="${hh.toFixed(1)}" rx="${bar / 2}" fill="${fill}"/>`
  }
  return out
}

// Top-down camera glyph pointing along `rot` degrees (0 = right).
export function camTop(x, y, rot = 0, o = {}) {
  const { fill = B, label, lc = B, ls = 18, lx = 0, ly = 52, scale = 1 } = o
  return `${G(
    `${Rc(-26, -18, 40, 36, { r: 6, fill })}<path d="M14 -11 L34 -22 L34 22 L14 11 Z" fill="${fill}"/>`,
    `translate(${x} ${y}) rotate(${rot}) scale(${scale})`,
  )}${label ? T(x + lx, y + ly, label, { size: ls, anchor: 'middle', fill: lc, weight: 700 }) : ''}`
}

// Top-down person glyph facing `rot` degrees (0 = right): shoulders capsule + head + nose.
export function personTop(x, y, rot = 0, o = {}) {
  const { fill = W, stroke = B, label, lc = B, ls = 18, ly = 58, lx = 0, scale = 1, head = B } = o
  return `${G(
    `<rect x="-15" y="-36" width="30" height="72" rx="15" fill="${fill}" stroke="${stroke}" stroke-width="3.5"/><circle cx="3" cy="0" r="17" fill="${head}" stroke="${stroke}" stroke-width="3"/><path d="M19 -7 L31 0 L19 7 Z" fill="${stroke}"/>`,
    `translate(${x} ${y}) rotate(${rot}) scale(${scale})`,
  )}${label ? T(x + lx, y + ly, label, { size: ls, anchor: 'middle', fill: lc, weight: 700 }) : ''}`
}

// Rounded "pill" label.
export function pill(x, y, text, o = {}) {
  const { size = 18, fill = B, color = W, padX = 14, h = size * 1.75, anchor = 'start', stroke, weight = 700 } = o
  const w = o.w ?? text.length * size * 0.58 + padX * 2
  const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x
  return `${Rc(x0, y - h / 2, w, h, { r: h / 2, fill, stroke, sw: 2.5 })}${T(x0 + w / 2, y, text, { size, fill: color, anchor: 'middle', baseline: 'middle', weight })}`
}

// Numbered diamond keyframe (as in the S1 ducking slide).
export function key(x, y, n, o = {}) {
  const { fill = B, s = 13 } = o
  return `<path d="M${x} ${y - s} L${x + s} ${y} L${x} ${y + s} L${x - s} ${y} Z" fill="${fill}" stroke="${W}" stroke-width="2"/>${n !== undefined ? T(x, y + 1, String(n), { size: s * 0.95, fill: W, anchor: 'middle', baseline: 'middle', weight: 800 }) : ''}`
}

// 4-point sparkle.
export function sparkle(x, y, s = 20, fill = B) {
  return `<path d="M${x} ${y - s} C${x + s * 0.12} ${y - s * 0.12} ${x + s * 0.12} ${y - s * 0.12} ${x + s} ${y} C${x + s * 0.12} ${y + s * 0.12} ${x + s * 0.12} ${y + s * 0.12} ${x} ${y + s} C${x - s * 0.12} ${y + s * 0.12} ${x - s * 0.12} ${y + s * 0.12} ${x - s} ${y} C${x - s * 0.12} ${y - s * 0.12} ${x - s * 0.12} ${y - s * 0.12} ${x} ${y - s} Z" fill="${fill}"/>`
}

// Thin n-point star outline (cover ornament).
export function star(cx, cy, r1, r2, n = 12, o = {}) {
  const { stroke = B, sw = 2.6, fill = 'none', rot = -90 } = o
  let d = ''
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 ? r2 : r1
    const a = ((rot + (i * 180) / n) * Math.PI) / 180
    d += `${i ? 'L' : 'M'}${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)} `
  }
  return `<path d="${d}Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="miter"/>`
}

// Cartoon "peeking" eyes used on every cover character (as in the S1 covers).
export function eyes(cx, cy, s = 1, o = {}) {
  const { look = 0.35, hands = true } = o
  const eye = (x) =>
    `<ellipse cx="${x}" cy="0" rx="22" ry="30" fill="${W}" stroke="${B}" stroke-width="4.5"/><ellipse cx="${x + 7 * look * 2}" cy="6" rx="11.5" ry="15" fill="${B}"/><circle cx="${x + 7 * look * 2 + 4}" cy="-1" r="4" fill="${W}"/>`
  const hand = (x) =>
    `<path d="M${x - 16} 44 C${x - 16} 28 ${x + 16} 28 ${x + 16} 44" fill="${W}" stroke="${B}" stroke-width="4"/><path d="M${x - 5} 33 L${x - 5} 42 M${x + 5} 33 L${x + 5} 42" stroke="${B}" stroke-width="3"/>`
  return G(`${eye(-24)}${eye(24)}${hands ? hand(-46) + hand(46) : ''}`, `translate(${cx} ${cy}) scale(${s})`)
}

// Offset riso "shadow" copy of a shape for depth.
export const shadow = (shape, dx = 9, dy = 10) => `<g transform="translate(${dx} ${dy})">${shape}</g>`
