// Technical diagrams for Pra-STS decks s2-02 … s2-05 (Frame B practice panels).
// Each function returns an <svg> whose viewBox equals its panel size in px.
import { B, R, W, LB, LB2, INK, MUTE, svg, T, Rc, L, C, P, G, wave, pill, key } from './svg.mjs'

const head = (t, x = 32, y = 48) => T(x, y, t, { size: 20, weight: 800, ls: 1 })
const small = (x, y, t, o = {}) => T(x, y, t, { size: 16, weight: 600, fill: MUTE, ...o })
const bold = (x, y, t, o = {}) => T(x, y, t, { size: 18, weight: 800, ...o })
const PANEL = '#F7F8FF'
const SCREEN = '#F2F4FF'

// Front-facing bust (origin = top centre of the hair), ~124×136 at scale 1.
export const bust = (x, y, s = 1, o = {}) => {
  const { stroke = B, fill = W, hair = stroke, sw = 4 } = o
  return G(
    `<path d="M-62 120 C-62 62 62 62 62 120 Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw / s}"/><circle cx="0" cy="18" r="34" fill="${fill}" stroke="${stroke}" stroke-width="${sw / s}"/><path d="M-30 2 C-24 -20 26 -22 36 4 C26 -4 4 -6 -30 2 Z" fill="${hair}"/>`,
    `translate(${x} ${y}) scale(${s})`,
  )
}

// Keyboard key cap.
export const keycap = (x, y, k, o = {}) => {
  const { size = 22, h = 44, w = Math.max(h, k.length * size * 0.62 + 22), dark } = o
  const f = dark ? B : W,
    s = dark ? W : B
  return `${Rc(x + 3, y + 5, w, h, { r: 9, fill: s })}${Rc(x, y, w, h, { r: 9, fill: f, stroke: s, sw: 3 })}${T(x + w / 2, y + h / 2 + 1, k, { size, weight: 800, fill: s, anchor: 'middle', baseline: 'middle' })}`
}

const ruler = (x0, x1, y, secs, step, o = {}) => {
  let out = L(x0, y, x1, y, { sw: 2, stroke: LB2 })
  for (let t = 0; t <= secs; t += step) {
    const x = x0 + ((x1 - x0) * t) / secs
    out += L(x, y - 6, x, y + 6, { sw: 2, stroke: MUTE }) + T(x, y - 12, `0:${String(t).padStart(2, '0')}`, { size: 13, anchor: 'middle', weight: 700, fill: MUTE, ...o })
  }
  return out
}
const track = (x, y, name, o = {}) => `${Rc(x, y, 92, o.h || 42, { r: 6, fill: o.audio ? LB : B })}${T(x + 46, y + (o.h || 42) / 2 + 1, name, { size: 16, weight: 800, fill: o.audio ? B : W, anchor: 'middle', baseline: 'middle' })}`
const clip = (x, y, w, h, text, o = {}) => {
  const { fill = W, color = B, stroke = B, size = 15 } = o
  return `${Rc(x, y, w, h, { r: 6, fill, stroke, sw: 2.5 })}${text ? T(x + w / 2, y + h / 2 + 1, text, { size, weight: 800, fill: color, anchor: 'middle', baseline: 'middle' }) : ''}`
}

// ======================= S2-02 =======================
// Mini frames for the 5-shot B-roll sequence (cols layout, 278×170).
export function shotMini(kind, dark = false) {
  const w = 278,
    h = 170
  const c = dark ? W : B
  const f = dark ? B : W
  const o = { stroke: c, fill: f, hair: c }
  let body = ''
  if (kind === 'ECU') {
    body = `${P('M46 170 L66 104 H212 L232 170 Z', { fill: f, stroke: c, sw: 4 })}${Rc(56, 92, 166, 18, { r: 9, fill: f, stroke: c, sw: 4 })}
${C(140, 62, 22, { fill: f, stroke: c, sw: 4 })}${P('M126 54 L140 64 L152 50 M132 74 L146 66', { stroke: c, sw: 3 })}
${P('M150 24 L170 8 M128 22 L130 2 M108 28 L96 10', { stroke: c, sw: 3, dash: '2 7' })}
${P('M196 0 C200 18 214 30 238 30 L278 30 L278 0 Z', { fill: f, stroke: c, sw: 4 })}${P('M206 14 H250 M212 22 H258', { stroke: c, sw: 3 })}`
  } else if (kind === 'CU') {
    body = `${bust(139, 22, 1.08, o)}${P('M128 66 Q139 74 150 66', { stroke: c, sw: 3 })}${C(127, 50, 4, { fill: c })}${C(151, 50, 4, { fill: c })}`
  } else if (kind === 'WS') {
    body = `${L(0, 138, w, 138, { stroke: c, sw: 3 })}${Rc(150, 46, 104, 92, { fill: f, stroke: c, sw: 3.5 })}${P('M142 50 L202 18 L262 50', { stroke: c, sw: 3.5 })}
${[0, 1, 2].map((i) => Rc(162 + i * 30, 64, 18, 18, { stroke: c, sw: 2.5 }) + Rc(162 + i * 30, 96, 18, 18, { stroke: c, sw: 2.5 })).join('')}
${L(202, 18, 202, 0, { stroke: c, sw: 2.5 })}${P('M202 2 L222 8 L202 14 Z', { fill: R })}
${C(54, 84, 26, { fill: 'url(#htf)', stroke: c, sw: 3 })}${L(54, 110, 54, 138, { stroke: c, sw: 4 })}
${bust(104, 104, 0.24, o)}`
  } else if (kind === 'OTS') {
    body = `${bust(186, 40, 0.72, o)}${P('M0 170 L0 92 C10 52 52 42 84 54 C116 66 126 104 118 132 L132 170 Z', { fill: c, stroke: c, sw: 3 })}`
  } else {
    body = `${P('M20 170 L104 6 M258 170 L174 6', { stroke: c, sw: 3.5 })}${P('M58 170 L118 14 M220 170 L160 14', { stroke: c, sw: 2, opacity: 0.55 })}
${[0, 1, 2, 3].map((i) => L(30 + i * 22, 150 - i * 36, 248 - i * 22, 150 - i * 36, { stroke: c, sw: 2, opacity: 0.45 })).join('')}
${L(139, 6, 139, 60, { stroke: c, sw: 3 })}${P('M139 8 L162 16 L139 24 Z', { fill: R })}
${P('M118 170 L139 120 L160 170', { stroke: R, sw: 3, dash: '4 6' })}${T(139, 112, '↑ LOW ANGLE', { size: 13, weight: 800, fill: c, anchor: 'middle' })}`
  }
  return svg(w, h, body)
}

