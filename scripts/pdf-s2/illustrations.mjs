// Cover illustrations for s2-01 … s2-11.
// Monochrome cobalt ink line-art (#173BF0) on white fills, riso offset shadows,
// halftone shading, sparkles and the peeking cartoon eyes of the Semester 1 covers.
// A custom assets/pdf-covers/s2-XX.png always wins over these fallbacks (see engine.coverArt).
import { B, W, R, svg, sparkle, eyes, wave, rng } from './svg.mjs'

const SW = 5
// Shape with riso shadow: blue copy offset down-right, then white fill + ink outline.
const ink = (d, o = {}) => {
  const { fill = W, sw = SW, dx = 11, dy = 12, shadow = true, stroke = B } = o
  return `${shadow ? `<path d="${d}" fill="${B}" transform="translate(${dx} ${dy})"/>` : ''}<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`
}
const line = (d, sw = SW, stroke = B) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`
const ht = (d, pat = 'ht') => `<path d="${d}" fill="url(#${pat})"/>`
const rect = (x, y, w, h, r = 0) =>
  `M${x + r} ${y} H${x + w - r} Q${x + w} ${y} ${x + w} ${y + r} V${y + h - r} Q${x + w} ${y + h} ${x + w - r} ${y + h} H${x + r} Q${x} ${y + h} ${x} ${y + h - r} V${y + r} Q${x} ${y} ${x + r} ${y} Z`
const circ = (cx, cy, r) => `M${cx - r} ${cy} a${r} ${r} 0 1 0 ${r * 2} 0 a${r} ${r} 0 1 0 ${-r * 2} 0 Z`
const txt = (x, y, s, size = 22, o = {}) =>
  `<text x="${x}" y="${y}" font-family="Inter, sans-serif" font-weight="${o.w || 800}" font-size="${size}" fill="${o.fill || B}" text-anchor="${o.a || 'middle'}" ${o.rot ? `transform="rotate(${o.rot} ${x} ${y})"` : ''} letter-spacing="${o.ls || 0}">${s}</text>`
const sparks = (list) => list.map(([x, y, s]) => sparkle(x, y, s)).join('')
const g = (body, t) => `<g transform="${t}">${body}</g>`
const dots = (cx, cy, r, n = 9) => {
  let out = ''
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2
    out += `<circle cx="${(cx + Math.cos(a) * r).toFixed(1)}" cy="${(cy + Math.sin(a) * r).toFixed(1)}" r="3" fill="${B}"/>`
  }
  return out
}
// Dashed motion swoosh.
const swoosh = (d) => `<path d="${d}" fill="none" stroke="${B}" stroke-width="4" stroke-dasharray="3 11" stroke-linecap="round"/>`

// ---------- reusable props ----------
function clapper(x, y, s = 1, rot = 0, label = ['SCENE 1', 'TAKE 1']) {
  const stripes = [0, 1, 2, 3, 4].map((i) => `<path d="M${18 + i * 52} 0 L${44 + i * 52} 0 L${30 + i * 52} 46 L${4 + i * 52} 46 Z" fill="${B}"/>`).join('')
  const body = `${ink(rect(0, 46, 270, 170, 10))}
${line('M20 96 H250 M20 146 H250 M135 96 V216', 3)}
${txt(76, 130, label[0], 24)}${txt(194, 130, label[1], 24)}
${txt(76, 184, 'ROLL', 20, { w: 700 })}${txt(194, 184, 'S2', 22)}
${g(`${ink(rect(0, 0, 270, 46, 6))}${stripes}${line(rect(0, 0, 270, 46, 6), SW)}`, 'rotate(-14 4 46)')}
<circle cx="8" cy="46" r="9" fill="${W}" stroke="${B}" stroke-width="4"/>`
  return g(body, `translate(${x} ${y}) rotate(${rot}) scale(${s})`)
}
function phone(x, y, w, h, o = {}) {
  const { rot = 0, screen = '', grid = true, rec = true } = o
  const body = `${ink(rect(0, 0, w, h, 26))}
