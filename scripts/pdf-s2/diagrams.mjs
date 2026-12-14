// Technical diagrams for the practice slides (Frame B panels).
// Each function returns an <svg> sized to its panel (viewBox = panel px), so 1 unit = 1 px.
import { B, R, W, LB, LB2, INK, MUTE, svg, T, Rc, L, C, P, G, wave, camTop, personTop, pill, key, sparkle } from './svg.mjs'

const dashed = (o = {}) => ({ dash: '10 9', sw: 3, ...o })
const label = (x, y, t, o = {}) => T(x, y, t, { size: 19, weight: 700, ...o })
const small = (x, y, t, o = {}) => T(x, y, t, { size: 16, weight: 600, fill: MUTE, ...o })

// ======================= S2-01 =======================
export function setPlan(w = 761, h = 622) {
  // Top-down plan: window light 45°, talent, reflector, camera, crew.
  const sun = (x, y) => `${C(x, y, 13, { fill: W, stroke: B, sw: 3 })}${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i * Math.PI) / 4; return L(x + Math.cos(a) * 19, y + Math.sin(a) * 19, x + Math.cos(a) * 27, y + Math.sin(a) * 27, { sw: 3 }) }).join('')}`
  const body = `
${T(32, 48, 'DENAH SET (TAMPAK ATAS)', { size: 20, weight: 800, ls: 1 })}
${Rc(32, 74, w - 64, h - 112, { r: 10, fill: '#F7F8FF', stroke: LB2, sw: 2.5 })}
${Rc(32, 74, 20, h - 112, { fill: B })}
${Rc(25, 150, 34, 170, { fill: W, stroke: B, sw: 4 })}
${sun(100, 118)}${T(132, 124, 'JENDELA / OPEN SHADE', { size: 15, weight: 800 })}
${[0, 1, 2, 3].map((i) => L(64, 165 + i * 42, 250, 252 + i * 34, { sw: 3.5, dash: '2 11', arrow: i === 1 })).join('')}
${T(118, 372, 'cahaya 45°', { size: 17, weight: 800, fill: R })}
${P('M150 330 A60 60 0 0 1 178 290', { stroke: R, sw: 3 })}
${L(70, 494, 288, 494, { arrow: true, start: true, sw: 3 })}
${T(179, 524, '≥ 1,5 m dari dinding', { size: 17, anchor: 'middle', weight: 700 })}
${personTop(320, 300, 200, { label: 'TALENT', ly: 72 })}
${G(`<rect x="-12" y="-66" width="24" height="132" rx="6" fill="${W}" stroke="${B}" stroke-width="4"/><rect x="-6" y="-56" width="12" height="112" fill="url(#htf)"/>`, 'translate(392 160) rotate(-40)')}
${T(436, 104, 'REFLEKTOR', { size: 16, weight: 800 })}
${T(436, 124, 'karton A3 putih', { size: 15, weight: 600, fill: MUTE })}
${L(372, 196, 338, 262, { arrow: true, sw: 3, dash: '6 6' })}
${G(`<path d="M0 0 L-190 -64 L-190 64 Z" fill="${B}" opacity=".08"/>`, 'translate(538 300)')}
${camTop(575, 300, 180, { label: 'DOP • KAMERA', ly: 64, scale: 1.2 })}
${T(575, 384, 'tripod / 3-point contact', { size: 14, anchor: 'middle', fill: MUTE, weight: 600 })}
${personTop(640, 178, 200, { label: 'DIRECTOR', ly: 62, fill: LB, head: W })}
${T(640, 260, 'Shot List • Action/Cut', { size: 14, anchor: 'middle', fill: MUTE, weight: 600 })}
${personTop(420, 470, 250, { label: 'SOUND', ly: 66, fill: LB, head: W })}
${L(412, 432, 352, 338, { dash: '5 7', sw: 3 })}
${T(420, 556, 'mic 30–50 cm • luar frame', { size: 14, anchor: 'middle', fill: MUTE, weight: 600 })}
${personTop(640, 476, 200, { label: 'CONTINUITY', ly: 62, fill: LB, head: W })}
`
  return svg(w, h, body)
}