export function continuityCompare(w = 761, h = 622) {
  const fw = 334,
    fh = 188,
    fy = 78
  const frame = (fx, label, side, ok) => {
    const bx = fx + 167 + side * 72,
      by = fy + 118
    return `${Rc(fx, fy, fw, fh, { r: 6, fill: SCREEN, stroke: B, sw: 3 })}
${bust(fx + 167, fy + 44, 0.95)}
${Rc(bx - 11, by - 30, 22, 52, { r: 6, fill: W, stroke: B, sw: 3 })}${Rc(bx - 7, by - 40, 14, 12, { r: 3, fill: B })}
${pill(fx + 12, fy + 26, label, { size: 15, anchor: 'start' })}
${ok ? '' : C(bx, by - 4, 42, { stroke: R, sw: 3.5, dash: '7 5' })}
${T(fx + fw / 2, fy + fh + 30, ok ? '✓ Acuan continuity (Take 1)' : '✗ Botol pindah tangan', { size: 17, weight: 800, anchor: 'middle', fill: ok ? B : R })}`
  }
  const rows = [
    ['Fokus', 'Wajah blur saat talent bergerak', 'AE/AF Lock, ambil ulang'],
    ['Cahaya', 'Backlight, wajah gelap', 'Putar talent 45° ke jendela'],
    ['Goyang', 'Horizon miring / shaky', 'Tripod / 3-point contact'],
    ['Audio', 'Dialog tenggelam bising', 'Mic 30–50 cm, ulang take'],
  ]
  const ty = 338
  const body = `${head('CONTINUITY CHECK ANTAR-TAKE')}
${frame(32, 'TAKE 1', 1, true)}${frame(w - 32 - fw, 'TAKE 2', -1, false)}
${Rc(32, ty, w - 64, 44, { r: 10, fill: B })}
${T(52, ty + 28, 'CEK', { size: 15, weight: 800, fill: W, ls: 1 })}${T(150, ty + 28, 'TEMUAN DAILIES M01', { size: 15, weight: 800, fill: W, ls: 1 })}${T(460, ty + 28, 'PICKUP SHOT', { size: 15, weight: 800, fill: W, ls: 1 })}
${rows
  .map(
    ([a, b, c], i) =>
      `${Rc(32, ty + 50 + i * 52, w - 64, 46, { r: 8, fill: i % 2 ? W : PANEL, stroke: LB2, sw: 1.5 })}${bold(52, ty + 80 + i * 52, a, { size: 17 })}${T(150, ty + 80 + i * 52, b, { size: 16, weight: 600, fill: INK })}${T(460, ty + 80 + i * 52, c, { size: 16, weight: 800, fill: R })}`,
  )
  .join('')}`
  return svg(w, h, body)
}

export function voMicSetup(w = 1046, h = 622) {
  const mx = 262,
    my = 300 // mouth
  const fan = (x, y) =>
    `${C(x, y, 34, { fill: W, stroke: B, sw: 3.5 })}${[0, 120, 240].map((a) => G(`<path d="M0 0 C10 -10 26 -12 28 -2 C26 6 10 6 0 0 Z" fill="${B}"/>`, `translate(${x} ${y}) rotate(${a})`)).join('')}${L(x - 30, y + 30, x + 30, y - 30, { stroke: R, sw: 5 })}`
  const body = `${head('SETUP REKAM VO • TAMPAK SAMPING')}
${Rc(32, 74, 600, h - 106, { r: 12, fill: PANEL, stroke: LB2, sw: 2.5 })}
${P('M118 212 C118 160 168 138 210 148 C250 158 262 198 258 236 L282 268 L262 278 L266 300 C268 320 256 336 236 338 L232 392 L146 392 C150 352 118 322 118 280 Z', { fill: W, stroke: B, sw: 4 })}
${C(226, 228, 5, { fill: B })}${P('M160 168 C150 200 150 230 168 252', { stroke: B, sw: 3 })}
${L(mx + 10, my, 590, my, { stroke: R, sw: 3, dash: '4 10', arrow: 'red' })}
${T(440, my + 34, 'udara letupan P/B lurus ke depan', { size: 15, weight: 800, fill: R, anchor: 'middle' })}
${G(`<rect x="-45" y="-22" width="90" height="44" rx="22" fill="${W}" stroke="${B}" stroke-width="4"/><path d="M-30 -18 V18 M-18 -21 V21 M-6 -22 V22" stroke="${B}" stroke-width="2.5"/><rect x="45" y="-11" width="70" height="22" rx="6" fill="${B}"/>`, 'translate(414 158) rotate(-44)')}
${L(497, 78, 560, 78, { sw: 5 })}${L(560, 78, 560, 548, { sw: 5 })}${L(516, 548, 604, 548, { sw: 6 })}
${P(`M${mx + 92} ${my} A92 92 0 0 0 ${mx + 65} ${my - 65}`, { stroke: B, sw: 3 })}
${bold(mx + 100, my - 30, '45°', { size: 22 })}
${L(mx + 24, my + 22, 402, 215, { sw: 3, arrow: true, start: true })}
${G(T(0, 0, '15–20 cm', { size: 18, weight: 800, anchor: 'middle' }), `translate(${(mx + 24 + 402) / 2 + 22} ${(my + 22 + 215) / 2 + 22}) rotate(-44)`)}
${fan(110, 480)}${bold(160, 476, 'Kipas / AC OFF', { size: 17 })}${small(160, 498, 'ruang paling senyap')}
${small(48, 572, 'Perpustakaan / kelas kosong • HP mode pesawat', { size: 15 })}
${Rc(682, 82, 340, 468, { r: 40, fill: B })}
${Rc(672, 74, 340, 468, { r: 40, fill: W, stroke: B, sw: 5 })}
${Rc(690, 96, 304, 424, { r: 24, fill: '#EEF1FE' })}
${C(716, 128, 8, { fill: R })}${T(732, 134, 'REC  VO_Take2.wav', { size: 17, weight: 800 })}
${Rc(706, 160, 272, 120, { r: 10, fill: W })}
${wave(716, 220, 252, 92, { seed: 9, step: 7, env: (t) => (t < 0.06 || (t > 0.46 && t < 0.52) || t > 0.94 ? 0.08 : 0.85) })}
${(() => {
  const x0 = 712,
    x1 = 972,
    xOf = (db) => x0 + ((48 + db) / 48) * (x1 - x0)
  return `${Rc(x0, 312, xOf(-12) - x0, 20, { fill: LB2 })}${Rc(xOf(-12), 312, xOf(-6) - xOf(-12), 20, { fill: B })}${Rc(xOf(-6), 312, x1 - xOf(-6), 20, { fill: R })}
${[-24, -12, -6, 0].map((d) => T(xOf(d), 354, String(d), { size: 14, weight: 700, anchor: 'middle', fill: MUTE })).join('')}
${P(`M${xOf(-9)} 306 l-8 -12 h16 Z`, { fill: INK })}`
})()}
${bold(842, 392, 'Puncak −12 s.d. −6 dB', { anchor: 'middle', size: 17 })}
${pill(712, 432, 'Take 1', { size: 15, fill: W, color: B, stroke: B })}${pill(800, 432, 'Take 2 ✓', { size: 15 })}${pill(905, 432, 'Take 3', { size: 15, fill: W, color: B, stroke: B })}
${pill(842, 484, 'ROOM TONE 00:30', { size: 15, fill: R, anchor: 'middle' })}
${small(842, 580, '2–3 take • intonasi hangat & tegas', { anchor: 'middle', size: 15 })}`
  return svg(w, h, body)
}