${line(rect(14, 14, w - 28, h - 28, 14), 3)}
<path d="${rect(16, 16, w - 32, h - 32, 12)}" fill="#EEF1FE"/>
${grid ? line(`M${16 + (w - 32) / 3} 16 V${h - 16} M${16 + (2 * (w - 32)) / 3} 16 V${h - 16} M16 ${16 + (h - 32) / 3} H${w - 16} M16 ${16 + (2 * (h - 32)) / 3} H${w - 16}`, 2) : ''}
${screen}
${rec ? `<circle cx="${w - 46}" cy="40" r="9" fill="${R}"/>${txt(w - 84, 47, 'REC', 18, { fill: R })}` : ''}
<circle cx="${w - 8}" cy="${h / 2}" r="0" />`
  return g(body, `translate(${x} ${y}) rotate(${rot})`)
}
function tripod(x, y, h = 300) {
  return `${line(`M${x} ${y} L${x - 110} ${y + h} M${x} ${y} L${x + 110} ${y + h} M${x} ${y} L${x + 8} ${y + h + 20}`, 7)}
${line(`M${x - 60} ${y + h * 0.55} L${x + 62} ${y + h * 0.55}`, 4)}
${ink(rect(x - 40, y - 26, 80, 34, 8), { dx: 6, dy: 7 })}`
}
function mic(x, y, s = 1, rot = 0) {
  const body = `${ink(rect(-46, -150, 92, 170, 46))}
${ht(rect(-36, -140, 40, 150, 30), 'htf')}
${line('M-46 -90 H46 M-46 -50 H46', 3)}
${line('M-72 -40 C-72 40 72 40 72 -40', SW)}
${line('M0 30 V95 M-50 95 H50', 6)}`
  return g(body, `translate(${x} ${y}) rotate(${rot}) scale(${s})`)
}
function headphones(x, y, s = 1, rot = 0) {
  const body = `${line('M-110 30 C-110 -120 110 -120 110 30', 16)}${line('M-110 30 C-110 -120 110 -120 110 30', 6, W)}
${ink(rect(-140, 10, 60, 110, 26))}${ink(rect(80, 10, 60, 110, 26))}
${ht(rect(-132, 20, 24, 90, 12))}${ht(rect(108, 20, 24, 90, 12))}`
  return g(body, `translate(${x} ${y}) rotate(${rot}) scale(${s})`)
}
function laptop(x, y, w, h, screen) {
  const body = `${ink(rect(0, 0, w, h, 18))}
<path d="${rect(16, 16, w - 32, h - 32, 8)}" fill="#EEF1FE" stroke="${B}" stroke-width="3"/>
${screen}
${ink(`M${-40} ${h + 6} H${w + 40} L${w + 10} ${h + 40} H${-10} Z`, { dx: 8, dy: 9 })}
${line(`M${w / 2 - 50} ${h + 20} H${w / 2 + 50}`, 4)}`
  return g(body, `translate(${x} ${y})`)
}
function slider(x, y, h, pos, label) {
  return `${line(`M${x} ${y} V${y + h}`, 6)}${ink(rect(x - 24, y + pos - 14, 48, 28, 6), { dx: 5, dy: 6 })}${line(`M${x - 14} ${y + pos} H${x + 14}`, 3)}${label ? txt(x, y + h + 34, label, 22) : ''}`
}
function reel(cx, cy, r) {
  const holes = [0, 1, 2, 3, 4].map((i) => {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2
    return `<circle cx="${(cx + Math.cos(a) * r * 0.55).toFixed(1)}" cy="${(cy + Math.sin(a) * r * 0.55).toFixed(1)}" r="${r * 0.2}" fill="${W}" stroke="${B}" stroke-width="4"/>`
  })
  return `${ink(circ(cx, cy, r))}${ht(circ(cx, cy, r * 0.88))}<circle cx="${cx}" cy="${cy}" r="${r * 0.8}" fill="${W}" stroke="${B}" stroke-width="4"/>${holes.join('')}<circle cx="${cx}" cy="${cy}" r="${r * 0.12}" fill="${B}"/>`
}
function paper(x, y, w, h, rot = 0, inner = '') {
  return g(`${ink(`M0 0 H${w - 46} L${w} 46 V${h} H0 Z`)}${line(`M${w - 46} 0 V46 H${w}`, 4)}${inner}`, `translate(${x} ${y}) rotate(${rot})`)
}
function person(x, y, s = 1, o = {}) {
  // simple bust used on screens / storyboards
  const { flip = 1, fill = W } = o
  return g(`<path d="M-70 110 C-70 40 70 40 70 110 Z" fill="${fill}" stroke="${B}" stroke-width="4"/><circle cx="0" cy="0" r="40" fill="${fill}" stroke="${B}" stroke-width="4"/><path d="M-40 -6 C-36 -44 40 -50 42 -4" fill="${B}" opacity=".9"/><circle cx="${12 * flip}" cy="6" r="4" fill="${B}"/>`, `translate(${x} ${y}) scale(${s})`)
}

// ---------- the 11 covers ----------
export const covers = {
  // 01 • Shooting di area sekolah: phone landscape on tripod + clapperboard + reflector
  's2-01': () =>
    svg(
      900,
      700,
      `${g(`${ink(circ(0, 0, 128))}${ht('M0 -128 A128 128 0 0 1 0 128 A70 128 0 0 0 0 -128 Z')}${line('M-128 0 A128 40 0 0 0 128 0', 3)}${line('M90 92 L150 170', 9)}`, 'translate(700 250) rotate(-18)')}
