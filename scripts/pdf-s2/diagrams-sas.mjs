// Technical diagrams for Pra-SAS decks s2-06 … s2-11 (Short Movie 3 Menit).
// Each function returns an <svg> whose viewBox equals its panel size in px.
import { B, R, W, LB, LB2, INK, MUTE, svg, T, Rc, L, C, P, G, wave, camTop, personTop, pill, key } from './svg.mjs'
import { bust, keycap } from './diagrams-sts.mjs'

const head = (t, x = 32, y = 48) => T(x, y, t, { size: 20, weight: 800, ls: 1 })
const small = (x, y, t, o = {}) => T(x, y, t, { size: 16, weight: 600, fill: MUTE, ...o })
const bold = (x, y, t, o = {}) => T(x, y, t, { size: 18, weight: 800, ...o })
const PANEL = '#F7F8FF'
const SCREEN = '#F2F4FF'
const mmss = (t) => `${Math.floor(t / 60)}:${String(Math.round(t % 60)).padStart(2, '0')}`
const rulerM = (xs, y, t0, t1, step) => {
  let out = L(xs(t0), y, xs(t1), y, { sw: 2, stroke: LB2 })
  for (let t = t0; t <= t1 + 0.01; t += step) out += L(xs(t), y - 6, xs(t), y + 6, { sw: 2, stroke: MUTE }) + T(xs(t), y - 12, mmss(t), { size: 13, anchor: 'middle', weight: 700, fill: MUTE })
  return out
}
const track = (x, y, name, h = 42, audio = true) => `${Rc(x, y, 92, h, { r: 6, fill: audio ? LB : B })}${T(x + 46, y + h / 2 + 1, name, { size: 16, weight: 800, fill: audio ? B : W, anchor: 'middle', baseline: 'middle' })}`
const clip = (x, y, w, h, text, o = {}) => {
  const { fill = W, color = B, stroke = B, size = 15 } = o
  return `${Rc(x, y, w, h, { r: 6, fill, stroke, sw: 2.5 })}${text ? T(x + w / 2, y + h / 2 + 1, text, { size, weight: 800, fill: color, anchor: 'middle', baseline: 'middle' }) : ''}`
}
// Side profile (faces +x when dir = 1). Origin ≈ top of head, ~136 px tall at s = 1.
const profile = (x, y, s = 1, dir = 1, o = {}) => {
  const { stroke = B, fill = W, hair = stroke } = o
  const sw = 4 / s
  return G(
    `<path d="M-58 118 C-58 70 50 64 58 118 Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/><path d="M-30 18 C-30 -6 -12 -18 6 -18 C26 -18 36 -4 36 12 L46 26 L36 30 L36 40 C36 52 28 56 18 56 L18 72 L-16 72 L-16 50 C-26 44 -30 32 -30 18 Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/><path d="M-32 16 C-34 -12 -10 -24 10 -22 C24 -20 34 -12 36 0 C20 -8 0 -4 -6 10 C-12 6 -20 8 -22 20 Z" fill="${hair}"/><circle cx="22" cy="12" r="4" fill="${stroke}"/>`,
    `translate(${x} ${y}) scale(${dir * s} ${s})`,
  )
}
// Foreground shoulder + back of head (OTS), anchored at its bottom-left corner.
const fgShoulder = (x, yb, s, flip, fill = B) =>
  G(`<path d="M0 0 L0 -78 C10 -118 52 -128 84 -116 C116 -104 126 -66 118 -38 L132 0 Z" fill="${fill}"/>`, `translate(${x} ${yb}) scale(${flip ? -s : s} ${s})`)
const frame16 = (x, y, w, h, o = {}) => Rc(x, y, w, h, { r: 6, fill: o.fill || SCREEN, stroke: o.stroke || B, sw: 3 })
const folderIco = (x, y, filled) =>
  P(`M${x} ${y + 6} Q${x} ${y} ${x + 6} ${y} H${x + 16} L${x + 21} ${y + 6} H${x + 40} Q${x + 46} ${y + 6} ${x + 46} ${y + 12} V${y + 32} Q${x + 46} ${y + 38} ${x + 40} ${y + 38} H${x + 6} Q${x} ${y + 38} ${x} ${y + 32} Z`, { fill: filled ? B : W, stroke: B, sw: 3 })

// ======================= S2-06 =======================
export function threeActCurve(w = 1712, h = 366) {
  const x0 = 70,
    x1 = w - 60,
    xs = (t) => x0 + ((x1 - x0) * t) / 180
  const yb = 236
  const curve = `M${xs(0)} 214 C${xs(25)} 210 ${xs(40)} 200 ${xs(45)} 192 C${xs(80)} 170 ${xs(115)} 128 ${xs(138)} 92 C${xs(150)} 78 ${xs(158)} 120 ${xs(165)} 160 C${xs(170)} 178 ${xs(176)} 184 ${xs(180)} 186`
  const body = `${T(x0, 40, 'TENSI CERITA • DURASI 3 MENIT', { size: 20, weight: 800, ls: 1 })}${pill(x1, 34, '1 halaman naskah ≈ 1 menit film', { size: 15, anchor: 'end', fill: W, color: B, stroke: B })}
${rulerM(xs, 78, 0, 180, 15)}
<path d="${curve} L${xs(180)} ${yb} L${xs(0)} ${yb} Z" fill="${LB}"/>
${P(curve, { stroke: B, sw: 5 })}
${C(xs(45), 192, 10, { fill: W, stroke: B, sw: 4 })}${T(xs(45) + 18, 222, 'konflik dipicu', { size: 15, weight: 800 })}
${C(xs(140), 90, 12, { fill: R })}${T(xs(140), 150, 'KLIMAKS', { size: 16, weight: 800, fill: R, anchor: 'middle' })}
${C(xs(178), 186, 9, { fill: W, stroke: B, sw: 4 })}${T(xs(178) - 6, 222, 'pesan penutup', { size: 15, weight: 800, anchor: 'end' })}
${clip(xs(0), 254, xs(45) - xs(0) - 6, 64, 'BABAK 1 • SETUP', { size: 17 })}
${clip(xs(45), 254, xs(135) - xs(45) - 6, 64, 'BABAK 2 • KONFLIK MEMUNCAK', { fill: B, color: W, size: 17 })}
${clip(xs(135), 254, xs(180) - xs(135), 64, 'BABAK 3 • KLIMAKS & RESOLUSI', { fill: R, stroke: R, color: W, size: 16 })}
${[
  [0, 45, '0:00–0:45 • 45 dtk'],
  [45, 135, '0:45–2:15 • 90 dtk'],
  [135, 180, '2:15–3:00 • 45 dtk'],
]
  .map(([a, b, t]) => T((xs(a) + xs(b)) / 2, 346, t, { size: 16, weight: 800, anchor: 'middle', fill: MUTE }))
  .join('')}`
  return svg(w, h, body)
}