export function thirdsFrame(w = 1712, h = 366) {
  const fx = 70,
    fy = 46,
    fw = 486,
    fh = 274
  const gx = (i) => fx + (fw / 3) * i,
    gy = (i) => fy + (fh / 3) * i
  const frame = `
${Rc(fx, fy, fw, fh, { r: 6, fill: '#F2F4FF', stroke: B, sw: 4 })}
<!-- background: corridor lines -->
${P(`M${fx} ${fy + 40} L${fx + 210} ${fy + 120} M${fx} ${fy + fh - 30} L${fx + 210} ${fy + 175} M${fx + fw} ${fy + 30} L${fx + 300} ${fy + 115} M${fx + fw} ${fy + fh - 20} L${fx + 300} ${fy + 180}`, { stroke: LB2, sw: 4 })}
${Rc(fx + 210, fy + 118, 90, 60, { fill: LB2 })}
<!-- talent on right third -->
${G(`<path d="M-66 132 C-66 70 66 70 66 132 Z" fill="${W}" stroke="${B}" stroke-width="4"/><circle cx="0" cy="22" r="36" fill="${W}" stroke="${B}" stroke-width="4"/><path d="M-30 4 C-24 -18 26 -20 36 6 C26 -2 4 -4 -30 4 Z" fill="${B}"/><circle cx="-14" cy="${gy(1) - fy - 72}" r="4.5" fill="${B}"/><path d="M-6 44 Q-14 48 -20 44" stroke="${B}" stroke-width="3" fill="none"/>`, `translate(${gx(2) + 14} ${fy + 72})`)}
<!-- foreground plant blur -->
${P(`M${fx} ${fy + fh} C${fx + 30} ${fy + 180} ${fx + 60} ${fy + 170} ${fx + 90} ${fy + fh} Z`, { fill: 'url(#ht)' })}
${P(`M${fx + 40} ${fy + fh} C${fx + 70} ${fy + 150} ${fx + 120} ${fy + 160} ${fx + 120} ${fy + fh} Z`, { fill: 'url(#htf)' })}
<!-- thirds grid -->
${[1, 2].map((i) => L(gx(i), fy, gx(i), fy + fh, { stroke: R, sw: 2, dash: '7 6' }) + L(fx, gy(i), fx + fw, gy(i), { stroke: R, sw: 2, dash: '7 6' })).join('')}
${C(gx(2), gy(1), 10, { stroke: R, sw: 3 })}
${L(gx(2) - 60, fy + 100, gx(1) - 10, fy + 100, { arrow: 'red', sw: 3 })}
${T(gx(1) + 30, fy + 92, 'looking room', { size: 15, fill: R, weight: 700, anchor: 'middle' })}`
  const legend = [
    ['1', 'FOREGROUND', 'tanaman/pagar tipis di tepi frame = kedalaman', fx + 50, fy + fh - 30],
    ['2', 'MIDGROUND', 'talent di garis sepertiga, mata di sepertiga atas', gx(2), gy(1) - 40],
    ['3', 'BACKGROUND', 'koridor/taman bersih, ≥ 1,5 m dari talent', fx + 255, fy + 135],
  ]
  const lx = 640
  const list = legend
    .map(
      ([n, t, d], i) => `${C(lx + 26, 94 + i * 90, 24, { fill: i === 1 ? B : W, stroke: B, sw: 3 })}${T(lx + 26, 95 + i * 90, n, { size: 22, anchor: 'middle', baseline: 'middle', fill: i === 1 ? W : B, weight: 800 })}
${T(lx + 68, 88 + i * 90, t, { size: 22, weight: 800 })}${T(lx + 68, 116 + i * 90, d, { size: 19, weight: 500, fill: INK })}`,
    )
    .join('')
  const marks = legend.map(([n, , , x, y], i) => `${C(x, y, 17, { fill: i === 1 ? B : W, stroke: B, sw: 3 })}${T(x, y + 1, n, { size: 17, anchor: 'middle', baseline: 'middle', fill: i === 1 ? W : B, weight: 800 })}`).join('')
  const side = `${Rc(1330, 46, 340, 274, { r: 14, fill: B })}
${T(1500, 96, 'RULE OF THIRDS', { size: 20, weight: 800, fill: W, anchor: 'middle', ls: 1 })}
${Rc(1380, 120, 240, 135, { r: 4, fill: 'none', stroke: W, sw: 3 })}
${[1, 2].map((i) => L(1380 + 80 * i, 120, 1380 + 80 * i, 255, { stroke: W, sw: 2, dash: '5 5' }) + L(1380, 120 + 45 * i, 1620, 120 + 45 * i, { stroke: W, sw: 2, dash: '5 5' })).join('')}
${[[1460, 165], [1540, 165], [1460, 210], [1540, 210]].map(([x, y]) => C(x, y, 8, { fill: W })).join('')}
${T(1500, 290, '4 titik kuat = posisi mata/objek', { size: 17, fill: W, anchor: 'middle', weight: 600 })}`
  return svg(w, h, `${frame}${marks}${list}${side}`)
}