${txt(700, 70, 'REFLEKTOR', 20, { ls: 2 })}
${tripod(430, 360, 280)}
${phone(255, 170, 350, 200, { screen: person(430 - 255, 300 - 170, 0.82) })}
${g(`${ink(rect(-118, -20, 236, 40, 20))}${txt(0, 8, '16:9 • AE/AF LOCK', 19)}`, 'translate(590 640)')}
${clapper(70, 420, 0.95, -6)}
${eyes(205, 432, 0.9, { look: 0.6 })}
${line('M600 105 L560 150 M630 125 L600 170', 4)}
${sparks([[620, 470, 24], [100, 330, 18], [820, 480, 16], [560, 60, 20], [300, 640, 14]])}
${swoosh('M610 520 C690 560 760 560 820 520')}`,
    ),

  // 02 • B-roll ECU, VO & room tone
  's2-02': () =>
    svg(
      900,
      700,
      `${phone(70, 120, 420, 240, {
        screen: g(`${line('M40 160 C80 120 120 110 150 120 L230 90 C250 84 262 104 246 114 L190 146 L270 140 C290 140 292 160 272 164 L180 176 C150 182 90 190 40 200', 4)}${ht('M40 175 C80 160 150 160 180 176 L40 200 Z')}${txt(320, 70, 'ECU', 28, { fill: B })}`, 'translate(0 0)'),
      })}
${txt(280, 395, 'B-ROLL • 6 DETIK STABIL', 22)}
${mic(690, 330, 1.05, 12)}
<circle cx="690" cy="235" r="0"/>
${g(`${ink(circ(0, 0, 70))}${line('M-50 -50 L50 50 M-50 50 L50 -50 M-70 0 H70 M0 -70 V70', 2)}`, 'translate(560 250) rotate(0)')}
${eyes(690, 470, 0.85, { look: -0.4 })}
${g(`${ink(rect(0, 0, 400, 120, 18))}${wave(24, 60, 350, 80, { seed: 7, step: 9, env: (t) => (t < 0.35 ? 1 : 0.12) })}${txt(300, 108, 'ROOM TONE 30d', 18)}`, 'translate(110 520)')}
${sparks([[540, 120, 22], [840, 170, 16], [60, 470, 18], [600, 620, 20]])}
${swoosh('M800 520 C840 600 760 650 680 640')}`,
    ),

  // 03 • Rough cut + green screen (Ultra Key)
  's2-03': () =>
    svg(
      900,
      700,
      `${g(`${ink(rect(0, 0, 330, 260, 8))}<path d="${rect(14, 14, 302, 232, 4)}" fill="url(#hatch)" opacity=".5"/>${person(165, 120, 0.95)}${txt(165, 290, 'GREEN SCREEN', 20, { ls: 2 })}`, 'translate(540 60) rotate(5)')}