export function roomToneStrip(w = 1712, h = 366) {
  const x0 = 220,
    x1 = w - 50
  const xs = (t) => x0 + (x1 - x0) * t
  const phrase = (t) => ((t > 0.03 && t < 0.3) || (t > 0.37 && t < 0.62) || (t > 0.68 && t < 0.95) ? 0.9 : 0.06)
  const lane = (y, name, sub, o = {}) =>
    `${Rc(x0 - 12, y - 36, x1 - x0 + 24, 72, { r: 10, fill: o.hl ? LB : SCREEN, stroke: o.hl ? B : undefined, sw: 2.5 })}${bold(40, y - 2, name)}${small(40, y + 20, sub, { size: 14 })}`
  const body = `${head('PAKET AUDIO UNTUK LAB M03', 32, 40)}
${ruler(x0, x1, 72, 30, 5)}
${lane(122, 'VO TAKE 1', 'cadangan')}${wave(x0, 122, x1 - x0, 56, { seed: 4, step: 9, env: phrase })}
${lane(208, 'VO TAKE 2 ✓', 'take terbaik → A1', { hl: true })}${wave(x0, 208, x1 - x0, 56, { seed: 11, step: 9, env: phrase })}
${lane(294, 'ROOM TONE', '30 detik hening ruang')}${wave(x0, 294, x1 - x0, 56, { seed: 5, step: 9, fill: MUTE, env: () => 0.1 })}
${Rc(xs(0.3), 178, xs(0.37) - xs(0.3), 60, { r: 6, stroke: R, sw: 3, dash: '6 5' })}
${Rc(xs(0.3), 264, xs(0.37) - xs(0.3), 60, { r: 6, fill: R, opacity: 0.18 })}
${L((xs(0.3) + xs(0.37)) / 2, 262, (xs(0.3) + xs(0.37)) / 2, 244, { stroke: R, sw: 3, arrow: 'red' })}
${pill(xs(0.38), 294, 'jeda "putus" ditambal Room Tone (M04)', { size: 15, fill: W, color: R, stroke: R })}`
  return svg(w, h, body)
}

// ======================= S2-03 =======================
const folder = (x, y, filled) =>
  P(`M${x} ${y + 6} Q${x} ${y} ${x + 6} ${y} H${x + 16} L${x + 21} ${y + 6} H${x + 40} Q${x + 46} ${y + 6} ${x + 46} ${y + 12} V${y + 32} Q${x + 46} ${y + 38} ${x + 40} ${y + 38} H${x + 6} Q${x} ${y + 38} ${x} ${y + 32} Z`, {
    fill: filled ? B : W,
    stroke: B,
    sw: 3,
  })

export function folderTree(w = 761, h = 622) {
  const items = [
    ['01_Footage', 'A-Roll & B-Roll M01–M02'],
    ['02_Audio', 'VO, Room Tone, SFX, BGM'],
    ['03_Graphics', 'logo, foto fakta, aset teks'],
    ['04_Project', 'file .prproj (Ctrl + S)'],
    ['05_Exports', 'preview & master .MP4'],
  ]
  const y0 = 160,
    dy = 58
  const body = `${head('STRUKTUR DRIVE D: • ANTI MEDIA OFFLINE')}
${folder(40, 80, true)}${bold(100, 108, 'D:\\ILM_Kelas_Kelompok\\', { size: 22 })}
${L(62, 122, 62, y0 + (items.length - 1) * dy + 18, { sw: 3 })}
${items
  .map(
    ([n, d], i) =>
      `${L(62, y0 + i * dy + 18, 100, y0 + i * dy + 18, { sw: 3 })}${folder(104, y0 + i * dy, i % 2 === 1)}${bold(166, y0 + i * dy + 26, n, { size: 21 })}${small(336, y0 + i * dy + 26, d, { size: 17 })}`,
  )
  .join('')}
${Rc(32, 452, w - 64, 40, { r: 10, fill: '#FDECEC' })}${T(52, 478, '✗ Impor langsung dari Downloads / Flashdisk = Media Offline', { size: 16, weight: 800, fill: R })}
${Rc(32, 508, w - 64, 92, { r: 14, fill: B })}
${T(56, 540, 'SEQUENCE BARU (CTRL + N)', { size: 15, weight: 800, fill: W, ls: 1, opacity: 0.85 })}
${T(56, 578, '1920 × 1080 • 30 fps • Square Pixels', { size: 23, weight: 800, fill: W })}
${keycap(w - 190, 530, 'Ctrl + N', { size: 18, h: 46, dark: true })}`
  return svg(w, h, body)
}