export function phoneChecklist(w = 1046, h = 622) {
  const px = 110,
    py = 108,
    pw = w - 220,
    ph = 450
  const sx = px + 30,
    sy = py + 30,
    sw = pw - 60,
    sh = ph - 60
  const num = (n, x, y) => `${C(x, y, 22, { fill: R, stroke: W, sw: 3 })}${T(x, y + 1, String(n), { size: 21, fill: W, anchor: 'middle', baseline: 'middle', weight: 800 })}`
  const tx = sx + (sw / 3) * 2,
    ty = sy + sh / 3
  const body = `
${T(w / 2, 52, 'LAYAR HP / KAMERA SEBELUM REC', { size: 21, anchor: 'middle', weight: 800, ls: 1 })}
${Rc(px + 12, py + 14, pw, ph, { r: 52, fill: B })}
${Rc(px, py, pw, ph, { r: 52, fill: W, stroke: B, sw: 5 })}
${Rc(sx, sy, sw, sh, { r: 26, fill: '#EEF1FE', stroke: B, sw: 3 })}
${[1, 2].map((i) => L(sx + (sw / 3) * i, sy, sx + (sw / 3) * i, sy + sh, { stroke: B, sw: 1.8, opacity: 0.5 }) + L(sx, sy + (sh / 3) * i, sx + sw, sy + (sh / 3) * i, { stroke: B, sw: 1.8, opacity: 0.5 })).join('')}
${G(`<path d="M-80 150 C-80 78 80 78 80 150 Z" fill="${W}" stroke="${B}" stroke-width="4"/><circle cx="0" cy="22" r="44" fill="${W}" stroke="${B}" stroke-width="4"/><path d="M-38 2 C-30 -26 32 -28 44 6 C30 -4 4 -6 -38 2 Z" fill="${B}"/><circle cx="-16" cy="${ty - (sy + 40)}" r="5" fill="${B}"/><circle cx="16" cy="${ty - (sy + 40)}" r="5" fill="${B}"/>`, `translate(${tx} ${sy + 40})`)}
${Rc(tx - 62, sy + 24, 124, 100, { r: 4, stroke: R, sw: 3.5 })}
${Rc(tx - 74, sy - 4 + 1, 148, 26, { r: 6, fill: R })}${T(tx, sy + 15, 'AE/AF LOCK', { size: 15, anchor: 'middle', fill: W, weight: 800 })}
${T(sx + 26, sy + 40, '1080p • 30 fps', { size: 18, weight: 800 })}
${C(sx + sw - 34, sy + 32, 10, { fill: R })}${T(sx + sw - 54, sy + 39, 'REC', { size: 17, fill: R, anchor: 'end', weight: 800 })}
${G(`<path d="M0 -16 L5 -5 L16 2 L16 7 L5 3 L5 11 L9 14 L9 17 L0 14 L-9 17 L-9 14 L-5 11 L-5 3 L-16 7 L-16 2 L-5 -5 Z" fill="${B}"/>`, `translate(${sx + 40} ${sy + sh - 36})`)}
${T(sx + 64, sy + sh - 30, 'DND', { size: 17, weight: 800 })}
${C(px + pw - 14, py + ph / 2, 14, { fill: W, stroke: B, sw: 4 })}
${C(tx - 16, ty, 13, { stroke: R, sw: 3 })}
${num(1, px + pw + 28, py + ph / 2)}
${num(2, sx + 26 + 150, sy + 34)}
${num(3, sx + sw / 3, sy + (sh / 3) * 2)}
${num(4, tx + 96, sy + 12)}
${num(5, sx + 126, sy + sh - 36)}
${num(6, tx - 52, ty + 6)}
${T(w / 2, h - 22, 'Nomor merah = urutan cek di kartu kanan', { size: 17, anchor: 'middle', weight: 600, fill: MUTE })}`
  return svg(w, h, body)
}

