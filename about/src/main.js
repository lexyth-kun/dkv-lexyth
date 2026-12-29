import Lenis from 'lenis'
import { createStage } from './stage.js'
import { cardBack } from './card-back.js'
import {
  blendBg, clamp, computeNextPageCharge, ease, glyphSvg, headerTheme, mix, outExpo, ROLE_LEN, ROLE_START, rolePos, seg, WHO_LEN
} from './ui-controllers.js'

const $ = (s, r = document) => r.querySelector(s)
const $$ = (s, r = document) => [...r.querySelectorAll(s)]
const root = document.documentElement
const moving = root.classList.contains('mo')
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches
const small = Math.min(innerWidth, innerHeight) < 700 || !fine

/* ---------------------------------------------------------------- isi yang dirakit */
const BRANDS = [
  [['lenos', 'Lenos'], ['', 'ZAELZO'], ['canio', 'Canio'], ['kunproduction', 'Kunproduction'], ['mandalia', 'Mandalia'], ['', 'SMK Bina Bangsa']],
  [['boboboyz', 'BoboBoyz'], ['aquanest', 'Aquanest'], ['', 'Putera Ningrat'], ['cilpa', 'CILPA'], ['lenos', 'Lenos'], ['', 'Al Muthi Creative']],
  [['mandalia', 'Mandalia'], ['kunproduction', 'Kunproduction'], ['', 'ZAELZO'], ['aquanest', 'Aquanest'], ['', 'SMK Bina Bangsa'], ['boboboyz', 'BoboBoyz']]
]
$('#rows').innerHTML = BRANDS.map((row) => {
  const one = row.map(([f, n]) => `<span class="lg lg-${f || 'txt lg-' + n.split(' ')[0].toLowerCase()}">${f ? `<img src="/about/assets/merek/${f}.webp?v=20261230b" alt="" loading="lazy" decoding="async">` : n}</span>`).join('')
  return `<div class="row"><div class="belt">${one + one}</div></div>`
}).join('')

const LETTERS = ['D', 'V', 'W', 'K']
const cards = $$('.card')
cards.forEach((c, i) => {
  const front = $('.cf', c)
  const name = $('h3', front).textContent
  front.insertAdjacentHTML('afterbegin', `<span class="cg">${glyphSvg(LETTERS[i])}</span>`)
  front.insertAdjacentHTML('beforeend', `<span class="cg cg-2">${glyphSvg(LETTERS[i])}</span><span class="ct2" aria-hidden="true">${name}</span>`)
  c.insertAdjacentHTML('beforeend', `<div class="cb" aria-hidden="true">${cardBack(i)}</div>`)
})
$('#minis').innerHTML = LETTERS.map((k) => `<i>${glyphSvg(k)}</i>`).join('')

for (const el of $$('[data-split]')) {
  const text = el.textContent
  el.innerHTML = `<span class="sr">${text}</span><span aria-hidden="true">${text.split(' ').map((w, i) => `<span class="wd"><span style="--i:${i}">${w}</span></span>`).join(' ')}</span>`
}
for (const el of $$('.dl')) {
  const wrap = (node) => {
    for (const n of [...node.childNodes]) {
      if (n.nodeType === 1) wrap(n)
      else {
        const f = document.createDocumentFragment()
        n.textContent.split(/(\s+)/).forEach((w) => {
          if (!w.trim()) f.append(w)
          else f.append(Object.assign(document.createElement('span'), { className: 'dw', textContent: w }))
        })
        n.replaceWith(f)
      }
    }
  }
  wrap(el)
}
$('.team-h').innerHTML = `<span class="sr">PERAN</span><span aria-hidden="true">${[...'PERAN'].map((c) => `<span>${c}</span>`).join('')}</span>`

/* ---------------------------------------------------------------- panggung */
const canvas = $('#stage')
let stage = null
let done = 0
const preNum = $('#preNum')
try {
  stage = createStage(canvas, { small, still: !moving, onProgress: () => done++ })
} catch {
  root.classList.add('no-gl')
}