export function ioqwTimeline(w = 1712, h = 366) {
  // Left: Source monitor I/O. Right: timeline ripple trims Q/W.
  const sx = 60,
    sw = 700,
    iX = sx + sw * 0.28,
    oX = sx + sw * 0.76
  const marker = (x, k) => `${L(x, 132, x, 236, { sw: 5 })}${keycap(x - 22, 82, k, { size: 20, h: 40, w: 44 })}`
  const tx = 900,
    A = [tx, 200],
    rowY = [96, 186, 276]
  const rowLbl = (y, k, t) => `${k ? keycap(tx - 60, y + 2, k, { size: 20, h: 40, w: 44 }) : T(tx - 14, y + 28, 'AWAL', { size: 14, weight: 800, anchor: 'end', fill: MUTE })}${small(tx, y + 68, t, { size: 15 })}`
  const body = `${head('SOURCE MONITOR: I • O', 32, 40)}${T(tx - 60, 40, 'TIMELINE V1: Q • W (RIPPLE TRIM)', { size: 20, weight: 800, ls: 1 })}
${Rc(sx, 150, sw, 70, { r: 8, fill: LB })}${wave(sx + 10, 185, sw - 20, 50, { seed: 3, step: 8, fill: LB2 })}
${Rc(iX, 150, oX - iX, 70, { fill: B, opacity: 0.85 })}${wave(iX + 8, 185, oX - iX - 16, 50, { seed: 3, step: 8, fill: W })}
${marker(iX, 'I')}${marker(oX, 'O')}
${T(sx + 6, 254, 'slate & jeda', { size: 15, weight: 700, fill: MUTE })}${T((iX + oX) / 2, 254, 'bagian terbaik → seret ke V1', { size: 16, weight: 800, anchor: 'middle' })}${T(sx + sw - 6, 254, 'sisa', { size: 15, weight: 700, fill: MUTE, anchor: 'end' })}
${small(sx, 310, 'Tandai di Source Monitor, ambil hanya bagian terbaik: tanpa slate, tanpa jeda.', { size: 16 })}
${L(tx - 80, 70, tx - 80, 340, { stroke: LB2, sw: 2 })}
${rowLbl(rowY[0], '', 'playhead di tengah klip B')}
${clip(A[0], rowY[0], 200, 46, 'A')}${clip(1100, rowY[0], 300, 46, 'B')}${clip(1400, rowY[0], 220, 46, 'C')}${L(1250, rowY[0] - 10, 1250, rowY[0] + 56, { stroke: R, sw: 3 })}${P(`M1242 ${rowY[0] - 14} h16 l-8 10 Z`, { fill: R })}
${rowLbl(rowY[1], 'Q', 'buang awal B s.d. playhead, rapat')}
${clip(A[0], rowY[1], 200, 46, 'A')}${clip(1100, rowY[1], 150, 46, 'B (ekor)', { fill: B, color: W })}${clip(1250, rowY[1], 220, 46, 'C')}
${rowLbl(rowY[2], 'W', 'buang playhead s.d. akhir B, rapat')}
${clip(A[0], rowY[2], 200, 46, 'A')}${clip(1100, rowY[2], 150, 46, 'B (kepala)', { fill: B, color: W })}${clip(1250, rowY[2], 220, 46, 'C')}
${pill(1496, rowY[2] + 23, '0 black gap ✓', { size: 15, fill: R })}`
  return svg(w, h, body)
}

export function layerCake(w = 1712, h = 366) {
  const x0 = 160,
    x1 = w - 40,
    S = 60
  const xs = (s) => x0 + ((x1 - x0) * s) / S
  const rows = { V3: 82, V2: 132, V1: 182, A1: 238, A2: 290 }
  const body = `${ruler(x0, x1, 62, 60, 5)}
${Object.entries(rows)
  .map(([k, y]) => `${track(40, y, k, { audio: k[0] === 'A' })}${Rc(x0, y, x1 - x0, 42, { r: 6, fill: SCREEN })}`)
  .join('')}
${[[0, 13, 'A-Roll 1'], [13, 26, 'A-Roll 2'], [26, 40, 'A-Roll 3'], [40, 54, 'A-Roll 4 + CTA']].map(([a, b, t]) => clip(xs(a), rows.V1, xs(b) - xs(a), 42, t)).join('')}
${[[4, 8], [9, 13], [17, 21], [29, 33], [36, 40], [44, 48]].map(([a, b], i) => clip(xs(a), rows.V2, xs(b) - xs(a), 42, `B${i + 1}`, { fill: B, color: W })).join('')}
${[[22, 25, 'B7'], [33, 36, 'Ultra Key']].map(([a, b, t]) => clip(xs(a), rows.V3, xs(b) - xs(a), 42, t, { fill: R, stroke: R, color: W, size: 14 })).join('')}
${Rc(xs(0), rows.A1, xs(54) - xs(0), 42, { r: 6, fill: LB })}${wave(xs(0) + 6, rows.A1 + 21, xs(54) - xs(0) - 12, 34, { seed: 21, step: 8, env: (t) => (t % 0.25 > 0.22 ? 0.1 : 0.9) })}
${Rc(xs(0), rows.A2, xs(56) - xs(0), 42, { r: 6, fill: LB })}${wave(xs(0) + 6, rows.A2 + 21, xs(56) - xs(0) - 12, 20, { seed: 8, step: 8, fill: LB2 })}
${L(xs(54), 70, xs(54), 336, { stroke: R, sw: 3, dash: '6 5' })}${T(xs(54) - 8, 356, 'END 45–60 dtk', { size: 15, weight: 800, fill: R, anchor: 'end' })}
${pill(xs(13), rows.V3 + 21, 'tiap 3–5 dtk', { size: 15, fill: W, color: B, stroke: B, anchor: 'middle' })}
${T(x1, rows.A1 + 28, 'VO (kompas ritme)', { size: 15, weight: 800, anchor: 'end' })}${T(x1, rows.A2 + 28, 'BGM', { size: 15, weight: 800, anchor: 'end' })}`
  return svg(w, h, body)
}

