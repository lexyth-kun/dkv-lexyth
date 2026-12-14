import { $, $$, reduced, yieldTask } from './shell.js'

function preload() {
  const loader = $('.loader')
  try {
    if (reduced.matches || location.hash || sessionStorage.getItem('dkv-intro')) return
    sessionStorage.setItem('dkv-intro', '1')
  } catch {
    return
  }
  // Roll three independent digit strips on the compositor. Avoid relayout
  // on each frame while fonts, images and the worker are starting up.
  const counter = $('span', loader)
  counter.replaceChildren()
  for (const [index, cycles] of [1, 10, 20].entries()) {
    const strip = document.createElement('i')
    strip.textContent = Array.from({ length: cycles + 1 }, (_, n) => n % 10).join('\n')
    counter.append(strip)
    strip.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-' + cycles + 'em)' }], {
      delay: index === 0 ? 560 : 0,
      duration: index === 0 ? 160 : 720,
      fill: 'forwards',
      easing: 'cubic-bezier(.17,.5,.36,1)',
    })
  }
  loader.hidden = false
  loader
    .animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-100%)' }], {
      delay: 775,
      duration: 210,
      fill: 'forwards',
      easing: 'ease-out',
    })
    .finished.then(() => loader.remove())
  setTimeout(() => loader.remove(), 1050)
  addEventListener('keydown', () => loader.remove(), { once: true })
}
export async function motion() {
  preload()
  const root = document.documentElement,
    button = $('#motion')
  let paused = reduced.matches,
    stage,
    queued = false
  const scenes = $$('[data-scene]')
  const cue = $('.cue'),
    reel = $('.reel-frame'),
    lines = $$('.manifest-line span'),
    deck = $('.studio')
  function frame() {
    queued = false
    const h = innerHeight
    const clamp = (t) => Math.min(1, Math.max(0, t))
    const r = $('.reel').getBoundingClientRect()
    const m = $('.manifesto').getBoundingClientRect()
    const d = deck.getBoundingClientRect()
    // Retire the link before the fixed controls cover it.
    const hideCue = r.top < 140
    if (cue.hidden !== hideCue) cue.hidden = hideCue
    const p = paused ? 1 : clamp((h - r.top) / (0.85 * h))
    reel.style.setProperty('--reel-scale', 0.76 + 0.24 * p)
    reel.style.setProperty('--crop', (1 - p) * 24 + 'px')
    lines.forEach((line, i) => {
      line.style.transform = `translateY(${paused ? 0 : 105 * (1 - clamp((h - m.top) / (0.56 * h) - 0.08 * i))}%)`
    })
    const active = Math.min(3, Math.floor(clamp(-d.top / (d.height - h)) * 4))
    $$('.studio li').forEach((el, i) => el.classList.toggle('current', !paused && i === active))
    stage?.update(paused, active)
  }
  function schedule() {
    if (!queued) {
      queued = true
      requestAnimationFrame(frame)
    }
  }
  function sync(value, initial = false) {
    paused = value
    root.classList.toggle('paused', paused)
    button.setAttribute('aria-label', paused ? 'Putar gerakan' : 'Jeda gerakan')
    button.firstElementChild.className = paused ? 'play-symbol' : 'pause-symbol'
    if (!initial) schedule()
  }
  button.onclick = () => sync(!paused)
  reduced.onchange = (e) => sync(e.matches)
  sync(paused, true)
  // Observe after layout instead of forcing a synchronous measurement on first paint.
  const visibility = new IntersectionObserver(schedule)
  visibility.observe($('.reel'))
  visibility.observe(deck)
  addEventListener('scroll', schedule, { passive: true })
  addEventListener('resize', schedule)
  const low =
    navigator.connection?.saveData || navigator.deviceMemory <= 2 || navigator.hardwareConcurrency < 2
  if (low || paused || !navigator.onLine) {
    button.hidden = true
    sync(true, true)
    return
  }
  await yieldTask()
  if (document.readyState !== 'complete')
    await new Promise((resolve) => addEventListener('load', resolve, { once: true }))
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  try {
    const { createStage } = await import('../webgl/stage.js')
    stage = await createStage(scenes)
    schedule()
    addEventListener('pagehide', (e) => {
      if (!e.persisted) stage.dispose()
    })
  } catch {
    root.classList.add('static-art')
  }
}