/* ---------------------------------------------------------------- ukuran */
const el = {
  who: $('#siapa'), pin: $('.who-pin'), big: $('#big'), slot: $('.name-slot'), cue: $('#cue'), intro: $('.intro'), det: $('.det'), team: $('#peran'),
  award: $('#karya'), cap: $('#keahlian'), cardsT: $('.cards-t'), end: $('#ajakan'), foot: $('#kontak'), next: $('#nextp'), top: $('#top')
}
const introLines = $$('.intro-l .ln:not(.name) > span, .intro-r .ln > span')
const detLines = $$('.dl').map((l) => $$('.dw', l))
const teamLetters = $$('.team-h [aria-hidden] > span')
const roles = $$('.roles li')
const words = $$('#words > span')
const ribbon = $('#ribbon')
const M = {}
let step = 1

function measure() {
  const H = innerHeight
  const W = document.documentElement.clientWidth
  step = W < 700 ? 0.74 : 1
  if (moving) el.who.style.height = `${(WHO_LEN * step + 1) * 100}svh`
  const y = scrollY
  const pad = parseFloat(getComputedStyle(el.det).paddingLeft)
  const top = (e) => e.getBoundingClientRect().top + y
  M.H = H
  M.W = W
  M.vh = el.pin.offsetHeight
  M.who = top(el.who)
  M.whoEnd = M.who + el.who.offsetHeight
  M.award = top(el.award)
  M.cap = top(el.cap)
  M.capH = el.cap.offsetHeight
  M.ct = top(el.cardsT)
  M.ctH = el.cardsT.offsetHeight
  M.end = top(el.end)
  M.foot = top(el.foot)
  M.next = top(el.next)
  M.max = document.documentElement.scrollHeight - H
  M.words = words.map((w) => w.offsetTop)
  // Nama raksasa selebar layar yang nanti mengecil ke barisnya
  if (moving) {
    el.big.style.transform = 'none'
    el.big.style.fontSize = '100px'
    const size = ((W - pad * 2) / el.big.offsetWidth) * 100 * 1.012
    el.big.style.fontSize = size + 'px'
    const p = el.pin.getBoundingClientRect()
    const b = el.big.getBoundingClientRect()
    const s = el.slot.getBoundingClientRect()
    M.big = { k: s.width / b.width, x: s.left - b.left, y: s.top - p.top - (b.top - p.top) }
  }
  const cw = cards[0].offsetWidth
  const gap = W < 700 ? 14 : (W - pad * 2 - cw * 4) / 3
  M.card = { w: cw, gap }
  stage?.resize()
}

/* ---------------------------------------------------------------- gambar tiap bagian */
let lastRole = -1
function drawWho(v) {
  const { W } = M
  const a = seg(v, 0.28, 1.1)
  const out = seg(v, 5.0, 5.9)
  const b = M.big
  el.big.style.transform = `translate3d(${b.x * a}px,${b.y * a}px,0) scale(${mix(1, b.k, a)})`
  el.big.style.opacity = 1 - seg(v, 5.1, 5.6)
  el.cue.style.opacity = 1 - seg(v, 0.05, 0.35)
  introLines.forEach((l, i) => {
    const inn = ease(clamp((v - 0.72 - i * 0.05) / 0.42))
    const o = ease(clamp((out - i * 0.05) / 0.7))
    l.style.transform = `translate3d(0,${(1 - inn) * 112 - o * 112}%,0)`
  })
  el.intro.style.visibility = v > 6 ? 'hidden' : 'visible'

  const on = v > 5.7 && v < 9.7
  el.det.style.visibility = on ? 'visible' : 'hidden'
  if (on) {
    detLines.forEach((ws, i) => {
      const block = i > 2 ? 0.42 : 0
      ws.forEach((w, j) => {
        const inn = ease(clamp((v - 5.8 - block - (i % 3) * 0.09 - j * 0.07) / 1.0))
        const o = ease(clamp((v - 7.75 - block - (i % 3) * 0.07 - j * 0.05) / 1.05))
        w.style.transform = `translate3d(${((1 - inn) * 0.85 - o * 0.95) * W}px,0,0)`
        w.style.opacity = mix(0.25, 1, inn) * (1 - o * 0.75)
      })
    })
  }

  const tv = seg(v, 9.4, 10) * (1 - seg(v, 15.05, 15.5))
  el.team.style.opacity = tv
  el.team.classList.toggle('on', tv > 0.3)
  if (tv > 0) {
    const s = 1 - ease(clamp((v - 9.35) / 0.9))
    teamLetters.forEach((l, i) => (l.style.transform = `translate3d(${s * (i + 1) * 34}px,0,0)`))
    const pos = rolePos(v)
    const r = Math.floor(pos)
    if (r !== lastRole) {
      lastRole = r
      roles.forEach((li, i) => li.classList.toggle('on', i === r))
      $('#roleNo').textContent = String(r + 1).padStart(3, '0')
      $('#glyph').innerHTML = glyphSvg(roles[r].dataset.g)
      $('#glyph').getAnimations?.().forEach((x) => x.cancel())
      if (v > 9.4) $('#glyph').animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 520, easing: 'steps(5)' })
    }
    $('#roleBar').style.transform = `scaleX(${clamp((pos - r) * 1.08)})`
  }
}