export function ultraKey(w = 1046, h = 622) {
  const fw = 294,
    fh = 166,
    fy = 92,
    xs = [32, 376, 720]
  const school = (x, y) =>
    `${Rc(x + 40, y + 70, 214, 96, { fill: W, stroke: B, sw: 3 })}${P(`M${x + 30} ${y + 74} L${x + 147} ${y + 26} L${x + 264} ${y + 74}`, { stroke: B, sw: 3 })}${[0, 1, 2, 3].map((i) => Rc(x + 58 + i * 50, y + 90, 26, 22, { stroke: B, sw: 2 })).join('')}`
  const fr = (i, label) => `${pill(xs[i], fy - 22, label, { size: 14, anchor: 'start' })}`
  const rows = [
    ['Output', 'Composite  /  Alpha Channel (cek)'],
    ['Setting', 'Aggressive'],
    ['Key Color', ''],
    ['Matte Generation › Pedestal', ''],
    ['Spill Suppression', 'rapikan pinggiran hijau'],
  ]
  const py = 318
  const body = `${head('ULTRA KEY • SUMBER → ALPHA → COMPOSITE')}
${Rc(xs[0], fy, fw, fh, { r: 6, fill: 'url(#hatch)', stroke: B, sw: 3 })}${Rc(xs[0], fy, fw, fh, { r: 6, fill: LB, opacity: 0.55 })}${bust(xs[0] + 147, fy + 34, 0.98)}
${T(xs[0] + 14, fy + fh - 12, 'KAIN HIJAU', { size: 14, weight: 800 })}
${G(`<path d="M0 0 L14 -14 L22 -6 L8 8 Z" fill="${W}" stroke="${R}" stroke-width="3"/><path d="M14 -14 L22 -22 L30 -14 L22 -6" fill="${R}"/><path d="M0 0 L-8 8" stroke="${R}" stroke-width="3"/>`, `translate(${xs[0] + 232} ${fy + 120})`)}
${C(xs[0] + 222, fy + 130, 16, { stroke: R, sw: 2.5, dash: '4 4' })}
${Rc(xs[1], fy, fw, fh, { r: 6, fill: INK })}${bust(xs[1] + 147, fy + 34, 0.98, { fill: W, stroke: W, hair: W })}
${Rc(xs[2], fy, fw, fh, { r: 6, fill: SCREEN, stroke: B, sw: 3 })}${school(xs[2], fy)}${bust(xs[2] + 90, fy + 34, 0.98)}
${fr(0, 'V2 • SUMBER')}${fr(1, 'OUTPUT: ALPHA')}${fr(2, 'V1 + V2 • HASIL')}
${L(xs[0] + fw + 8, fy + fh / 2, xs[1] - 10, fy + fh / 2, { arrow: true })}${L(xs[1] + fw + 8, fy + fh / 2, xs[2] - 10, fy + fh / 2, { arrow: true })}
${T(xs[1] + fw / 2, fy + fh + 28, 'latar hitam pekat • subjek putih bersih', { size: 15, weight: 800, anchor: 'middle' })}
${Rc(32, py, w - 64, h - py - 20, { r: 14, fill: PANEL, stroke: LB2, sw: 2.5 })}
${bold(56, py + 40, 'Effect Controls › Ultra Key', { size: 20 })}${small(w - 56, py + 40, 'Effects › Ultra Key → seret ke klip V2', { anchor: 'end', size: 15 })}
${rows
  .map(([k, v], i) => {
    const y = py + 88 + i * 46
    let val = T(430, y, v, { size: 18, weight: 800, fill: i === 1 ? W : B })
    if (i === 1) val = `${Rc(420, y - 26, 150, 36, { r: 8, fill: B })}${T(434, y - 2, 'Aggressive  ▾', { size: 17, weight: 800, fill: W })}`
    if (i === 2) val = `${Rc(420, y - 24, 60, 32, { r: 6, fill: '#22C55E', stroke: B, sw: 2 })}${T(494, y - 2, 'pipet → klik kain hijau dekat bahu', { size: 17, weight: 700 })}`
    if (i === 3) {
      const a = 420,
        b = 950,
        xv = (v) => a + ((b - a) * v) / 100
      val = `${L(a, y - 8, b, y - 8, { stroke: LB2, sw: 8 })}${L(xv(80), y - 8, xv(95), y - 8, { stroke: R, sw: 8 })}${C(xv(88), y - 8, 11, { fill: W, stroke: R, sw: 4 })}${T(xv(80), y - 24, '80', { size: 14, weight: 800, fill: R, anchor: 'middle' })}${T(xv(95), y - 24, '95', { size: 14, weight: 800, fill: R, anchor: 'middle' })}`
    }
    return `${T(56, y - 2, k, { size: 17, weight: 700, fill: INK })}${val}`
  })
  .join('')}`
  return svg(w, h, body)
}

// ======================= S2-04 =======================
export function levelMeter(w = 1046, h = 622) {
  const y0 = 96,
    y1 = 536,
    yOf = (db) => y0 + (-db / 48) * (y1 - y0)
  const meters = [
    { x: 200, db: -6, name: 'A1 • VO', fill: B, notes: ['−6 dB', 'G → Normalize', 'Max Peak', 'DeNoise 20–35%'] },
    { x: 480, db: -14, name: 'A2 • SFX', fill: B, op: 0.7, notes: ['−12 s.d.', '−18 dB', 'bel, langkah,', 'ketikan'] },
    { x: 760, db: -24, name: 'A3 • BGM', fill: LB2, notes: ['−24 dB', 'saat VO bicara', '−10 dB di', 'slogan CTA'] },
  ]
  const body = `${head('TARGET LEVEL 3 JALUR AUDIO (dB)')}
${Rc(130, yOf(0), 880, yOf(-3) - yOf(0), { fill: R, opacity: 0.12 })}${T(1010, 48, 'ZONA MERAH 0 s.d. −3 dB = CLIPPING', { size: 14, weight: 800, fill: R, anchor: 'end' })}
${[0, -3, -6, -12, -18, -24, -36, -48].map((d) => `${T(108, yOf(d) + 5, String(d), { size: 15, weight: 700, anchor: 'end', fill: d >= -3 ? R : MUTE })}${L(118, yOf(d), 130, yOf(d), { stroke: MUTE, sw: 2 })}${L(130, yOf(d), 1010, yOf(d), { stroke: LB2, sw: 1, dash: '3 6' })}`).join('')}
${meters
  .map(
    (m) => `${Rc(m.x, y0, 110, y1 - y0, { r: 8, fill: W, stroke: B, sw: 3 })}
${Rc(m.x + 6, yOf(m.db), 98, y1 - yOf(m.db) - 6, { r: 4, fill: m.fill, opacity: m.op })}
${L(m.x - 8, yOf(m.db), m.x + 118, yOf(m.db), { stroke: R, sw: 3 })}
${bold(m.x + 55, y1 + 34, m.name, { anchor: 'middle', size: 19 })}
${m.notes.map((t, i) => T(m.x + 128, yOf(m.db) + 6 + i * 22, t, { size: i ? 15 : 19, weight: i ? 600 : 800, fill: i ? MUTE : R })).join('')}`,
  )
  .join('')}
${L(760 - 8, yOf(-10), 760 + 118, yOf(-10), { stroke: B, sw: 3, dash: '6 5' })}`
  return svg(w, h, body)
}