export function slateTimeline(w = 1712, h = 366) {
  const steps = ['Quiet on Set!', 'Sound Speed!', 'Camera Rolling!', 'SLATE CLAP 👏', 'Action!', 'Cut!']
  const xs = [140, 400, 660, 920, 1220, 1560]
  const chips = steps
    .map((s, i) => pill(xs[i], 70, s.replace(' 👏', ''), { anchor: 'middle', size: 21, fill: i === 3 ? R : i === 4 || i === 5 ? B : W, color: i === 3 || i >= 4 ? W : B, stroke: B, w: 236, h: 50 }))
    .join('')
  const arrows = xs.slice(0, -1).map((x, i) => L(x + 124, 70, xs[i + 1] - 126, 70, { arrow: true, sw: 3 })).join('')
  const y0 = 230
  const env = (t) => (t > 0.38 && t < 0.41 ? 1 : t > 0.55 && t < 0.86 ? 0.75 : 0.08)
  return svg(
    w,
    h,
    `${chips}${arrows}
${Rc(60, y0 - 70, w - 120, 140, { r: 12, fill: LB })}
${Rc(60, y0 - 70, 600, 140, { r: 12, fill: 'url(#htf)', opacity: 0.14 })}
${wave(80, y0, w - 160, 112, { seed: 21, step: 8, env })}
${L(80 + (w - 160) * 0.395, y0 - 84, 80 + (w - 160) * 0.395, y0 + 84, { stroke: R, sw: 4 })}
${T(80 + (w - 160) * 0.395 - 14, y0 - 44, 'Puncak tepukan = titik sinkron', { size: 19, fill: R, anchor: 'end', weight: 800 })}
${Rc(80 + (w - 160) * 0.42, y0 + 78, (w - 160) * 0.13, 10, { r: 5, fill: B })}
${T(80 + (w - 160) * 0.485, y0 + 112, '2–3 detik hening', { size: 18, anchor: 'middle', weight: 700 })}
${Rc(80 + (w - 160) * 0.86, y0 + 78, (w - 160) * 0.12, 10, { r: 5, fill: B })}
${T(80 + (w - 160) * 0.92, y0 + 112, 'tahan 2–3 detik', { size: 18, anchor: 'middle', weight: 700 })}
${T(80 + (w - 160) * 0.7, y0 - 82, 'DIALOG / AKSI', { size: 18, anchor: 'middle', weight: 800 })}
${T(110, y0 + 112, '◀ PRE-ROLL (kamera & audio sudah merekam)', { size: 17, weight: 800 })}`,
  )
}