function drawCards(p, t) {
  const { W, H, card } = M
  const narrow = W < 700
  const fan = ease(clamp((p - 0.06) / 0.26))
  cards.forEach((c, i) => {
    const o = i - 1.5
    const f = ease(clamp((p - 0.36 - i * 0.045) / 0.26))
    const fanX = o * (narrow ? W * 0.17 : card.w * 0.98)
    const slide = narrow ? mix(1.5, -1.5, ease(clamp((p - 0.58) / 0.36))) * (card.w + card.gap) : 0
    const x = mix(fanX * fan, o * (card.w + card.gap) + slide, f)
    const y = mix(mix((3 - i) * -2, Math.abs(o) * Math.abs(o) * 7 - 6, fan), 0, f) + Math.sin(t * 0.9 + i * 1.3) * 3 * fan
    const rz = mix(mix((3 - i) * -0.6, o * (narrow ? 7 : 8.5), fan), 0, f)
    const ry = f * 180
    c.style.transform = `translate3d(${x}px,${y}px,${Math.sin(f * Math.PI) * 120}px) rotateY(${ry}deg) rotateZ(${rz}deg)`
    c.style.zIndex = f > 0.5 ? 1 : i
  })
  void H
}

/* ---------------------------------------------------------------- putaran utama */
let paused = false
let charge = 0
let leaving = false
let clock = 0
let prev = 0
let lastKey = ''
let lastY = 0
let lastSolid = ''
let lenis = null

function frame(now) {
  requestAnimationFrame(frame)
  lenis?.raf(now)
  const dt = Math.min(0.1, (now - prev) / 1000 || 0.016)
  prev = now
  if (!paused) clock += dt
  const y = lenis ? lenis.scroll : scrollY
  const { H } = M
  const v = (y - M.who) / (M.vh * step)
  const inWho = y < M.whoEnd - 2

  if (inWho) drawWho(v)
  const blue = seg(y, M.cap - H * 0.95, M.cap - H * 0.3)
  const color = blendBg(y > M.foot ? 1 : blue)

  if (y > M.award - H && y < M.cap + H) {
    words.forEach((w, i) => {
      const c = M.award + M.words[i] - y - H * 0.5
      w.style.transform = `translate3d(${(i === 5 ? 0 : i % 2 ? -1 : 1) * c * 0.16}px,0,0)`
    })
    const solid = blue.toFixed(3)
    if (solid !== lastSolid) $('#words').style.setProperty('--solid', (lastSolid = solid))
  }
  if (y > M.cap - H && y < M.end + H * 0.4) {
    drawCards(clamp((y - M.ct) / (M.ctH - H)), clock)
    ribbon.style.strokeDashoffset = mix(330, -1010, clamp((y - M.cap + H * 0.1) / (M.end - M.cap)))
  }

  const mode = inWho ? 'who' : y > M.end - H && y < M.foot ? 'dots' : 'flat'
  const key = mode + color.join()
  if (stage && !document.hidden && y < M.foot + 4 && (mode !== 'flat' || key !== lastKey)) {
    stage.render({ mode, v, role: rolePos(v), rise: clamp((y - M.end + H * 0.95) / (H * 2.1)), up: clamp((y - M.foot + H) / H), color, t: clock, dt })
  }
  if (key !== lastKey) root.style.setProperty('--bg', `rgb(${color})`)
  lastKey = key

  const theme = headerTheme(M.foot - y, M.next - y)
  if (el.top.dataset.t !== theme) el.top.dataset.t = theme
  // Di HP, nama di pojok menyingkir saat membaca ke bawah supaya tidak menimpa judul
  if (Math.abs(y - lastY) > 2) {
    el.top.classList.toggle('hide', y > lastY && !inWho)
    lastY = y
  }
  $('#rail').style.transform = `translate3d(0,${clamp(y / M.max) * 200}%,0)`
}