export function duckingCurve(w = 1712, h = 366) {
  const x0 = 190,
    x1 = w - 40
  const xs = (t) => x0 + (x1 - x0) * t
  const yHi = 214,
    yLo = 290
  const vo = [
    [0.12, 0.42],
    [0.5, 0.78],
  ]
  const ramp = 0.03
  const pts = [[0, yHi]]
  vo.forEach(([a, b]) => pts.push([a - ramp, yHi], [a, yLo], [b, yLo], [b + ramp, yHi]))
  pts.push([0.86, yHi - 2], [1, yHi - 2])
  const body = `${head('AUDIO DUCKING • KURVA TRAPESIUM 4 TITIK', 32, 40)}${keycap(w - 300, 14, 'P', { size: 20, h: 40, w: 44 })}${small(w - 244, 40, 'Pen Tool di garis volume', { size: 16 })}
${track(40, 72, 'A1', { audio: true, h: 60 })}${small(40, 152, 'Voice Over', { size: 14 })}
${Rc(x0, 72, x1 - x0, 60, { r: 8, fill: SCREEN })}
${vo.map(([a, b]) => `${Rc(xs(a), 72, xs(b) - xs(a), 60, { r: 6, fill: LB, stroke: B, sw: 2.5 })}${wave(xs(a) + 8, 102, xs(b) - xs(a) - 16, 46, { seed: Math.round(a * 100), step: 7 })}`).join('')}
${track(40, 176, 'A3', { audio: true, h: 150 })}${small(40, 346, 'BGM', { size: 14 })}
${Rc(x0, 176, x1 - x0, 150, { r: 8, fill: SCREEN })}
${wave(x0 + 8, 251, x1 - x0 - 16, 110, { seed: 6, step: 7, fill: LB2, env: (t) => (vo.some(([a, b]) => t > a && t < b) ? 0.3 : 0.85) })}
${P('M' + pts.map(([t, y]) => `${xs(t).toFixed(1)} ${y}`).join(' L'), { stroke: B, sw: 4 })}
${vo.map(([a, b], j) => [a - ramp, a, b, b + ramp].map((t, i) => `${L(xs(t), 132, xs(t), [yHi, yLo, yLo, yHi][i], { stroke: B, sw: 1.5, dash: '3 5', opacity: 0.6 })}${key(xs(t), [yHi, yLo, yLo, yHi][i], j ? undefined : i + 1, { s: 13 })}`).join('')).join('')}
${T(x0 - 12, yHi + 5, '−10 dB', { size: 14, weight: 800, anchor: 'end', fill: R })}${T(x0 - 12, yLo + 5, '−24 dB', { size: 14, weight: 800, anchor: 'end', fill: R })}
${T(xs(0.27), yLo + 30, 'musik menunduk saat VO', { size: 15, weight: 800, anchor: 'middle' })}
${pill(xs(0.93), 150, 'Slogan/CTA: −10 dB', { size: 14, fill: R, anchor: 'middle' })}`
  return svg(w, h, body)
}

export function safeMargins(w = 761, h = 622) {
  const fx = 40,
    fy = 78,
    fw = w - 80,
    fh = Math.round((fw * 9) / 16)
  const ts = { x: fx + fw * 0.1, y: fy + fh * 0.1, w: fw * 0.8, h: fh * 0.8 }
  const body = `${head('SAFE MARGINS • WRENCH › SAFE MARGINS')}
${Rc(fx, fy, fw, fh, { r: 4, fill: SCREEN, stroke: B, sw: 4 })}
${Rc(fx + fw * 0.05, fy + fh * 0.05, fw * 0.9, fh * 0.9, { stroke: B, sw: 2, dash: '8 6' })}
${Rc(ts.x, ts.y, ts.w, ts.h, { stroke: R, sw: 2.5, dash: '8 6' })}
${T(fx + fw * 0.05 + 8, fy + fh * 0.05 + 2 + 14, 'ACTION SAFE 90%', { size: 12, weight: 800 })}
${T(ts.x + ts.w - 8, ts.y + 18, 'TITLE SAFE 80%', { size: 13, weight: 800, fill: R, anchor: 'end' })}
${T(ts.x + 16, ts.y + 34, 'FAKTA', { size: 14, weight: 800, fill: R, ls: 1 })}
${T(ts.x + 16, ts.y + 66, '3 dari 5 kelas kotor\nsetelah istirahat', { size: 24, weight: 800, lh: 30 })}
${bust(ts.x + ts.w - 120, ts.y + 66, 1)}
${Rc(ts.x, ts.y + ts.h - 64, 300, 64, { fill: B })}${Rc(ts.x, ts.y + ts.h - 64, 8, 64, { fill: R })}
${T(ts.x + 22, ts.y + ts.h - 38, 'Rina • Ketua OSIS', { size: 19, weight: 800, fill: W })}${T(ts.x + 22, ts.y + ts.h - 15, 'Kantin SMK Bina Bangsa', { size: 14, weight: 600, fill: W, opacity: 0.85 })}
${T(fx + fw - 8, fy + fh - 10, '✗ terpotong di TV', { size: 13, weight: 800, fill: R, anchor: 'end' })}
${T(fx + 12, fy + fh + 40, 'LOWER THIRD: tampil 4–7 detik di dalam garis merah', { size: 16, weight: 800 })}
${pill(fx, fy + fh + 92, 'Sans-serif tegas', { size: 16 })}${pill(fx + 196, fy + fh + 92, 'Tampil ≥ 4 detik', { size: 16, fill: W, color: B, stroke: B })}${pill(fx + 396, fy + fh + 92, 'Zero typo (PUEBI)', { size: 16, fill: R })}`
  return svg(w, h, body)
}