export function floorPlan180(w = 761, h = 622) {
  const ly = 268,
    ax = 236,
    bx = 524
  const fov = (x, y, rot, len = 120, spread = 26) => G(`<path d="M0 0 L${len} ${-spread} L${len} ${spread} Z" fill="${B}" opacity=".1"/>`, `translate(${x} ${y}) rotate(${rot})`)
  const ang = (x1, y1, x2, y2) => (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const cams = [
    [380, 476, 'K1 • MASTER', ang(380, 476, 380, ly)],
    [612, 396, 'K2 • OTS A', ang(612, 396, ax, ly)],
    [148, 396, 'K3 • OTS B', ang(148, 396, bx, ly)],
  ]
  const body = `${head('FLOOR PLAN • TAMPAK ATAS (BIRD’S-EYE)')}
${Rc(32, 74, w - 64, h - 106, { r: 12, fill: PANEL, stroke: LB2, sw: 2.5 })}
${Rc(34, ly, w - 68, h - 34 - ly, { fill: LB, opacity: 0.75 })}
${T(w - 52, h - 48, 'SISI AMAN: semua kamera di satu sisi', { size: 15, weight: 800, anchor: 'end' })}
${L(46, ly, w - 46, ly, { stroke: R, sw: 4, dash: '14 9' })}
${T(w - 52, ly - 14, 'GARIS AKSI 180°', { size: 16, weight: 800, fill: R, anchor: 'end' })}
${personTop(ax, ly, 0, { label: 'AKTOR A', ly: -54 })}${personTop(bx, ly, 180, { label: 'AKTOR B', ly: -54 })}
${cams.map(([x, y, l, r]) => `${fov(x, y, r)}${camTop(x, y, r, { label: l, ly: y > 450 ? 52 : 50, scale: 1.1 })}`).join('')}
${camTop(380, 138, 90, { fill: R, scale: 1.1 })}${L(352, 112, 408, 164, { stroke: R, sw: 5 })}${L(408, 112, 352, 164, { stroke: R, sw: 5 })}
${T(430, 132, '✗ menyeberang garis:', { size: 15, weight: 800, fill: R })}${T(430, 154, 'A & B tampak menghadap', { size: 14, weight: 700, fill: R })}${T(430, 174, 'arah yang sama', { size: 14, weight: 700, fill: R })}`
  return svg(w, h, body)
}

export function coverMini(kind, dark = false) {
  const w = 278,
    h = 170
  const c = dark ? W : B
  const f = dark ? B : W
  const o = { stroke: c, fill: f, hair: c }
  let body = ''
  if (kind === 'MASTER') body = `${L(0, 150, w, 150, { stroke: c, sw: 2, opacity: 0.5 })}${profile(92, 40, 0.72, 1, o)}${profile(186, 40, 0.72, -1, o)}${Rc(112, 108, 54, 42, { stroke: c, sw: 3 })}`
  else if (kind === 'OTSA') body = `${profile(110, 30, 0.95, 1, o)}${fgShoulder(w, h, 1.05, true, c)}`
  else if (kind === 'OTSB') body = `${profile(168, 30, 0.95, -1, o)}${fgShoulder(0, h, 1.05, false, c)}`
  else if (kind === 'CU') body = `${bust(139, 22, 1.08, o)}${C(127, 50, 4, { fill: c })}${C(151, 50, 4, { fill: c })}${P('M128 70 Q139 64 150 70', { stroke: c, sw: 3 })}`
  else
    body = `${G(`<rect x="-70" y="-46" width="140" height="92" rx="4" fill="${f}" stroke="${c}" stroke-width="4"/><path d="M-50 -24 H40 M-50 -4 H48 M-50 16 H20" stroke="${c}" stroke-width="3"/>`, 'translate(130 84) rotate(-8)')}
${[0, 1, 2, 3].map((i) => Rc(176 + i * 4, 52 + i * 22, 74, 20, { r: 10, fill: f, stroke: c, sw: 3.5 })).join('')}${P('M250 40 C266 60 270 120 262 150 L278 150 L278 30 Z', { fill: f, stroke: c, sw: 3.5 })}`
  return svg(w, h, body)
}

export function shotListSheet(w = 1046, h = 622) {
  const cols = [52, 104, 236, 350, 610]
  const rows = [
    ['1', 'MASTER', 'Statis', 'A & B berdebat di koridor', 'Koridor'],
    ['2', 'OTS A', 'Statis', 'A menuduh B', 'Koridor'],
    ['3', 'OTS B', 'Statis', 'B membela diri', 'Koridor'],
    ['4', 'CU A', 'Push-in', 'A mulai menyesal', 'Koridor'],
    ['5', 'CU B', 'Statis', 'Reaksi diam B (5 dtk)', 'Koridor'],
    ['6', 'INSERT', 'Statis', 'Tangan meremas kertas', 'Koridor'],
  ]
  const ty = 84
  const sx = 858,
    sy = 190
  const body = `${head('SHOT LIST • SCENE 2 (KORIDOR)')}
${Rc(32, ty, 676, 46, { r: 10, fill: B })}
${['NO', 'SHOT', 'GERAK', 'DESKRIPSI AKSI', 'LOKASI'].map((t, i) => T(cols[i], ty + 30, t, { size: 15, weight: 800, fill: W, ls: 1 })).join('')}
${rows
  .map((r, i) => {
    const y = ty + 54 + i * 60
    return `${Rc(32, y, 676, 52, { r: 8, fill: i % 2 ? W : PANEL, stroke: LB2, sw: 1.5 })}${r
      .map((t, j) => T(cols[j], y + 33, t, { size: j === 1 ? 17 : 16, weight: j === 1 ? 800 : 600, fill: j === 1 ? (t === 'INSERT' ? R : B) : INK }))
      .join('')}`
  })
  .join('')}
${small(32, 532, 'Urutan rekam: Master → OTS A → OTS B → CU → Insert', { size: 16, fill: B, weight: 800 })}
${T(sx, 64, 'TABLE READ', { size: 20, weight: 800, anchor: 'middle', ls: 1 })}
${Rc(sx - 12, sy - 108, 24, 18, { r: 4, fill: B })}
${C(sx, sy, 86, { fill: W, stroke: B, sw: 5 })}
${P(`M${sx} ${sy - 86} A86 86 0 1 1 ${sx - 74} ${sy + 43}`, { stroke: R, sw: 10 })}
${T(sx, sy + 10, '2:52', { size: 42, weight: 800, anchor: 'middle' })}${T(sx, sy + 40, 'stopwatch HP', { size: 14, weight: 700, anchor: 'middle', fill: MUTE })}
${T(sx, sy + 120, 'Target 2:45 – 3:00', { size: 18, weight: 800, anchor: 'middle', fill: R })}
${G(`<rect x="-110" y="-46" width="220" height="92" rx="12" fill="none" stroke="${R}" stroke-width="5"/><text x="0" y="-6" font-family="Inter, sans-serif" font-size="30" font-weight="800" fill="${R}" text-anchor="middle">ACC GURU ✓</text><text x="0" y="26" font-family="Inter, sans-serif" font-size="16" font-weight="700" fill="${R}" text-anchor="middle">paraf sebelum syuting M07</text>`, `translate(${sx} 480) rotate(-6)`)}`
  return svg(w, h, body)
}

// ======================= S2-07 =======================
export function eyelineFrames(w = 1712, h = 366) {
  const fw = 440,
    fh = 248,
    fy = 62,
    xs = [70, 636, 1202]
  const o = {}
  const gaze = (x1, x2, y) => L(x1, y, x2, y, { stroke: R, sw: 4, arrow: 'red' })
  const body = `${xs.map((x, i) => `${frame16(x, fy, fw, fh)}${pill(x, fy - 26, ['MASTER • K1', 'OTS A • K2', 'OTS B • K3'][i], { size: 15 })}`).join('')}
${profile(xs[0] + 140, fy + 72, 0.9, 1, o)}${profile(xs[0] + 300, fy + 72, 0.9, -1, o)}${gaze(xs[0] + 186, xs[0] + 236, fy + 54)}${gaze(xs[0] + 254, xs[0] + 204, fy + 54 + 22)}
${profile(xs[1] + 176, fy + 46, 1.25, 1, o)}${fgShoulder(xs[1] + fw, fy + fh, 1.5, true)}${gaze(xs[1] + 240, xs[1] + 300, fy + 70)}
${profile(xs[2] + fw - 176, fy + 46, 1.25, -1, o)}${fgShoulder(xs[2], fy + fh, 1.5, false)}${gaze(xs[2] + fw - 240, xs[2] + fw - 300, fy + 70)}
${L(xs[0] + fw + 14, fy + fh / 2, xs[1] - 14, fy + fh / 2, { arrow: true })}${L(xs[1] + fw + 14, fy + fh / 2, xs[2] - 14, fy + fh / 2, { arrow: true })}
${T(xs[0] + fw / 2, 344, 'A menghadap KANAN • B menghadap KIRI', { size: 17, weight: 800, anchor: 'middle' })}
${T(xs[1] + fw / 2, 344, 'A tetap menghadap KANAN layar', { size: 17, weight: 800, anchor: 'middle', fill: R })}
${T(xs[2] + fw / 2, 344, 'B tetap menghadap KIRI layar', { size: 17, weight: 800, anchor: 'middle', fill: R })}`
  return svg(w, h, body)
}

export function eyeLevelMic(w = 761, h = 622) {
  const lens = [228, 232],
    floor = 566
  const fovTop = (x) => lens[1] - ((x - lens[0]) * 92) / 470
  const fovBot = (x) => lens[1] + ((x - lens[0]) * 92) / 470
  const body = `${head('EYE-LEVEL LENS & MIC DIALOG • TAMPAK SAMPING')}
${Rc(32, 74, w - 64, h - 106, { r: 12, fill: PANEL, stroke: LB2, sw: 2.5 })}
${L(48, floor, w - 48, floor, { sw: 3, stroke: LB2 })}
<path d="M${lens[0]} ${lens[1]} L${w - 60} ${fovTop(w - 60)} L${w - 60} ${fovBot(w - 60)} Z" fill="${B}" opacity=".07"/>
${L(lens[0], lens[1], w - 60, fovTop(w - 60), { stroke: R, sw: 2.5, dash: '8 6' })}${L(lens[0], lens[1], w - 60, fovBot(w - 60), { stroke: R, sw: 2.5, dash: '8 6' })}
${T(w - 64, fovBot(w - 60) + 24, 'batas frame kamera', { size: 14, weight: 800, fill: R, anchor: 'end' })}
${L(178, 250, 120, floor, { sw: 4 })}${L(178, 250, 236, floor, { sw: 4 })}${L(178, 250, 178, floor, { sw: 4 })}
${Rc(132, 206, 84, 52, { r: 8, fill: B })}${P(`M216 216 L${lens[0]} 222 L${lens[0]} 242 L216 248 Z`, { fill: B })}
${profile(486, 188, 1.05, -1)}
${Rc(446, 330, 80, 236, { r: 18, fill: W, stroke: B, sw: 4 })}
${L(lens[0] + 6, lens[1], 450, lens[1], { stroke: B, sw: 2.5, dash: '3 6' })}${T(250, 186, 'lensa sejajar mata', { size: 15, weight: 800 })}
${L(w - 60, 104, 520, 128, { sw: 5 })}${Rc(482, 118, 56, 24, { r: 12, fill: W, stroke: B, sw: 4 })}${L(510, 142, 510, 162, { stroke: B, sw: 2, dash: '3 4' })}
${T(470, 124, 'mic 30–50 cm', { size: 16, weight: 800, anchor: 'end' })}${T(470, 146, 'boom di LUAR frame', { size: 14, weight: 700, fill: MUTE, anchor: 'end' })}
${T(56, 104, '↘ High angle = tokoh terlihat lemah', { size: 13, weight: 700, fill: MUTE })}
${T(56, 126, '↗ Low angle = tokoh dominan', { size: 13, weight: 700, fill: MUTE })}
${pill(56, 600 - 14, 'Eye-Level = emosi setara', { size: 16, anchor: 'start' })}`
  return svg(w, h, body)
}

export function circleTakeLog(w = 1046, h = 622) {
  const rows = [
    ['S1', 'MASTER', [1, 2, 3], 3, 'bersih, blocking lengkap'],
    ['S1', 'OTS A', [1, 2], 2, 'eyeline pas'],
    ['S1', 'OTS B', [1, 2], 1, 'take 2 salah dialog'],
    ['S2', 'MASTER', [1, 2, 3], 3, 'fokus aman'],
    ['S2', 'MCU A', [1, 2], 2, 'emosi kuat'],
  ]
  const ty = 84,
    cols = [52, 120, 270, 470]
  const files = ['S1_MASTER_T3.mp4', 'S1_OTSA_T2.mp4', 'S1_OTSB_T1.mp4', 'S2_MASTER_T3.mp4', 'Audio_HP2_S1-S2.wav']
  const body = `${head('LOG SHEET • CIRCLE TAKE')}
${Rc(32, ty, 640, 46, { r: 10, fill: B })}
${['SCENE', 'SHOT', 'TAKE', 'CATATAN'].map((t, i) => T(cols[i], ty + 30, t, { size: 15, weight: 800, fill: W, ls: 1 })).join('')}
${rows
  .map(([s, sh, takes, best, note], i) => {
    const y = ty + 54 + i * 66
    return `${Rc(32, y, 640, 58, { r: 8, fill: i % 2 ? W : PANEL, stroke: LB2, sw: 1.5 })}${T(cols[0], y + 37, s, { size: 17, weight: 800 })}${T(cols[1], y + 37, sh, { size: 17, weight: 800, fill: INK })}
${takes.map((t, j) => `${T(cols[2] + 10 + j * 46, y + 37, String(t), { size: 20, weight: 800, anchor: 'middle', fill: t === best ? R : MUTE })}${t === best ? C(cols[2] + 10 + j * 46, y + 30, 19, { stroke: R, sw: 3.5 }) : ''}`).join('')}
${T(cols[3], y + 37, note, { size: 16, weight: 600, fill: INK })}`
  })
  .join('')}
${small(32, 474, 'Lingkari nomor take terbaik agar editor M09 tidak memilah 30 klip mentah.', { size: 15 })}
${Rc(706, 84, 308, 470, { r: 14, fill: W, stroke: B, sw: 3 })}
${folderIco(728, 106, true)}${bold(786, 132, 'RAW_Film_Hari1', { size: 20 })}
${files.map((f, i) => `${L(750, 160 + i * 52, 750, 182 + i * 52, { sw: 2, stroke: LB2 })}${Rc(766, 166 + i * 52, 230, 36, { r: 6, fill: SCREEN })}${T(778, 190 + i * 52, f, { size: 14.5, weight: 700, fill: i === 4 ? R : B })}`).join('')}
${pill(860, 470, 'Backup sebelum jam selesai', { size: 15, anchor: 'middle', fill: R })}
${small(860, 520, 'semua kru cek ukuran file sama', { size: 14, anchor: 'middle' })}`
  return svg(w, h, body)
}

export function dayFlow(w = 1712, h = 366) {
  const steps = [
    ['Setup Lokasi', 'latar bersih + cahaya jendela', null],
    ['Master Shot', 'utuh, minimal 2 take', 'M'],
    ['OTS A', 'bahu B • wajah A', 'A'],
    ['OTS B', 'bahu A • wajah B', 'B'],
    ['MCU / CU', 'emosi & reaksi', 'C'],
    ['Circle & Backup', 'RAW_Film_Hari1', null],
  ]
  const bw = 250,
    gap = (w - 60 - steps.length * bw) / (steps.length - 1)
  const plan = (cx, cy, cam) => {
    const camPos = { M: [cx, cy + 44, -90], A: [cx + 56, cy + 34, -150], B: [cx - 56, cy + 34, -30], C: [cx + 20, cy + 40, -110] }[cam]
    return `${L(cx - 80, cy, cx + 80, cy, { stroke: R, sw: 2.5, dash: '6 5' })}${C(cx - 44, cy, 11, { fill: W, stroke: B, sw: 3 })}${C(cx + 44, cy, 11, { fill: W, stroke: B, sw: 3 })}${T(cx - 44, cy + 5, 'A', { size: 12, weight: 800, anchor: 'middle' })}${T(cx + 44, cy + 5, 'B', { size: 12, weight: 800, anchor: 'middle' })}${camTop(camPos[0], camPos[1], camPos[2], { scale: 0.62 })}`
  }
  const body = steps
    .map(([t, d, cam], i) => {
      const x = 30 + i * (bw + gap)
      const hl = i === 1
      return `${Rc(x, 22, bw, 322, { r: 16, fill: hl ? B : W, stroke: B, sw: 3 })}
${C(x + 34, 58, 20, { fill: hl ? W : B })}${T(x + 34, 59, String(i + 1), { size: 18, weight: 800, fill: hl ? B : W, anchor: 'middle', baseline: 'middle' })}
${T(x + 66, 66, t, { size: 21, weight: 800, fill: hl ? W : B })}
${T(x + 22, 106, d, { size: 15, weight: 600, fill: hl ? W : MUTE })}
${cam ? `${Rc(x + 18, 132, bw - 36, 150, { r: 10, fill: hl ? W : SCREEN })}${plan(x + bw / 2, 190, cam)}` : i === 0 ? `${Rc(x + 18, 132, bw - 36, 150, { r: 10, fill: SCREEN })}${C(x + 70, 190, 16, { stroke: B, sw: 3 })}${[0, 1, 2, 3, 4, 5, 6, 7].map((k) => L(x + 70 + Math.cos(k * 0.785) * 22, 190 + Math.sin(k * 0.785) * 22, x + 70 + Math.cos(k * 0.785) * 30, 190 + Math.sin(k * 0.785) * 30, { sw: 3 })).join('')}${Rc(x + 140, 150, 20, 90, { r: 4, fill: W, stroke: B, sw: 3 })}${T(x + bw / 2, 270, 'cahaya + reflektor', { size: 14, weight: 700, anchor: 'middle' })}` : `${Rc(x + 18, 132, bw - 36, 150, { r: 10, fill: SCREEN })}${folderIco(x + bw / 2 - 23, 160, true)}${C(x + bw / 2, 236, 20, { stroke: R, sw: 3.5 })}${T(x + bw / 2, 243, '3', { size: 20, weight: 800, fill: R, anchor: 'middle' })}`}
${T(x + bw / 2, 318, ['± 20 menit', 'Slate Clap wajib', 'garis 180° sama', 'sisi yang sama', 'eye-level', 'sebelum pulang'][i], { size: 15, weight: 800, anchor: 'middle', fill: hl ? W : R })}
${i < steps.length - 1 ? L(x + bw + 6, 183, x + bw + gap - 6, 183, { arrow: true, sw: 3 }) : ''}`
    })
    .join('')
  return svg(w, h, body)
}

// ======================= S2-08 =======================
export function continuityH2(w = 761, h = 622) {
  const fw = 334,
    fh = 188,
    fy = 78
  const fr = (fx, label, today) => `${Rc(fx, fy, fw, fh, { r: 6, fill: SCREEN, stroke: B, sw: 3 })}${bust(fx + 167, fy + 44, 0.95)}
${P(`M${fx + 108} ${fy + 120} L${fx + 132} ${fy + 182}`, { stroke: B, sw: 8 })}
${Rc(fx + 158, fy + 118, 18, 26, { r: 3, fill: R })}
${today ? `${P(`M${fx + 140} ${fy + 50} C${fx + 150} ${fy + 30} ${fx + 196} ${fy + 30} ${fx + 204} ${fy + 52}`, { stroke: R, sw: 5 })}${C(fx + 172, fy + 44, 46, { stroke: R, sw: 3, dash: '7 5' })}` : ''}
${pill(fx + 12, fy + 26, label, { size: 14, anchor: 'start', fill: today ? R : B })}`
  const rows = [
    ['Seragam', 'Dasi & badge sama', '✓ sesuai'],
    ['Properti', 'Tas di bahu kanan', '✓ sesuai'],
    ['Rambut', 'Poni berubah arah', '✗ rapikan'],
    ['Pickup', 'OTS B take kurang', '✗ ambil ulang'],
  ]
  const ty = 330
  const body = `${head('DAILIES & CONTINUITY • HARI 1 vs HARI 2')}
${fr(32, 'FOTO CONTINUITY H1', false)}${fr(w - 32 - fw, 'HARI 2 • CEK', true)}
${T(32 + fw / 2, fy + fh + 30, 'acuan dari HP Continuity', { size: 16, weight: 800, anchor: 'middle' })}${T(w - 32 - fw / 2, fy + fh + 30, '✗ rambut berubah', { size: 16, weight: 800, anchor: 'middle', fill: R })}
${Rc(32, ty, w - 64, 44, { r: 10, fill: B })}${T(52, ty + 28, 'CEK', { size: 15, weight: 800, fill: W, ls: 1 })}${T(170, ty + 28, 'DETAIL', { size: 15, weight: 800, fill: W, ls: 1 })}${T(480, ty + 28, 'STATUS', { size: 15, weight: 800, fill: W, ls: 1 })}
${rows.map(([a, b, c], i) => `${Rc(32, ty + 50 + i * 54, w - 64, 48, { r: 8, fill: i % 2 ? W : PANEL, stroke: LB2, sw: 1.5 })}${bold(52, ty + 81 + i * 54, a, { size: 17 })}${T(170, ty + 81 + i * 54, b, { size: 16, weight: 600, fill: INK })}${T(480, ty + 81 + i * 54, c, { size: 16, weight: 800, fill: c[0] === '✓' ? B : R })}`).join('')}`
  return svg(w, h, body)
}

export function reactionTimeline(w = 1712, h = 366) {
  const x0 = 170,
    x1 = w - 50,
    xs = (t) => x0 + (x1 - x0) * t
  const body = `${T(32, 40, 'TIMELINE ADEGAN KLIMAKS • REACTION SHOT + L-CUT', { size: 20, weight: 800, ls: 1 })}${pill(x1, 34, '50% emosi lahir dari reaksi', { size: 15, anchor: 'end', fill: R })}
${track(40, 82, 'V1', 64, false)}${track(40, 176, 'A1', 50)}${track(40, 250, 'A2', 50)}
${Rc(x0, 82, x1 - x0, 64, { r: 8, fill: SCREEN })}${Rc(x0, 176, x1 - x0, 50, { r: 8, fill: SCREEN })}${Rc(x0, 250, x1 - x0, 50, { r: 8, fill: SCREEN })}
${clip(xs(0), 82, xs(0.36) - xs(0), 64, 'MCU A • bicara', { size: 17 })}
${clip(xs(0.36), 82, xs(0.64) - xs(0.36), 64, 'CU B • REACTION diam 5–8 dtk', { fill: R, stroke: R, color: W, size: 17 })}
${clip(xs(0.64), 82, xs(1) - xs(0.64), 64, 'MCU B • menjawab', { size: 17 })}
${Rc(xs(0), 176, xs(0.52) - xs(0), 50, { r: 6, fill: LB, stroke: B, sw: 2.5 })}${wave(xs(0) + 8, 201, xs(0.52) - xs(0) - 16, 36, { seed: 31, step: 8 })}
${Rc(xs(0.64), 250, xs(1) - xs(0.64), 50, { r: 6, fill: LB, stroke: B, sw: 2.5 })}${wave(xs(0.64) + 8, 275, xs(1) - xs(0.64) - 16, 36, { seed: 12, step: 8 })}
${L(xs(0.36), 66, xs(0.36), 312, { stroke: R, sw: 3, dash: '6 5' })}${L(xs(0.52), 160, xs(0.52), 312, { stroke: B, sw: 2, dash: '4 5' })}
${L(xs(0.36), 168, xs(0.52), 168, { stroke: R, sw: 3, arrow: 'red', start: true })}${T((xs(0.36) + xs(0.52)) / 2, 160, 'suara A berlanjut', { size: 14, weight: 800, fill: R, anchor: 'middle' })}
${T(xs(0.36) + 8, 340, 'L-Cut: gambar pindah ke wajah B yang mendengarkan, suara A masih berjalan', { size: 16, weight: 800 })}`
  return svg(w, h, body)
}

export function insertMini(kind, dark = false) {
  const w = 278,
    h = 170
  const c = dark ? W : B
  const f = dark ? B : W
  let body = ''
  if (kind === 'tangan') body = coverMini('INSERT', dark).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')
  else if (kind === 'jam')
    body = `${C(139, 85, 66, { fill: f, stroke: c, sw: 5 })}${Array.from({ length: 12 }, (_, i) => {
      const a = (i * Math.PI) / 6
      return L(139 + Math.cos(a) * 52, 85 + Math.sin(a) * 52, 139 + Math.cos(a) * 60, 85 + Math.sin(a) * 60, { stroke: c, sw: i % 3 ? 2 : 4 })
    }).join('')}${L(139, 85, 139, 40, { stroke: c, sw: 5 })}${L(139, 85, 176, 98, { stroke: c, sw: 4 })}${L(139, 85, 112, 130, { stroke: R, sw: 2.5 })}${C(139, 85, 6, { fill: R })}`
  else if (kind === 'langkah')
    body = `${L(0, 150, w, 150, { stroke: c, sw: 3 })}${G(`<path d="M0 0 C0 -22 14 -34 34 -34 L56 -34 C70 -34 74 -22 96 -16 C112 -12 116 0 110 6 L0 6 Z" fill="${f}" stroke="${c}" stroke-width="4"/>`, 'translate(40 144)')}${G(`<path d="M0 0 C0 -22 14 -34 34 -34 L56 -34 C70 -34 74 -22 96 -16 C112 -12 116 0 110 6 L0 6 Z" fill="${f}" stroke="${c}" stroke-width="4"/>`, 'translate(150 96) rotate(-14)')}${P('M148 130 Q170 140 200 132 M150 116 Q176 124 212 114', { stroke: c, sw: 2.5, dash: '3 6' })}`
  else if (kind === 'pintu')
    body = `${Rc(70, 10, 150, 160, { fill: f, stroke: c, sw: 4 })}${Rc(86, 26, 118, 54, { stroke: c, sw: 2.5 })}${C(190, 104, 9, { fill: c })}${Rc(150, 98, 44, 12, { r: 6, fill: c })}${P('M226 30 L262 18 M226 70 L268 70 M226 110 L262 122', { stroke: c, sw: 3, dash: '3 6' })}`
  else body = `${P('M139 60 C110 46 70 44 34 52 L34 150 C70 142 110 144 139 158 Z', { fill: f, stroke: c, sw: 4 })}${P('M139 60 C168 46 208 44 244 52 L244 150 C208 142 168 144 139 158 Z', { fill: f, stroke: c, sw: 4 })}${P('M54 74 H118 M54 94 H118 M54 114 H110 M160 74 H224 M160 94 H224', { stroke: c, sw: 2.5, opacity: 0.6 })}${P('M210 30 C230 12 262 22 262 46', { stroke: R, sw: 4 })}${P('M256 36 L263 48 L272 38', { stroke: R, sw: 4 })}`
  return svg(w, h, body)
}

export function wildFoleyBoard(w = 1046, h = 622) {
  const items = [
    ['Langkah sepatu di koridor', [0.12, 0.3, 0.48, 0.66, 0.84]],
    ['Gagang pintu diputar + ditutup', [0.2, 0.62]],
    ['Kertas diremas', [0.15, 0.25, 0.35, 0.45, 0.55]],
    ['Kursi digeser', [0.3]],
    ['Bel / suasana sekolah', []],
    ['ROOM TONE 30 detik', null],
  ]
  const x0 = 330,
    ww = 330
  const body = `${head('WILD FOLEY • REKAM TANPA DIALOG')}
${items
  .map(([n, sp], i) => {
    const y = 104 + i * 74
    const env = sp === null ? () => 0.08 : sp.length ? (t) => (sp.some((s) => Math.abs(t - s) < 0.03) ? 1 : 0.06) : (t) => 0.35 + 0.15 * Math.sin(t * 20)
    return `${Rc(32, y - 30, 640, 60, { r: 10, fill: i === 5 ? '#FDECEC' : PANEL, stroke: LB2, sw: 1.5 })}${T(52, y + 6, n, { size: 17, weight: 800, fill: i === 5 ? R : B })}${wave(x0, y, ww, 44, { seed: 40 + i, step: 6, fill: i === 5 ? R : B, env })}`
  })
  .join('')}
${Rc(706, 74, 308, 300, { r: 14, fill: W, stroke: B, sw: 3 })}
${Rc(760, 110, 120, 200, { fill: SCREEN, stroke: B, sw: 3 })}${C(860, 214, 8, { fill: B })}${Rc(828, 208, 40, 12, { r: 6, fill: B })}
${G(`<rect x="-36" y="-14" width="72" height="28" rx="14" fill="${W}" stroke="${B}" stroke-width="4"/><rect x="36" y="-7" width="64" height="14" rx="5" fill="${B}"/>`, 'translate(930 200) rotate(-12)')}
${L(872, 236, 898, 214, { sw: 2.5, arrow: true, start: true })}${T(902, 258, '15–20 cm', { size: 17, weight: 800 })}
${T(860, 350, 'mic dekat sumber bunyi', { size: 16, weight: 800, anchor: 'middle' })}
${Rc(706, 396, 308, 158, { r: 14, fill: B })}
${folderIco(728, 418, false)}${T(786, 444, 'Film_H1 + H2', { size: 20, weight: 800, fill: W })}
${T(728, 494, '100% bahan lengkap', { size: 17, weight: 700, fill: W })}${T(728, 526, '→ langsung Lab M09', { size: 17, weight: 800, fill: W })}`
  return svg(w, h, body)
}

// ======================= S2-09 =======================
export function syncClapTracks(w = 1712, h = 366) {
  const half = (x0, aligned) => {
    const ww = 640
    const sp1 = 0.3,
      sp2 = aligned ? 0.3 : 0.44
    return `${track(x0, 84, 'V1', 40, false)}${clip(x0 + 104, 84, ww, 40, 'Video kamera (Master)', { size: 15 })}
${track(x0, 140, 'A1', 50)}${Rc(x0 + 104, 140, ww, 50, { r: 6, fill: aligned ? SCREEN : LB, stroke: aligned ? LB2 : B, sw: 2 })}${wave(x0 + 112, 165, ww - 16, 40, { seed: 3, step: 7, fill: aligned ? LB2 : MUTE, env: (t) => (Math.abs(t - sp1) < 0.012 ? 1 : 0.4), spikes: [sp1] })}
${track(x0, 206, 'A2', 50)}${Rc(x0 + 104, 206, ww, 50, { r: 6, fill: LB, stroke: B, sw: 2.5 })}${wave(x0 + 112, 231, ww - 16, 40, { seed: 9, step: 7, env: (t) => (Math.abs(t - sp2) < 0.012 ? 1 : 0.22), spikes: [sp2] })}
${L(x0 + 112 + (ww - 16) * sp1, 76, x0 + 112 + (ww - 16) * sp1, 266, { stroke: R, sw: 2.5, dash: '5 5' })}
${aligned ? '' : L(x0 + 112 + (ww - 16) * sp2, 196, x0 + 112 + (ww - 16) * sp2, 266, { stroke: R, sw: 2.5, dash: '5 5' })}
${aligned ? '' : T(x0 + 112 + (ww - 16) * 0.37, 290, 'puncak clap belum sejajar', { size: 15, weight: 800, fill: R, anchor: 'middle' })}`
  }
  const body = `${T(32, 40, 'SEBELUM', { size: 20, weight: 800, ls: 1 })}${T(900, 40, 'SESUDAH • KLIK KANAN › SYNCHRONIZE › AUDIO', { size: 20, weight: 800, ls: 1 })}
${half(32, false)}${half(900, true)}
${L(818, 170, 880, 170, { arrow: true, sw: 4 })}
${T(900 + 104, 300, 'A1 audio kamera: Mute / hapus', { size: 15, weight: 800, fill: MUTE })}${keycap(1396, 278, 'Ctrl + L', { size: 16, h: 36 })}${T(1516, 302, 'Link video + audio bersih', { size: 15, weight: 800 })}
${small(32, 340, 'A2 = audio bersih HP kedua (mic dekat aktor) • simpan di bin 01_Synced_Scenes', { size: 15 })}`
  return svg(w, h, body)
}

export function cuttingOnAction(w = 761, h = 622) {
  const fw = 320,
    fh = 180,
    fy = 84
  const arcPts = (x, y) => `M${x} ${y} C${x + 30} ${y - 70} ${x + 110} ${y - 90} ${x + 170} ${y - 60}`
  const body = `${head('CUTTING ON ACTION • MS → CU')}
${Rc(32, fy, fw, fh, { r: 6, fill: SCREEN, stroke: B, sw: 3 })}${bust(32 + 120, fy + 40, 0.9)}${Rc(32 + 186, fy + 92, 64, 42, { r: 4, fill: W, stroke: B, sw: 3 })}${P(`M${32 + 196} ${fy + 92} C${32 + 210} ${fy + 50} ${32 + 250} ${fy + 40} ${32 + 280} ${fy + 52}`, { stroke: R, sw: 3, dash: '5 5', arrow: 'red' })}
${pill(44, fy + 24, 'MS • buku mulai diangkat', { size: 14, anchor: 'start' })}
${Rc(w - 32 - fw, fy, fw, fh, { r: 6, fill: SCREEN, stroke: B, sw: 3 })}${G(`<rect x="-50" y="-34" width="100" height="68" rx="4" fill="${W}" stroke="${B}" stroke-width="4"/><path d="M-36 -14 H30 M-36 4 H36 M-36 20 H14" stroke="${B}" stroke-width="3"/>`, `translate(${w - 32 - fw / 2} ${fy + 92}) rotate(-12)`)}${P(`M${w - 32 - fw + 40} ${fy + 160} C${w - 32 - fw + 70} ${fy + 120} ${w - 32 - fw + 90} ${fy + 110} ${w - 32 - fw + 106} ${fy + 120}`, { stroke: R, sw: 3, dash: '5 5', arrow: 'red' })}
${pill(w - 32 - fw + 12, fy + 24, 'CU • gerakan diselesaikan', { size: 14, anchor: 'start' })}
${L(32 + fw + 8, fy + fh / 2, w - 32 - fw - 8, fy + fh / 2, { arrow: true, sw: 4 })}
${T(32, 330, 'TIMELINE', { size: 16, weight: 800, ls: 1 })}
${clip(32, 356, 340, 56, 'MS', { size: 18 })}${clip(372, 356, 357, 56, 'CU', { fill: B, color: W, size: 18 })}
${P(arcPts(220, 404), { stroke: R, sw: 4 })}${C(372, 352, 9, { fill: R })}
${L(372, 334, 372, 430, { stroke: R, sw: 3 })}${T(380, 450, 'potong DI TENGAH gerakan', { size: 17, weight: 800, fill: R })}
${Rc(32, 486, w - 64, 104, { r: 14, fill: PANEL, stroke: LB2, sw: 2 })}
${T(56, 524, '✓ mata penonton mengikuti gerakan → potongan tak terasa', { size: 17, weight: 800 })}
${T(56, 562, '✗ potong sebelum/sesudah gerakan → terasa loncat (jump)', { size: 17, weight: 800, fill: R })}`
  return svg(w, h, body)
}

export function jlCut(w = 1712, h = 366) {
  const half = (x0, kind) => {
    const ww = 700,
      cut = 0.5,
      ac = kind === 'J' ? 0.36 : 0.64
    const xs = (t) => x0 + 110 + ww * t
    return `${T(x0, 44, kind === 'J' ? 'J-CUT • AUDIO DULUAN' : 'L-CUT • AUDIO BERLANJUT', { size: 20, weight: 800, ls: 1, fill: kind === 'J' ? B : R })}
${track(x0, 80, 'V1', 54, false)}${track(x0, 150, 'A1', 54)}
${clip(xs(0), 80, xs(cut) - xs(0), 54, 'Shot A', { size: 16 })}${clip(xs(cut), 80, xs(1) - xs(cut), 54, 'Shot B', { size: 16, fill: B, color: W })}
${Rc(xs(0), 150, xs(ac) - xs(0), 54, { r: 6, fill: LB, stroke: B, sw: 2.5 })}${wave(xs(0) + 8, 177, xs(ac) - xs(0) - 16, 38, { seed: 4, step: 7 })}
${Rc(xs(ac), 150, xs(1) - xs(ac), 54, { r: 6, fill: B, stroke: B, sw: 2.5 })}${wave(xs(ac) + 8, 177, xs(1) - xs(ac) - 16, 38, { seed: 7, step: 7, fill: W })}
${P(kind === 'J' ? `M${xs(cut)} 72 L${xs(cut)} 142 L${xs(ac)} 142 L${xs(ac)} 212` : `M${xs(cut)} 72 L${xs(cut)} 142 L${xs(ac)} 142 L${xs(ac)} 212`, { stroke: R, sw: 4 })}
${T(xs(0.5), 252, kind === 'J' ? 'suara Shot B masuk 0,5–1 dtk sebelum gambarnya' : 'gambar pindah ke Reaction Shot, suara A masih jalan', { size: 16, weight: 800, anchor: 'middle' })}`
  }
  const body = `${half(32, 'J')}${half(892, 'L')}
${L(866, 30, 866, 300, { stroke: LB2, sw: 2 })}
${keycap(560, 296, 'Alt', { size: 18, h: 40, w: 64 })}${T(640, 322, '+ geser ujung klip audio/video (tanpa menggeser pasangannya)', { size: 16, weight: 800 })}`
  return svg(w, h, body)
}

export function fineCutBar(w = 1046, h = 622) {
  const bins = ['01_Synced_Scenes', 'Scene_01 • Setup', 'Scene_02 • Konflik', 'Scene_03 • Klimaks', 'Insert_Shots', 'Audio_Foley']
  const x0 = 380,
    x1 = w - 48,
    xs = (t) => x0 + ((x1 - x0) * t) / 240
  const bars = [
    ['ASSEMBLY', 222, LB2, B],
    ['ROUGH CUT', 200, LB, B],
    ['FINE CUT', 182, B, W],
  ]
  const body = `${head('PROJECT BINS & DURASI FINE CUT')}
${Rc(32, 74, 316, 480, { r: 14, fill: PANEL, stroke: LB2, sw: 2.5 })}
${T(52, 112, 'Bins (sortir Circle Take)', { size: 16, weight: 800, fill: MUTE })}
${bins.map((b, i) => `${folderIco(52, 134 + i * 66, i === 0)}${T(110, 160 + i * 66, b, { size: 16.5, weight: 800, fill: i === 0 ? R : B })}`).join('')}
${Rc(xs(165), 96, xs(195) - xs(165), 420, { fill: R, opacity: 0.1 })}${L(xs(165), 96, xs(165), 516, { stroke: R, sw: 2.5, dash: '6 5' })}${L(xs(195), 96, xs(195), 516, { stroke: R, sw: 2.5, dash: '6 5' })}
${T((xs(165) + xs(195)) / 2, 88, 'TARGET 2:45 – 3:15', { size: 15, weight: 800, fill: R, anchor: 'middle' })}
${[0, 60, 120, 180, 240].map((t) => `${L(xs(t), 520, xs(t), 530, { stroke: MUTE, sw: 2 })}${T(xs(t), 552, mmss(t), { size: 14, weight: 700, anchor: 'middle', fill: MUTE })}`).join('')}
${L(xs(0), 520, xs(240), 520, { stroke: LB2, sw: 2 })}
${bars
  .map(([n, d, fill, color], i) => {
    const y = 140 + i * 124
    return `${T(xs(0), y - 12, n, { size: 16, weight: 800, fill: i === 2 ? R : B, ls: 1 })}${Rc(xs(0), y, xs(d) - xs(0), 56, { r: 8, fill, stroke: B, sw: 2.5 })}${T(xs(d) - 12, y + 36, mmss(d), { size: 20, weight: 800, fill: color, anchor: 'end' })}`
  })
  .join('')}
${small(x0, 594, 'Pangkas jeda & take ganda sampai Fine Cut masuk jendela target.', { size: 15 })}`
  return svg(w, h, body)
}

// ======================= S2-10 =======================
export function fiveLayers(w = 1712, h = 366) {
  const x0 = 170,
    x1 = w - 200,
    xs = (t) => x0 + (x1 - x0) * t
  const rows = [
    ['A1', 'Dialog Aktor A', '−6 dB', [[0.05, 0.2], [0.42, 0.55], [0.78, 0.86]], B],
    ['A2', 'Dialog Aktor B', '−6 dB', [[0.22, 0.38], [0.58, 0.72]], B],
    ['A3', 'Wild Foley', '−14 dB', 'foley', B],
    ['A4', 'Ambience / Room Tone', '−26 dB', 'bed', MUTE],
    ['A5', 'Music Scoring', '−24 dB*', 'music', R],
  ]
  const body = rows
    .map(([k, n, db, seg, col], i) => {
      const y = 14 + i * 70
      let lane = Rc(x0, y, x1 - x0, 56, { r: 8, fill: SCREEN })
      if (Array.isArray(seg)) lane += seg.map(([a, b], j) => `${Rc(xs(a), y + 4, xs(b) - xs(a), 48, { r: 6, fill: LB, stroke: B, sw: 2 })}${wave(xs(a) + 6, y + 28, xs(b) - xs(a) - 12, 34, { seed: i * 10 + j, step: 7 })}`).join('')
      else if (seg === 'foley') lane += [0.1, 0.16, 0.3, 0.47, 0.64, 0.7, 0.9].map((t) => `${Rc(xs(t), y + 8, 30, 40, { r: 5, fill: B })}`).join('')
      else if (seg === 'bed') lane += `${Rc(xs(0), y + 4, xs(1) - xs(0), 48, { r: 6, fill: LB })}${wave(xs(0) + 6, y + 28, xs(1) - xs(0) - 12, 10, { seed: 2, step: 7, fill: MUTE })}`
      else lane += `${Rc(xs(0.28), y + 4, xs(1) - xs(0.28), 48, { r: 6, fill: '#FDECEC', stroke: R, sw: 2 })}${wave(xs(0.28) + 6, y + 28, xs(0.64) - xs(0.28) - 12, 30, { seed: 5, step: 7, fill: R, env: (t) => 0.4 + 0.4 * t })}${wave(xs(0.76) + 6, y + 28, xs(1) - xs(0.76) - 12, 34, { seed: 6, step: 7, fill: R })}`
      return `${track(40, y + 7, k)}${lane}${T(x1 + 16, y + 26, db, { size: 18, weight: 800, fill: col })}${T(x1 + 16, y + 48, n, { size: 14, weight: 700, fill: MUTE })}`
    })
    .join('')
  return svg(w, h, `${body}${T(xs(0.7), 14 + 4 * 70 + 34, 'HENING 2 dtk', { size: 14, weight: 800, fill: R, anchor: 'middle' })}`)
}

export function crossfadeFix(w = 761, h = 622) {
  const row = (y, fixed) => {
    const a0 = 60,
      a1 = w / 2 + (fixed ? 50 : 0),
      b0 = w / 2 - (fixed ? 50 : 0),
      b1 = w - 60
    return `${Rc(a0, y, a1 - a0, 90, { r: 8, fill: LB, stroke: B, sw: 2.5 })}${wave(a0 + 8, y + 45, a1 - a0 - 16, 70, { seed: 3, step: 7, env: (t) => (fixed && t > 0.86 ? (1 - t) * 6 : 0.9) })}
${Rc(b0, y, b1 - b0, 90, { r: 8, fill: fixed ? 'rgba(23,59,240,.15)' : LB, stroke: B, sw: 2.5 })}${wave(b0 + 8, y + 45, b1 - b0 - 16, 70, { seed: 8, step: 7, env: (t) => (fixed && t < 0.14 ? t * 6 : 0.9) })}
${fixed ? `${P(`M${b0} ${y} L${a1} ${y + 90} M${b0} ${y + 90} L${a1} ${y}`, { stroke: R, sw: 3 })}${Rc(b0, y - 26, a1 - b0, 20, { r: 5, fill: R })}${T(w / 2, y - 11, '4–6 frame', { size: 13, weight: 800, fill: W, anchor: 'middle' })}` : `${L(w / 2, y - 14, w / 2, y + 104, { stroke: R, sw: 4 })}${P(`M${w / 2 - 14} ${y + 45} l8 -36 l8 64 l8 -40`, { stroke: R, sw: 4 })}${T(w / 2 + 14, y - 18, 'klik!', { size: 20, weight: 800, fill: R })}`}`
  }
  const body = `${head('SAMBUNGAN DIALOG A1–A2')}
${T(40, 112, '✗ TANPA CROSSFADE', { size: 17, weight: 800, fill: R })}${row(136, false)}
${T(40, 298, '✓ CONSTANT POWER', { size: 17, weight: 800 })}${row(330, true)}
${keycap(40, 468, 'Ctrl', { size: 18, h: 42, w: 70 })}${T(118, 496, '+', { size: 22, weight: 800 })}${keycap(140, 468, 'Shift', { size: 18, h: 42, w: 80 })}${T(228, 496, '+', { size: 22, weight: 800 })}${keycap(250, 468, 'D', { size: 18, h: 42, w: 46 })}
${T(320, 496, 'blok sambungan klip audio', { size: 16, weight: 800 })}
${small(40, 566, 'G → puncak dialog −6 dB • DeNoise 20–30% • nol bunyi "tek"', { size: 15 })}`
  return svg(w, h, body)
}

export function foleySync(w = 1046, h = 622) {
  const n = 8,
    fx = 40,
    fw = (w - 80) / n
  const footY = [56, 34, 22, 38, 66, 66, 44, 26]
  const land = [4, 5]
  const body = `${head('SINKRON FOLEY KE FRAME AKSI (A3)')}
${Array.from({ length: n }, (_, i) => {
  const x = fx + i * fw
  const isLand = land.includes(i)
  return `${Rc(x + 4, 80, fw - 8, 140, { r: 4, fill: isLand ? '#FDECEC' : SCREEN, stroke: isLand ? R : B, sw: 2.5 })}${L(x + 10, 206, x + fw - 10, 206, { stroke: LB2, sw: 2 })}${G(`<path d="M0 0 C0 -14 9 -22 22 -22 L36 -22 C45 -22 48 -14 62 -10 C72 -8 75 0 71 4 L0 4 Z" fill="${isLand ? R : W}" stroke="${isLand ? R : B}" stroke-width="3"/>`, `translate(${x + 24} ${80 + footY[i] + 60})`)}${T(x + fw / 2, 244, `f${i + 1}`, { size: 13, weight: 800, anchor: 'middle', fill: isLand ? R : MUTE })}`
}).join('')}
${track(40, 286, 'A3', 64)}${Rc(140, 286, w - 180, 64, { r: 8, fill: SCREEN })}
${land.map((i) => `${L(fx + i * fw + fw / 2, 220, fx + i * fw + fw / 2, 360, { stroke: R, sw: 2.5, dash: '5 5' })}`).join('')}
${Rc(fx + 4 * fw + fw / 2 - 6, 290, 80, 56, { r: 6, fill: LB, stroke: B, sw: 2 })}${wave(fx + 4 * fw + fw / 2, 318, 70, 50, { seed: 5, step: 5, env: (t) => (t < 0.15 ? 1 : 0.5 - t * 0.4) })}
${T(fx + 4 * fw + fw / 2 + 90, 324, '← puncak waveform = frame kaki mendarat', { size: 15, weight: 800, fill: R })}
${track(40, 372, 'A4', 50)}${Rc(140, 372, w - 180, 50, { r: 8, fill: LB })}${wave(148, 397, w - 480, 10, { seed: 2, step: 7, fill: MUTE })}${T(w - 52, 403, 'Room Tone / Ambience −26 dB', { size: 15, weight: 800, anchor: 'end', fill: MUTE })}
${Rc(40, 452, w - 80, 128, { r: 14, fill: PANEL, stroke: LB2, sw: 2 })}
${T(64, 492, 'A3 Foley −14 dB: langkah, pintu, kertas, kursi', { size: 18, weight: 800 })}
${T(64, 524, 'Geser klip per frame (← →) sampai puncak bunyi tepat di frame aksi.', { size: 16, weight: 600, fill: INK })}
${T(64, 556, 'A4 dibentang sepanjang adegan agar latar suara tidak putus.', { size: 16, weight: 600, fill: INK })}`
  return svg(w, h, body)
}

export function emotionScore(w = 1712, h = 366) {
  const x0 = 70,
    x1 = w - 60,
    xs = (t) => x0 + ((x1 - x0) * t) / 180
  const yOf = (db) => 110 + ((-db - 6) / 34) * 170 // −6 dB → 110 … −40 → 280
  const pts = [
    [0, -40],
    [44, -40],
    [52, -24],
    [100, -24],
    [118, -18],
    [128, -16],
    [130, -40],
    [133, -40],
    [135, -10],
    [170, -10],
    [180, -40],
  ]
  const path = 'M' + pts.map(([t, d]) => `${xs(t).toFixed(1)} ${yOf(d).toFixed(1)}`).join(' L')
  const body = `${T(x0, 36, 'LEVEL MUSIK SCORING (A5) MENGIKUTI KURVA EMOSI 3 BABAK', { size: 20, weight: 800, ls: 1 })}
${Rc(xs(0), 66, xs(45) - xs(0), 230, { fill: SCREEN })}${Rc(xs(45), 66, xs(135) - xs(45), 230, { fill: LB, opacity: 0.6 })}${Rc(xs(135), 66, xs(180) - xs(135), 230, { fill: '#FDECEC' })}
${T(xs(22.5), 88, 'BABAK 1', { size: 15, weight: 800, anchor: 'middle', fill: MUTE })}${T(xs(90), 88, 'BABAK 2 • KONFLIK', { size: 15, weight: 800, anchor: 'middle', fill: MUTE })}${T(xs(157.5), 88, 'BABAK 3', { size: 15, weight: 800, anchor: 'middle', fill: R })}
${[-10, -24, -40].map((d) => `${L(xs(0), yOf(d), xs(180), yOf(d), { stroke: LB2, sw: 1.5, dash: '3 6' })}${T(xs(0) - 8, yOf(d) + 5, d === -40 ? 'off' : `${d} dB`, { size: 13, weight: 800, anchor: 'end', fill: MUTE })}`).join('')}
<path d="${path} L${xs(180)} 296 L${xs(0)} 296 Z" fill="${R}" opacity=".1"/>
${P(path, { stroke: R, sw: 4.5 })}
${pts.slice(1, -1).map(([t, d]) => key(xs(t), yOf(d), undefined, { s: 9, fill: R })).join('')}
${T(xs(22), yOf(-40) - 14, 'tanpa musik: ambience + foley', { size: 15, weight: 800, anchor: 'middle' })}
${T(xs(76), yOf(-24) - 14, 'musik halus, ducking −24 dB di bawah dialog', { size: 15, weight: 800, anchor: 'middle' })}
${Rc(xs(128), 66, xs(135) - xs(128), 230, { fill: INK, opacity: 0.08 })}${T(xs(131.5), 318, 'HENING 2 dtk', { size: 15, weight: 800, anchor: 'middle', fill: R })}
${T(xs(152), yOf(-10) - 14, 'musik mengembang hangat', { size: 15, weight: 800, anchor: 'middle', fill: R })}
${[0, 45, 90, 135, 180].map((t) => T(xs(t), 350, mmss(t), { size: 14, weight: 700, anchor: 'middle', fill: MUTE })).join('')}`
  return svg(w, h, body)
}

// ======================= S2-11 =======================
export function scopesPanel(w = 1046, h = 622) {
  const fr = (x, label, warm) => `${Rc(x, 84, 300, 168, { r: 6, fill: warm ? '#FFF3E8' : '#E6ECF8', stroke: B, sw: 3 })}${profile(x + 150, 110, 0.95, label === 'OTS A' ? 1 : -1)}${pill(x + 10, 106, label, { size: 14, anchor: 'start' })}`
  const wx = 40,
    wy = 300,
    ww = 520,
    wh = 260
  const ire = (v) => wy + wh - (v / 100) * wh
  const vx = 830,
    vy = 432,
    vr = 128
  const skin = (123 * Math.PI) / 180
  const r = (seed) => {
    let s = seed
    return () => ((s = (s * 9301 + 49297) % 233280) / 233280)
  }
  const rnd = r(7)
  const dots = (cx, cy, fill) => Array.from({ length: 28 }, () => C(cx + (rnd() - 0.5) * 30, cy + (rnd() - 0.5) * 30, 3, { fill })).join('')
  const sx = vx + Math.cos(skin) * vr * 0.45,
    sy = vy - Math.sin(skin) * vr * 0.45
  const body = `${head('LUMETRI SCOPES • COMPARISON VIEW')}
${fr(40, 'OTS A', false)}${fr(360, 'OTS B', true)}${T(704, 160, '↔ samakan', { size: 18, weight: 800 })}${T(704, 186, 'terang & kulit', { size: 15, weight: 700, fill: MUTE })}
${Rc(wx, wy, ww, wh, { fill: INK })}
${[0, 20, 40, 60, 80, 100].map((v) => `${L(wx, ire(v), wx + ww, ire(v), { stroke: '#334155', sw: 1 })}${T(wx - 6, ire(v) + 5, String(v), { size: 12, weight: 700, fill: MUTE, anchor: 'end' })}`).join('')}
${Array.from({ length: 70 }, (_, i) => {
  const x = wx + 8 + i * 7.3
  const top = 30 + 34 * Math.sin(i / 6) + (i > 24 && i < 44 ? 26 : 0)
  return L(x, ire(8 + (i % 5)), x, ire(top), { stroke: '#8EA2FF', sw: 2, opacity: 0.55 })
}).join('')}
${L(wx, ire(80), wx + ww, ire(80), { stroke: R, sw: 3, dash: '8 5' })}${T(wx + ww - 8, ire(80) - 8, 'kulit ≤ 80 IRE', { size: 14, weight: 800, fill: '#FF8A80', anchor: 'end' })}
${L(wx, ire(0) - 2, wx + ww, ire(0) - 2, { stroke: '#FF8A80', sw: 2 })}${T(wx + 8, ire(0) - 10, 'hitam jangan terpotong habis', { size: 13, weight: 800, fill: '#FF8A80' })}
${T(wx, wy + wh + 30, 'WAVEFORM (LUMA, 0–100 IRE)', { size: 15, weight: 800 })}
${C(vx, vy, vr, { fill: INK })}${C(vx, vy, vr * 0.75, { stroke: '#334155', sw: 1 })}${L(vx - vr, vy, vx + vr, vy, { stroke: '#334155', sw: 1 })}${L(vx, vy - vr, vx, vy + vr, { stroke: '#334155', sw: 1 })}
${L(vx, vy, vx + Math.cos(skin) * vr, vy - Math.sin(skin) * vr, { stroke: '#FFB4A2', sw: 3 })}
${dots(sx, sy, '#8EA2FF')}${dots(sx + 8, sy + 6, '#FF8A80')}
${[['R', 103], ['Yl', 167], ['G', 241], ['Cy', 283], ['B', 347], ['Mg', 61]].map(([t, a]) => T(vx + Math.cos((a * Math.PI) / 180) * (vr - 16), vy - Math.sin((a * Math.PI) / 180) * (vr - 16) + 5, t, { size: 12, weight: 800, fill: MUTE, anchor: 'middle' })).join('')}
${T(vx, vy + vr + 30, 'VECTORSCOPE • SKIN TONE LINE', { size: 15, weight: 800, anchor: 'middle' })}`
  return svg(w, h, body)
}

export function filmLook(w = 761, h = 622) {
  const gx = 40,
    gy = 90,
    gs = 300
  const body = `${head('FILM LOOK • ADJUSTMENT LAYER')}
${Rc(gx, gy, gs, gs, { fill: INK })}
${[1, 2, 3].map((i) => L(gx + (gs / 4) * i, gy, gx + (gs / 4) * i, gy + gs, { stroke: '#334155', sw: 1 }) + L(gx, gy + (gs / 4) * i, gx + gs, gy + (gs / 4) * i, { stroke: '#334155', sw: 1 })).join('')}
${L(gx, gy + gs, gx + gs, gy, { stroke: '#64748B', sw: 2, dash: '5 5' })}
${P(`M${gx} ${gy + gs} C${gx + 90} ${gy + gs - 40} ${gx + 120} ${gy + 200} ${gx + gs / 2} ${gy + gs / 2} C${gx + 180} ${gy + 100} ${gx + 220} ${gy + 30} ${gx + gs} ${gy + 6}`, { stroke: W, sw: 4 })}
${C(gx + 75, gy + 245, 7, { fill: R })}${C(gx + 225, gy + 56, 7, { fill: R })}
${T(gx, gy + gs + 30, 'RGB CURVES • S-CURVE TIPIS', { size: 15, weight: 800 })}
${small(gx, gy + gs + 56, 'bayangan sedikit dalam, highlight lembut', { size: 14 })}
<defs><radialGradient id="vig" cx="50%" cy="50%" r="62%"><stop offset="55%" stop-color="${INK}" stop-opacity="0"/><stop offset="100%" stop-color="${INK}" stop-opacity=".75"/></radialGradient></defs>
${Rc(370, 90, 351, 198, { r: 4, fill: '#FFF3E8', stroke: B, sw: 3 })}${bust(545, 120, 1)}${Rc(370, 90, 351, 198, { r: 4, fill: 'url(#vig)' })}
${T(370, 318, 'VIGNETTE −0.5 s.d. −0.8', { size: 15, weight: 800 })}${small(370, 344, 'mata penonton fokus ke tengah frame', { size: 14 })}
${pill(370, 382, 'Warm Drama', { size: 15, fill: R })}${pill(510, 382, 'Cool Thriller', { size: 15 })}
${Rc(40, 470, w - 80, 120, { r: 14, fill: PANEL, stroke: LB2, sw: 2 })}
${T(64, 508, 'Adjustment Layer di atas seluruh adegan film', { size: 18, weight: 800 })}
${T(64, 542, '✗ Jangan over-grading: warna wajah harus tetap manusiawi.', { size: 16, weight: 800, fill: R })}
${T(64, 570, 'Creative = rasa genre • Curves = kontras film', { size: 15, weight: 600, fill: INK })}`
  return svg(w, h, body)
}

export function rollingCredits(w = 1712, h = 366) {
  const x0 = 160,
    x1 = 900,
    xs = (t) => x0 + ((x1 - x0) * (t - 150)) / 40
  const body = `${T(32, 40, 'TIMELINE 2:30 – 3:10', { size: 20, weight: 800, ls: 1 })}
${[150, 160, 170, 180, 190].map((t) => `${L(xs(t), 66, xs(t), 76, { stroke: MUTE, sw: 2 })}${T(xs(t), 60, mmss(t), { size: 13, weight: 700, anchor: 'middle', fill: MUTE })}`).join('')}
${track(40, 92, 'V2', 54, false)}${track(40, 160, 'V1', 54, false)}${track(40, 228, 'A5', 54)}
${Rc(x0, 92, x1 - x0, 54, { r: 8, fill: SCREEN })}${Rc(x0, 160, x1 - x0, 54, { r: 8, fill: SCREEN })}${Rc(x0, 228, x1 - x0, 54, { r: 8, fill: SCREEN })}
${clip(xs(150), 160, xs(168) - xs(150), 54, 'Adegan penutup', { size: 15 })}${Rc(xs(165), 160, xs(168) - xs(165), 54, { fill: INK, opacity: 0.5 })}
${clip(xs(169), 92, xs(188) - xs(169), 54, 'END CREDITS (Roll) 15–20 dtk', { fill: B, color: W, size: 15 })}
${Rc(xs(150), 228, xs(188) - xs(150), 54, { r: 6, fill: '#FDECEC', stroke: R, sw: 2 })}${wave(xs(150) + 6, 255, xs(188) - xs(150) - 12, 34, { seed: 4, step: 7, fill: R, env: (t) => (t > 0.9 ? (1 - t) * 10 : 0.8) })}
${T(xs(166.5), 310, 'Fade to Black', { size: 15, weight: 800, anchor: 'middle' })}${T(xs(186), 310, 'musik fade out', { size: 15, weight: 800, anchor: 'middle', fill: R })}
${Rc(950, 30, 380, 300, { r: 6, fill: INK })}
${['SUTRADARA', 'Nama Siswa', 'DOP • KAMERA', 'Nama Siswa', 'SOUND • EDITOR', 'Nama Siswa', 'PEMERAN', 'Nama • Nama'].map((t, i) => T(1140, 84 + i * 30, t, { size: i % 2 ? 15 : 13, weight: i % 2 ? 600 : 800, fill: W, anchor: 'middle', opacity: i % 2 ? 0.85 : 1, ls: i % 2 ? 0 : 1.5 })).join('')}
${L(1300, 300, 1300, 70, { stroke: R, sw: 4, arrow: 'red' })}
${T(1140, 318, 'Terima kasih SMK Bina Bangsa', { size: 13, weight: 700, fill: W, anchor: 'middle', opacity: 0.8 })}
${Rc(1360, 30, 320, 300, { r: 12, fill: W, stroke: B, sw: 3 })}
${T(1380, 66, 'Essential Graphics', { size: 18, weight: 800 })}${small(1380, 90, 'klik area kosong panel', { size: 13 })}
${Rc(1380, 116, 28, 28, { r: 6, fill: B })}${P('M1386 130 l6 6 l12 -14', { stroke: W, sw: 3.5 })}${T(1420, 137, 'Roll', { size: 20, weight: 800 })}
${[['Pre-Roll', '1 dtk'], ['Post-Roll', '1 dtk'], ['Ease In/Out', 'halus']].map(([a, b], i) => `${T(1380, 192 + i * 44, a, { size: 16, weight: 700, fill: INK })}${Rc(1530, 170 + i * 44, 130, 32, { r: 6, fill: SCREEN, stroke: LB2, sw: 1.5 })}${T(1544, 192 + i * 44, b, { size: 15, weight: 800 })}`).join('')}
${pill(1520, 310, 'kredit bergulir otomatis', { size: 14, anchor: 'middle', fill: R })}`
  return svg(w, h, body)
}