/* ---------------------------------------------------------------- gerak masuk judul dan angka */
function reveals() {
  const io = new IntersectionObserver((list) => {
    for (const e of list) {
      if (!e.isIntersecting) continue
      io.unobserve(e.target)
      e.target.classList.add('in')
      const n = $('[data-count]', e.target)
      if (n) count(n)
    }
  }, { rootMargin: '0px 0px -12% 0px' })
  $$('[data-split], .cnt, .grp > div, .lst li').forEach((e) => io.observe(e))
}
function count(n) {
  const final = n.textContent
  const to = +n.dataset.count
  const t0 = performance.now()
  const tick = (now) => {
    const p = clamp((now - t0) / 900)
    n.textContent = p < 1 ? String(Math.round(outExpo(p) * to)).padStart(final.length, '0') : final
    if (p < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

/* ---------------------------------------------------------------- menu, suara, jeda */
function menu() {
  const btn = $('#menuBtn')
  const box = $('#menu')
  const set = (open) => {
    btn.setAttribute('aria-expanded', open)
    btn.firstElementChild.textContent = open ? 'TUTUP' : 'MENU'
    box.hidden = !open
  }
  btn.addEventListener('click', () => set(box.hidden))
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !box.hidden) {
      set(false)
      btn.focus()
    }
  })
  addEventListener('pointerdown', (e) => {
    if (!box.hidden && !box.contains(e.target) && !btn.contains(e.target)) set(false)
  })
  box.addEventListener('focusout', (e) => {
    if (e.relatedTarget && !box.contains(e.relatedTarget) && e.relatedTarget !== btn) set(false)
  })
  const mo = $('#motion')
  if (!moving) mo.hidden = true
  mo.addEventListener('click', () => {
    paused = !paused
    mo.setAttribute('aria-pressed', paused)
    mo.textContent = paused ? 'Lanjutkan gerak latar' : 'Jeda gerak latar'
    root.classList.toggle('paused', paused)
  })
}

function sound() {
  const btn = $('#sound')
  const path = $('#soundPath')
  let ctx, gain, raf
  let on = false
  let amp = 0
  const wave = () => {
    amp += ((on ? 1 : 0) - amp) * 0.12
    let d = ''
    for (let x = 3; x <= 21; x++) d += `${d ? 'L' : 'M'}${x} ${(12 + Math.sin(x * 0.9 + performance.now() * 0.006) * 3.4 * amp).toFixed(2)}`
    path.setAttribute('d', d)
    raf = on || amp > 0.01 ? requestAnimationFrame(wave) : (path.setAttribute('d', 'M3 12H21'), 0)
  }
  btn.addEventListener('click', () => {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext
      if (!AC) return
      ctx = new AC()
      gain = ctx.createGain()
      gain.gain.value = 0
      const low = ctx.createBiquadFilter()
      low.type = 'lowpass'
      low.frequency.value = 620
      low.connect(gain).connect(ctx.destination)
      for (const [f, g, w] of [[55, 0.5, 0.05], [82.4, 0.3, 0.07], [110, 0.22, 0.03], [164.8, 0.1, 0.09], [246.9, 0.05, 0.06]]) {
        const o = ctx.createOscillator()
        const k = ctx.createGain()
        const l = ctx.createOscillator()
        const lg = ctx.createGain()
        o.type = 'triangle'
        o.frequency.value = f
        k.gain.value = g
        l.frequency.value = w
        lg.gain.value = g * 0.6
        l.connect(lg).connect(k.gain)
        o.connect(k).connect(low)
        o.start()
        l.start()
      }
    }
    ctx.resume()
    on = !on
    gain.gain.setTargetAtTime(on ? 0.16 : 0, ctx.currentTime, 0.5)
    btn.setAttribute('aria-pressed', on)
    btn.setAttribute('aria-label', on ? 'Matikan suara latar' : 'Nyalakan suara latar')
    if (!raf) wave()
  })
  document.addEventListener('visibilitychange', () => ctx && on && (document.hidden ? ctx.suspend() : ctx.resume()))
}