// Mini frames for the three ILM graphics (cols layout, 509×170).
export function gfxMini(kind, dark = false) {
  const w = 509,
    h = 170
  const c = dark ? W : B
  const f = dark ? B : W
  let body = Rc(48, 14, w - 96, h - 28, { stroke: c, sw: 2, dash: '6 5', opacity: 0.6 })
  if (kind === 'hook') {
    body += `${T(80, 92, '70%', { size: 64, weight: 800, fill: c })}${T(240, 66, 'siswa membuang', { size: 20, weight: 700, fill: c })}${T(240, 94, 'sampah sembarangan', { size: 20, weight: 700, fill: c })}${Rc(80, 116, 160, 8, { r: 4, fill: R })}`
  } else if (kind === 'lower') {
    body += `${bust(340, 28, 0.85, { stroke: c, fill: f, hair: c })}${Rc(80, 96, 230, 48, { fill: dark ? W : B })}${Rc(80, 96, 7, 48, { fill: R })}${T(100, 118, 'Rina • Ketua OSIS', { size: 17, weight: 800, fill: dark ? B : W })}${T(100, 137, 'Kantin sekolah', { size: 13, weight: 600, fill: dark ? B : W })}`
  } else {
    body += `${T(w / 2, 68, 'BUANG SAMPAH', { size: 26, weight: 800, fill: c, anchor: 'middle' })}${T(w / 2, 100, 'PADA TEMPATNYA!', { size: 26, weight: 800, fill: R, anchor: 'middle' })}${C(w / 2 - 70, 130, 9, { fill: c })}${[0, 1, 2].map((i) => Rc(w / 2 - 52 + i * 46, 126, 38, 7, { r: 3, fill: c, opacity: 0.6 })).join('')}`
  }
  return svg(w, h, body)
}

// ======================= S2-05 =======================
export function moodTimeline(w = 1712, h = 366) {
  const x0 = 160,
    x1 = w - 40,
    S = 60
  const xs = (s) => x0 + ((x1 - x0) * s) / S
  const cut = 27
  const rows = { V5: 82, V4: 160, 'V2–3': 206, V1: 252, A1: 298 }
  const body = `${ruler(x0, x1, 68, 60, 5)}
${track(40, rows.V5, 'V5', { h: 64 })}
${Rc(xs(0), rows.V5, xs(cut) - xs(0), 64, { r: 8, fill: B })}${T(xs(0) + 18, rows.V5 + 27, 'ADJUSTMENT LAYER • BABAK MASALAH', { size: 16, weight: 800, fill: W })}${T(xs(0) + 18, rows.V5 + 50, 'dingin / pucat • Temp −15 • Contrast +20 • Sat 75%', { size: 15, weight: 600, fill: W })}
${Rc(xs(cut), rows.V5, xs(56) - xs(cut), 64, { r: 8, fill: R })}${T(xs(cut) + 30, rows.V5 + 27, 'ADJUSTMENT LAYER • BABAK SOLUSI', { size: 16, weight: 800, fill: W })}${T(xs(cut) + 30, rows.V5 + 50, 'hangat / cerah • Temp +12 • Exposure +0.2 • Sat 110%', { size: 15, weight: 600, fill: W })}
${Rc(xs(cut) - 16, rows.V5 - 6, 32, 76, { r: 6, fill: 'url(#hatchr)', stroke: INK, sw: 2.5 })}
${keycap(xs(cut) - 22, 4, 'C', { size: 18, h: 34, w: 40 })}${T(xs(cut) + 30, 27, 'Razor di batas babak + Cross Dissolve 1 dtk', { size: 15, weight: 800, fill: INK })}
${Object.entries(rows)
  .slice(1)
  .map(([k, y]) => `${track(40, y, k, { audio: k[0] === 'A', h: 38 })}${Rc(x0, y, x1 - x0, 38, { r: 6, fill: SCREEN })}`)
  .join('')}
${[[0, 6, 'Fakta'], [14, 20, 'Lower Third'], [49, 56, 'Slogan CTA + Credit']].map(([a, b, t]) => clip(xs(a), rows.V4, xs(b) - xs(a), 38, t, { size: 14 })).join('')}
${[[5, 9], [11, 15], [19, 23], [30, 34], [38, 42], [44, 48]].map(([a, b]) => clip(xs(a), rows['V2–3'], xs(b) - xs(a), 38, 'B-Roll', { fill: LB2, stroke: B, size: 13 })).join('')}
${[[0, 14], [14, 27], [27, 42], [42, 56]].map(([a, b], i) => clip(xs(a), rows.V1, xs(b) - xs(a), 38, `A-Roll ${i + 1}`, { size: 14 })).join('')}
${Rc(xs(0), rows.A1, xs(56) - xs(0), 38, { r: 6, fill: LB })}${wave(xs(0) + 6, rows.A1 + 19, xs(56) - xs(0) - 12, 28, { seed: 13, step: 8 })}`
  return svg(w, h, body)
}

export function lumetriPanel(w = 1046, h = 622) {
  const rows = [
    ['Temperature', -100, 100, -15, 12, '−15 / +12'],
    ['Exposure', -2, 2, 0, 0.2, '0 / +0.2'],
    ['Contrast', -100, 100, 20, 0, '+20 / 0'],
    ['Highlights', -100, 100, 0, 0, 'samakan'],
    ['Shadows', -100, 100, 0, 0, 'samakan'],
    ['Saturation', 0, 200, 75, 110, '75 / 110'],
  ]
  const a = 216,
    b = 520
  const diamond = (x, y, fill) => `<path d="M${x} ${y - 12} L${x + 12} ${y} L${x} ${y + 12} L${x - 12} ${y} Z" fill="${fill}" stroke="${W}" stroke-width="2.5"/>`
  const preview = (x, y, warm, label) =>
    `${Rc(x, y, 312, 176, { r: 6, fill: warm ? '#FFF3E8' : '#E6ECF8', stroke: warm ? R : B, sw: 3 })}${bust(x + 156, y + 40, 0.98, { stroke: warm ? R : B, hair: warm ? R : B })}
${warm ? `${C(x + 262, y + 44, 18, { fill: R, opacity: 0.85 })}` : `${P(`M${x + 236} ${y + 50} h52 M${x + 248} ${y + 38} h40`, { stroke: B, sw: 3, dash: '2 7' })}`}
${pill(x + 12, y + 24, label, { size: 14, fill: warm ? R : B })}`
  const body = `${head('LUMETRI COLOR › BASIC CORRECTION')}
${Rc(32, 74, 620, h - 106, { r: 14, fill: PANEL, stroke: LB2, sw: 2.5 })}
${rows
  .map(([k, lo, hi, m, s, v], i) => {
    const y = 128 + i * 62
    const xv = (val) => a + ((b - a) * (val - lo)) / (hi - lo)
    return `${T(52, y + 6, k, { size: 18, weight: 700, fill: INK })}${L(a, y, b, y, { stroke: LB2, sw: 6 })}${L((a + b) / 2, y - 12, (a + b) / 2, y + 12, { stroke: MUTE, sw: 2 })}
${m === s ? C(xv(m), y, 9, { fill: W, stroke: MUTE, sw: 3 }) : `${diamond(xv(m), y, B)}${diamond(xv(s), y, R)}`}${T(b + 22, y + 6, v, { size: 17, weight: 800, fill: m === s ? MUTE : INK })}`
  })
  .join('')}
${diamond(60, 532, B)}${T(80, 538, 'Masalah (dingin)', { size: 16, weight: 800 })}${diamond(280, 532, R)}${T(300, 538, 'Solusi (hangat)', { size: 16, weight: 800, fill: R })}
${small(52, 574, 'Langkah 1: samakan Exposure & White Balance antar-klip dulu.', { size: 15 })}
${preview(688, 92, false, 'MASALAH')}${preview(688, 330, true, 'SOLUSI')}
${L(844, 278, 844, 322, { arrow: true })}${small(860, 306, 'Cross Dissolve 1 dtk', { size: 14 })}`
  return svg(w, h, body)
}