${line('M560 330 L520 420 M850 350 L880 420', 6)}
${laptop(90, 260, 470, 280, `${txt(40, 50, 'V3', 18, { a: 'start' })}${txt(40, 100, 'V2', 18, { a: 'start' })}${txt(40, 150, 'V1', 18, { a: 'start' })}${txt(40, 200, 'A1', 18, { a: 'start' })}
<rect x="80" y="30" width="90" height="28" rx="5" fill="${B}"/><rect x="250" y="30" width="110" height="28" rx="5" fill="${B}"/>
<rect x="110" y="80" width="140" height="28" rx="5" fill="url(#ht)" stroke="${B}" stroke-width="3"/><rect x="290" y="80" width="120" height="28" rx="5" fill="url(#ht)" stroke="${B}" stroke-width="3"/>
<rect x="80" y="130" width="330" height="28" rx="5" fill="${W}" stroke="${B}" stroke-width="3"/>
${wave(84, 194, 320, 22, { seed: 5, step: 6, bar: 2.4 })}
${line('M240 22 V236', 4, '#E53935')}<path d="M230 18 H250 L240 32 Z" fill="#E53935"/>`)}
${g(`<circle cx="0" cy="0" r="34" fill="${W}" stroke="${B}" stroke-width="${SW}"/><circle cx="0" cy="96" r="34" fill="${W}" stroke="${B}" stroke-width="${SW}"/>${line('M24 22 L190 120 M24 74 L190 -24', 10)}`, 'translate(640 520) rotate(-8)')}
${eyes(320, 250, 0.9, { look: 0.5 })}
${sparks([[470, 70, 24], [90, 200, 18], [860, 520, 16], [600, 640, 20]])}`,
    ),

  // 04 • Audio mixing + typography (CTA in safe margins)
  's2-04': () =>
    svg(
      900,
      700,
      `${g(`${ink(rect(0, 0, 420, 330, 22))}${slider(80, 60, 200, 60, 'A1')}${slider(190, 60, 200, 110, 'A2')}${slider(300, 60, 200, 150, 'A3')}${line('M360 60 V260', 3)}${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect x="352" y="${70 + i * 24}" width="16" height="16" rx="3" fill="${i < 2 ? '#E53935' : B}" opacity="${i < 2 ? 1 : 0.9}"/>`).join('')}`, 'translate(60 300) rotate(-4)')}
${g(`${ink(rect(0, 0, 380, 250, 14))}${line(rect(30, 25, 320, 200, 4), 3).replace('stroke-width="3"', 'stroke-width="3" stroke-dasharray="10 8"')}${line(rect(60, 50, 260, 150, 2), 2).replace('stroke-width="2"', 'stroke-width="2" stroke-dasharray="4 6"')}
<text x="190" y="140" font-family="'Gilda Display', serif" font-size="110" fill="${B}" text-anchor="middle">Aa</text>${txt(190, 185, 'TITLE SAFE 80%', 16, { ls: 1.5 })}`, 'translate(470 60) rotate(6)')}
${g(`${line('M0 60 H90 L150 130 H330 L390 60 H480', 7)}${[[90, 60], [150, 130], [330, 130], [390, 60]].map(([x, y]) => `<path d="M${x} ${y - 16} L${x + 16} ${y} L${x} ${y + 16} L${x - 16} ${y} Z" fill="${B}" stroke="${W}" stroke-width="3"/>`).join('')}${txt(240, 175, '-24 dB', 26, { fill: '#E53935' })}`, 'translate(390 430)')}
${eyes(270, 300, 0.85, { look: 0.5 })}
${sparks([[430, 80, 22], [60, 210, 18], [860, 400, 16], [520, 660, 20]])}`,
    ),

  // 05 • Color grading wheels + export master + QC clipboard
  's2-05': () =>
    svg(
      900,
      700,
      `${g(`${ink(rect(0, 0, 470, 300, 20))}<path d="${rect(16, 16, 438, 230, 8)}" fill="#EEF1FE"/>
${[0, 1, 2].map((i) => `<circle cx="${95 + i * 140}" cy="120" r="58" fill="${W}" stroke="${B}" stroke-width="4"/><circle cx="${95 + i * 140}" cy="120" r="58" fill="url(#htf)" opacity=".55"/>${line(`M${95 + i * 140} 62 V178 M${37 + i * 140} 120 H${153 + i * 140}`, 2)}<circle cx="${95 + i * 140 + [-18, 10, 24][i]}" cy="${120 + [16, -20, -8][i]}" r="11" fill="${B}" stroke="${W}" stroke-width="3"/>${txt(95 + i * 140, 220, ['SHADOW', 'MIDTONE', 'HIGHLIGHT'][i], 16, { ls: 1 })}`).join('')}
${line('M80 270 H390', 6)}<rect x="80" y="262" width="220" height="16" rx="8" fill="${B}"/>${txt(420, 278, 'H.264', 18)}`, 'translate(50 70) rotate(-3)')}
${paper(560, 260, 270, 340, 7, `${txt(40, 70, 'QC 5 TITIK', 24, { a: 'start' })}${[0, 1, 2, 3, 4].map((i) => `<rect x="40" y="${100 + i * 46}" width="28" height="28" rx="5" fill="${W}" stroke="${B}" stroke-width="4"/>${line(`M46 ${114 + i * 46} l7 7 l14 -16`, 4)}${line(`M86 ${114 + i * 46} H${200 - (i % 2) * 40}`, 4)}`).join('')}`)}
${g(`${ink('M0 0 H230 L200 150 H30 Z')}${ht('M20 20 H120 L110 130 H40 Z')}${txt(115, 92, 'MP4', 40, { fill: W })}`, 'translate(160 420) rotate(-6)')}
${eyes(275, 400, 0.85, { look: 0.6 })}
${sparks([[540, 60, 22], [870, 200, 18], [60, 420, 18], [470, 650, 20]])}`,
    ),

  // 06 • Film pendek: script 3 babak + floor plan 180°
  's2-06': () =>
    svg(
      900,
      700,
      `${paper(60, 80, 360, 470, -7, `${txt(40, 70, 'NASKAH 3 BABAK', 22, { a: 'start' })}${line('M40 300 C110 300 120 210 170 180 S260 100 300 230', 5)}${line('M40 320 H310', 3)}${[['I', 70], ['II', 175], ['III', 280]].map(([t, x]) => txt(x, 350, t, 24)).join('')}${[0, 1, 2, 3].map((i) => line(`M40 ${400 + i * 24} H${280 - (i % 2) * 70}`, 4)).join('')}<circle cx="262" cy="125" r="13" fill="#E53935"/>`)}
${g(`${ink(rect(0, 0, 400, 330, 10))}<path d="${rect(12, 12, 376, 306, 4)}" fill="url(#htf)" opacity=".18"/>
${line('M40 150 H360', 4).replace('stroke-width="4"', 'stroke-width="4" stroke-dasharray="14 10"')}${txt(200, 140, '180°', 26)}
<circle cx="120" cy="150" r="28" fill="${W}" stroke="${B}" stroke-width="5"/><circle cx="280" cy="150" r="28" fill="${W}" stroke="${B}" stroke-width="5"/>${txt(120, 158, 'A', 24)}${txt(280, 158, 'B', 24)}
${[[90, 260, -60], [200, 280, -90], [310, 260, -120]].map(([x, y, r]) => g(`<rect x="-24" y="-16" width="34" height="32" rx="5" fill="${B}"/><path d="M10 -10 L30 -20 V20 L10 10 Z" fill="${B}"/>`, `translate(${x} ${y}) rotate(${r})`)).join('')}
${g(`<path d="M-30 -30 L30 30 M-30 30 L30 -30" stroke="#E53935" stroke-width="7" stroke-linecap="round"/>`, 'translate(200 60)')}`, 'translate(450 250) rotate(5)')}
${eyes(240, 90, 0.85, { look: 0.5 })}
${sparks([[470, 130, 24], [860, 160, 16], [40, 600, 18], [700, 640, 20]])}
${swoosh('M480 210 C560 150 660 150 720 200')}`,
    ),

  // 07 • Master shot & dialog OTS
  's2-07': () =>
    svg(
      900,
      700,
      `${g(`${ink(rect(0, 0, 500, 300, 16))}<path d="${rect(14, 14, 472, 272, 8)}" fill="#EEF1FE"/>
<path d="M14 286 C40 180 120 150 170 150 C230 150 260 210 260 286 Z" fill="${B}"/>${person(340, 130, 1, { flip: -1 })}
${line(rect(14, 14, 472, 272, 8), 3)}${txt(420, 60, 'OTS A', 26)}`, 'translate(50 60) rotate(-4)')}
${g(`${ink(rect(0, 0, 330, 200, 14))}<path d="${rect(12, 12, 306, 176, 6)}" fill="#EEF1FE"/>${person(95, 70, 0.7)}${person(235, 70, 0.7, { flip: -1 })}${line('M40 160 H290', 4).replace('stroke-width="4"', 'stroke-width="4" stroke-dasharray="10 8"')}${txt(165, 40, 'MASTER', 20)}`, 'translate(520 340) rotate(6)')}
${g(`<rect x="-46" y="-30" width="72" height="60" rx="10" fill="${W}" stroke="${B}" stroke-width="${SW}"/><path d="M26 -18 L66 -36 V36 L26 18 Z" fill="${W}" stroke="${B}" stroke-width="${SW}"/><circle cx="-10" cy="0" r="16" fill="url(#ht)" stroke="${B}" stroke-width="4"/>`, 'translate(250 520) rotate(-20) scale(1.5)')}
${eyes(150, 470, 0.8, { look: 0.6 })}
${line('M560 190 C620 160 680 170 720 210', 4).replace('/>', ' marker-end="url(#ah)"/>')}
${sparks([[600, 60, 22], [870, 290, 16], [60, 380, 18], [470, 650, 20]])}`,
    ),

  // 08 • Close-up emosi, insert shot, foley
  's2-08': () =>
    svg(
      900,
      700,
      `${g(`${ink(rect(0, 0, 440, 300, 14))}<path d="${rect(14, 14, 412, 272, 6)}" fill="#EEF1FE"/>
${line('M40 40 H90 M40 40 V90 M400 40 H350 M400 40 V90 M40 260 H90 M40 260 V210 M400 260 H350 M400 260 V210', 4)}
<path d="M90 150 C150 80 290 80 350 150 C290 220 150 220 90 150 Z" fill="${W}" stroke="${B}" stroke-width="${SW}"/><circle cx="220" cy="150" r="52" fill="url(#ht)" stroke="${B}" stroke-width="4"/><circle cx="220" cy="150" r="24" fill="${B}"/><circle cx="234" cy="136" r="8" fill="${W}"/>
<path d="M300 200 C306 220 300 236 292 240 C284 236 280 220 300 200 Z" fill="${B}"/>${txt(220, 60, 'CLOSE-UP', 22)}`, 'translate(40 50) rotate(-4)')}
${g(`${ink(circ(0, 0, 92))}${line('M0 0 V-58 M0 0 L44 20', 7)}<circle r="8" fill="${B}"/>${[...Array(12)].map((_, i) => { const a = (i * Math.PI) / 6; return line(`M${(Math.cos(a) * 74).toFixed(1)} ${(Math.sin(a) * 74).toFixed(1)} L${(Math.cos(a) * 84).toFixed(1)} ${(Math.sin(a) * 84).toFixed(1)}`, 4) }).join('')}${txt(0, 130, 'INSERT', 20)}`, 'translate(690 210)')}
${g(`${ink('M0 70 V0 L50 10 C70 50 120 60 190 68 C230 72 250 84 250 104 V120 H0 Z')}${line('M0 98 H250', 4)}${ht('M10 20 L40 28 C50 60 80 72 120 80 L10 92 Z')}`, 'translate(470 470) rotate(-6)')}
${g(`${line('M0 0 L210 70', 8)}${ink(rect(196, 46, 80, 58, 24), { dx: 6, dy: 7 })}`, 'translate(70 420) rotate(4)')}
${eyes(150, 380, 0.8, { look: 0.5 })}
${txt(250, 600, 'WILD FOLEY', 22)}${wave(130, 640, 260, 40, { seed: 11, step: 8 })}
${sparks([[560, 80, 22], [860, 400, 16], [430, 380, 18], [820, 650, 18]])}`,
    ),

  // 09 • Sync clap + J-cut / L-cut timeline
  's2-09': () =>
    svg(
      900,
      700,
      `${clapper(540, 60, 1.05, 10, ['CLAP', 'SYNC'])}
${g(`${ink(rect(0, 0, 560, 300, 18))}<path d="${rect(14, 14, 532, 272, 8)}" fill="#EEF1FE"/>
${txt(42, 62, 'V1', 20, { a: 'start' })}${txt(42, 142, 'A1', 20, { a: 'start' })}${txt(42, 222, 'A2', 20, { a: 'start' })}
<rect x="90" y="38" width="200" height="38" rx="6" fill="${W}" stroke="${B}" stroke-width="4"/><rect x="290" y="38" width="230" height="38" rx="6" fill="${B}"/>
<rect x="90" y="118" width="150" height="38" rx="6" fill="${W}" stroke="${B}" stroke-width="4"/><rect x="240" y="118" width="280" height="38" rx="6" fill="url(#ht)" stroke="${B}" stroke-width="4"/>
${wave(100, 222, 400, 44, { seed: 4, step: 7, spikes: [0.2] })}
${line('M290 30 V270', 4, '#E53935')}${txt(265, 200, 'J', 54, { fill: '#E53935', w: 800 })}`, 'translate(60 300) rotate(-3)')}
${eyes(320, 300, 0.85, { look: 0.6 })}
${g(`${line('M0 -40 V60', 10)}${line('M-60 60 H60', 6)}`, 'translate(160 210)')}
${g(wave(-140, 0, 280, 130, { seed: 9, step: 10, bar: 5, spikes: [0.5] }), 'translate(220 160)')}
${sparks([[460, 70, 22], [860, 320, 16], [60, 300, 18], [700, 660, 20]])}`,
    ),

  // 10 • Sound design 5 layers + headphones
  's2-10': () =>
    svg(
      900,
      700,
      `${g(`${ink(rect(0, 0, 520, 380, 20))}<path d="${rect(14, 14, 492, 352, 8)}" fill="#EEF1FE"/>
${['DIALOG', 'FOLEY', 'ROOM', 'AMBIENCE', 'SCORE'].map((t, i) => `${txt(30, 62 + i * 66, t, 16, { a: 'start' })}<rect x="140" y="${36 + i * 66}" width="340" height="40" rx="6" fill="${i % 2 ? W : B}" stroke="${B}" stroke-width="3"/>${wave(150, 56 + i * 66, 320, 30, { seed: 3 + i, step: 7, bar: 2.6, fill: i % 2 ? B : W, env: (t) => [1, 0.6, 0.25, 0.4, 0.8][i] * (i === 4 ? (t < 0.6 ? 0.4 : 1) : 1) })}`).join('')}`, 'translate(40 200) rotate(-3)')}
${headphones(660, 230, 1.15, 14)}
${eyes(640, 330, 0.75, { look: -0.5, hands: false })}
${g(`${line('M0 0 V-90 L60 -104 V-14', 6)}<ellipse cx="-14" cy="0" rx="18" ry="14" fill="${B}"/><ellipse cx="46" cy="-14" rx="18" ry="14" fill="${B}"/>`, 'translate(780 520)')}
${g(`${line('M0 0 V-70', 6)}<ellipse cx="-14" cy="0" rx="18" ry="14" fill="${B}"/>${line('M0 -70 Q24 -60 26 -36', 6)}`, 'translate(620 600)')}
${sparks([[520, 120, 22], [860, 120, 16], [60, 140, 18], [470, 650, 18]])}`,
    ),

  // 11 • Final master: projector, scopes & rolling credits
  's2-11': () =>
    svg(
      900,
      700,
      `${g(`${ink(rect(0, 0, 380, 300, 16))}<path d="${rect(14, 14, 352, 272, 6)}" fill="${B}"/>
${['THE END', 'Sutradara', 'DOP • Sound', 'Editor', 'Pemeran', 'SMK Bina Bangsa'].map((t, i) => `<text x="190" y="${68 + i * 38}" font-family="${i === 0 ? "'Gilda Display', serif" : 'Inter, sans-serif'}" font-size="${i === 0 ? 40 : 20}" font-weight="${i ? 600 : 400}" fill="${W}" text-anchor="middle" opacity="${i === 5 ? 0.75 : 1}">${t}</text>`).join('')}
${line('M350 40 V250', 3, W)}<path d="M340 40 L350 20 L360 40" fill="none" stroke="${W}" stroke-width="3"/>`, 'translate(480 40) rotate(4)')}
${g(`${ink(rect(0, 60, 300, 170, 26))}${reel(70, 40, 70)}${reel(220, 30, 60)}${ink('M300 110 L380 70 V220 L300 180 Z', { dx: 7, dy: 8 })}`, 'translate(60 300) rotate(-4)')}
<path d="M440 360 L560 220 L600 460 Z" fill="url(#htf)" opacity=".55"/>
${g(`${ink(circ(0, 0, 90))}${line('M0 -90 V90 M-90 0 H90', 2)}${line('M0 0 L-64 -58', 6, '#E53935')}${[...Array(40)].map((_, i) => { const r = rng(i + 3); const a = -2.4 + r() * 0.6; const d = r() * 60; return `<circle cx="${(Math.cos(a) * d).toFixed(1)}" cy="${(Math.sin(a) * d).toFixed(1)}" r="3" fill="${B}"/>` }).join('')}${txt(0, 128, 'VECTORSCOPE', 18)}`, 'translate(700 500)')}
${eyes(205, 345, 0.8, { look: 0.6 })}
${sparks([[430, 80, 22], [880, 330, 16], [60, 250, 18], [480, 650, 20]])}`,
    ),
}

export const coverSvg = (id) => (covers[id] ? covers[id]() : '')