/* ---------------------------------------------------------------- pindah peran, tautan, halaman berikutnya */
function roleButton() {
  const btn = $('#nextRole')
  btn.addEventListener('click', () => {
    if (!moving) return
    const v = (lenis.scroll - M.who) / (M.vh * step)
    const next = Math.floor(rolePos(v)) + 1
    const to = next > 3 ? M.whoEnd : M.who + (ROLE_START + next * ROLE_LEN + 0.4) * M.vh * step
    lenis.scrollTo(to, { duration: 1.6 })
  })
  if (!fine || !moving) return
  let x = 0
  let y = 0
  let tx = M.W ? M.W * 0.17 : 220
  let ty = 60
  el.team.addEventListener('pointermove', (e) => {
    tx = clamp(e.clientX, 80, M.W - 80) - M.W / 2
    ty = clamp(e.clientY, 80, M.H - 80) - M.vh / 2
  })
  const follow = () => {
    x += (tx - x) * 0.12
    y += (ty - y) * 0.12
    btn.style.setProperty('--x', x.toFixed(1) + 'px')
    btn.style.setProperty('--y', y.toFixed(1) + 'px')
    requestAnimationFrame(follow)
  }
  follow()
}

function anchors() {
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const t = $(a.getAttribute('href'))
    if (!t || !lenis) return
    e.preventDefault()
    lenis.scrollTo(a.id === 'up' || a.classList.contains('skip') ? 0 : t, { duration: 1.8 })
    if (a.classList.contains('skip')) {
      t.tabIndex = -1
      t.focus({ preventScroll: true })
    }
  }))
}

function nextPage() {
  const bar = $('#charge')
  const draw = () => (bar.style.transform = `scaleX(${charge})`)
  const push = (dy) => {
    if (leaving) return
    const bottom = lenis.scroll >= M.max - 3
    charge = computeNextPageCharge(charge, dy, bottom)
    draw()
    if (charge >= 1) {
      leaving = true
      root.classList.add('leave')
      setTimeout(() => (location.href = el.next.href), 420)
    }
  }
  addEventListener('wheel', (e) => push(e.deltaY), { passive: true })
  let ty = 0
  addEventListener('touchstart', (e) => (ty = e.touches[0].clientY), { passive: true })
  addEventListener('touchmove', (e) => {
    push((ty - e.touches[0].clientY) * 1.6)
    ty = e.touches[0].clientY
  }, { passive: true })
  setInterval(() => {
    if (!leaving && charge > 0) {
      charge = Math.max(0, charge - 0.03)
      draw()
    }
  }, 120)
  addEventListener('pageshow', () => {
    leaving = false
    charge = 0
    draw()
    root.classList.remove('leave')
  })
}

/* ---------------------------------------------------------------- mulai */
async function preload() {
  const t0 = performance.now()
  let shown = 0
  let ready = false
  const jobs = Promise.allSettled([stage ? stage.ready : 0, document.fonts.ready, document.fonts.load('500 100px "Host Grotesk"'), document.fonts.load('italic 400 40px "Host Grotesk"')])
  const tick = () => {
    const goal = ready ? 100 : Math.min(92, 18 + done * 24 + (performance.now() - t0) / 90)
    shown = Math.min(goal, shown + Math.max(0.6, (goal - shown) * 0.09))
    preNum.textContent = Math.round(shown)
    if (shown < 100) requestAnimationFrame(tick)
  }
  if (moving) tick()
  await Promise.race([jobs, new Promise((r) => setTimeout(r, 9000))])
  ready = true
  if (moving) await new Promise((r) => setTimeout(r, Math.max(120, 900 - (performance.now() - t0))))
}

async function start() {
  menu()
  sound()
  roleButton()
  await preload()
  measure()
  if (!moving) {
    root.classList.add('ready')
    $('#glyph').innerHTML = ''
    const paint = () => {
      measure()
      stage?.render({ mode: 'who', v: 2.7, color: [0, 0, 0], t: 4, dt: 0 })
    }
    paint()
    addEventListener('resize', paint)
    const theme = () => (el.top.dataset.t = headerTheme(M.foot - scrollY, M.next - scrollY))
    addEventListener('scroll', theme, { passive: true })
    return
  }
  stage?.compile()
  lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.9, autoRaf: false })
  if (scrollY < 4) scrollTo(0, 0)
  let t
  const again = () => {
    clearTimeout(t)
    t = setTimeout(() => {
      measure()
      lenis.resize()
    }, 120)
  }
  addEventListener('resize', again)
  addEventListener('load', again)
  addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse') stage?.pointer((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1)
  }, { passive: true })
  anchors()
  nextPage()
  reveals()
  requestAnimationFrame((n) => {
    prev = n
    frame(n)
    root.classList.add('ready')
    root.classList.remove('wait')
  })
  if (location.hash && $(location.hash)) lenis.scrollTo($(location.hash), { immediate: true })
}
start()