// Mini visuals for the QC 5-point audit (cols layout, 278×170).
export function qcMini(kind, dark = false) {
  const w = 278,
    h = 170
  const c = dark ? W : B
  const f = dark ? B : W
  let body = ''
  if (kind === 'durasi') {
    body = `${C(139, 88, 62, { fill: f, stroke: c, sw: 4 })}${P('M139 26 A62 62 0 1 1 84 116', { stroke: R, sw: 9 })}${T(139, 96, '00:52', { size: 28, weight: 800, fill: c, anchor: 'middle' })}${T(139, 122, '45–60 dtk', { size: 13, weight: 800, fill: c, anchor: 'middle' })}${Rc(129, 14, 20, 12, { r: 3, fill: c })}`
  } else if (kind === 'black') {
    body = `${Rc(14, 52, 84, 48, { r: 5, fill: f, stroke: c, sw: 3 })}${Rc(108, 52, 52, 48, { r: 5, fill: INK })}${Rc(170, 52, 94, 48, { r: 5, fill: f, stroke: c, sw: 3 })}
${L(118, 62, 150, 92, { stroke: R, sw: 5 })}${L(150, 62, 118, 92, { stroke: R, sw: 5 })}${T(139, 134, 'zoom (=) cek sambungan', { size: 14, weight: 800, fill: c, anchor: 'middle' })}`
  } else if (kind === 'audio') {
    const bar = (x, lvl, t) => `${Rc(x, 18, 46, 122, { r: 6, fill: f, stroke: c, sw: 3 })}${Rc(x + 5, 18 + 122 * (1 - lvl), 36, 122 * lvl - 5, { r: 3, fill: c, opacity: lvl > 0.6 ? 1 : 0.55 })}${T(x + 23, 160, t, { size: 13, weight: 800, fill: c, anchor: 'middle' })}`
    body = `${bar(70, 0.86, 'VO −6')}${bar(162, 0.5, 'BGM −24')}${L(60, 36, 226, 36, { stroke: R, sw: 2, dash: '4 4' })}`
  } else if (kind === 'safe') {
    body = `${Rc(14, 12, 250, 146, { r: 4, fill: f, stroke: c, sw: 3 })}${Rc(39, 27, 200, 116, { stroke: R, sw: 2.5, dash: '6 5' })}${T(56, 66, 'Fakta: 3 dari 5', { size: 17, weight: 800, fill: c })}${Rc(56, 104, 120, 26, { fill: c })}${T(66, 122, 'Lower Third', { size: 13, weight: 800, fill: f })}`
  } else {
    body = `${Rc(14, 12, 250, 146, { r: 4, fill: dark ? W : INK, stroke: c, sw: 3 })}${T(139, 44, 'KRU ILM', { size: 15, weight: 800, fill: dark ? B : W, anchor: 'middle' })}${[0, 1, 2, 3].map((i) => Rc(84, 60 + i * 20, 110, 8, { r: 4, fill: dark ? B : W, opacity: 0.75 })).join('')}`
  }
  return svg(w, h, body)
}

export function exportDialog(w = 761, h = 622, o = {}) {
  const fields = [
    ['Format', 'H.264'],
    ['Preset', 'Match Source – High Bitrate'],
    ['Output Name', o.name || 'STS_ILM_Kelas_NamaKelompok.mp4'],
    ['Lokasi', o.loc || 'D:\\ILM_Kelas_Kelompok\\05_Exports'],
    ['Video', '1920 × 1080 • 30 fps'],
  ]
  const a = 60,
    b = w - 60
  const body = `${head('EXPORT MEDIA • CTRL + M')}
${Rc(a, 78, b - a, 42, { r: 8, fill: LB })}${Rc(a + 6, 84, b - a - 12, 30, { r: 6, fill: B, opacity: 0.85 })}
${L(a + 6, 70, a + 6, 128, { sw: 5 })}${L(b - 6, 70, b - 6, 128, { sw: 5 })}
${keycap(a - 20, 132, 'I', { size: 17, h: 34, w: 38 })}${keycap(b - 18, 132, 'O', { size: 17, h: 34, w: 38 })}
${T((a + b) / 2, 104, o.range || 'rentang 00:00 → akhir layar penutup', { size: 15, weight: 800, fill: W, anchor: 'middle' })}
${Rc(32, 188, w - 64, 340, { r: 14, fill: W, stroke: B, sw: 3 })}
${Rc(32, 188, w - 64, 46, { r: 14, fill: B })}${Rc(32, 214, w - 64, 20, { fill: B })}${T(52, 218, 'Export Settings', { size: 18, weight: 800, fill: W })}
${fields
  .map(
    ([k, v], i) =>
      `${T(52, 280 + i * 52, k, { size: 16, weight: 700, fill: MUTE })}${Rc(200, 252 + i * 52, w - 252, 40, { r: 8, fill: SCREEN, stroke: i < 2 ? B : LB2, sw: i < 2 ? 2.5 : 1.5 })}${T(214, 279 + i * 52, v, { size: 17, weight: 800, fill: i < 2 ? B : INK })}`,
  )
  .join('')}
${keycap(32, 552, 'Ctrl', { size: 18, h: 42, w: 70 })}${T(114, 580, '+', { size: 22, weight: 800 })}${keycap(136, 552, 'M', { size: 18, h: 42, w: 46 })}
${small(204, 580, 'lalu putar .MP4 sampai habis', { size: 15 })}
${pill(w - 32, 573, 'Export', { size: 18, fill: R, anchor: 'end', w: 130 })}`
  return svg(w, h, body)
}
