import { $, $$, yieldTask } from './shell.js'
import { headline } from './reveals.js'

function preload() {
  const loader = $('.loader')
  try {
    if (location.hash || sessionStorage.getItem('dkv-intro')) return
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
  const start = 830
  headline($('.hero'), start)
  loader.animate([{ transform: 'none' }, { transform: 'translateY(-100%)' }], {
    delay: 775,
    duration: 460,
    fill: 'forwards',
    easing: 'cubic-bezier(.76,0,.24,1)',
  }).onfinish = () => loader.remove()
  setTimeout(() => loader.remove(), 1400)
  return performance.timeOrigin + performance.now() + start
}

const clamp = (t) => Math.max(0, Math.min(1, t))

export function motion(schedule, initiallyPaused) {
  const cue = $('.cue'),
    reel = $('.reel'),
    frame = $('.reel-frame'),
    manifesto = $('.manifesto'),
    lines = $$('.manifest-line span'),
    deck = $('.studio'),
    pillars = $$('.pillars li')
  let opening = initiallyPaused ? 0 : preload()
  let stage,
    loading = false,
    expansion = 0
  function settle() {
    opening = 0
    $('.loader')?.remove()
    for (const key of ['--reel-scale', '--crop', '--settled']) frame.style.removeProperty(key)
    for (const line of lines) line.style.removeProperty('transform')
    for (const li of pillars) li.classList.remove('current')
  }
  async function loadStage() {
    if (loading || !navigator.onLine) return
    loading = true
    await yieldTask()
    if (document.readyState !== 'complete')
      await new Promise((resolve) => addEventListener('load', resolve, { once: true }))
    try {
      const { createStage } = await import('../webgl/stage.js')
      stage = createStage($$('[data-scene]'), schedule)
      schedule()
      addEventListener('pagehide', (e) => {
        if (!e.persisted) stage.dispose()
      })
    } catch {
      document.documentElement.classList.add('static-art')
    }
  }
  addEventListener('keydown', () => $('.loader')?.remove(), { once: true })
  const visibility = new IntersectionObserver(schedule)
  for (const el of [reel, manifesto, deck]) visibility.observe(el)
  return {
    settle,
    sleep: () => stage?.sleep(),
    measure(height, paused, blocked) {
      const top = reel.getBoundingClientRect().top
      const hideCue = top < 140
      if (paused || blocked)
        return () => {
          cue.hidden = hideCue
        }
      const m = manifesto.getBoundingClientRect()
      const d = deck.getBoundingClientRect()
      const progress = clamp((height - top) / (0.85 * height))
      expansion += (progress - expansion) * 0.24
      if (Math.abs(expansion - progress) < 0.001) expansion = progress
      else schedule()
      const active = Math.min(3, Math.floor(clamp(-d.top / Math.max(1, d.height - height)) * 4))
      const render = stage?.measure(active, opening)
      return () => {
        if (!loading) loadStage()
        if (cue.hidden !== hideCue) cue.hidden = hideCue
        frame.style.setProperty('--reel-scale', 0.76 + 0.24 * expansion)
        frame.style.setProperty('--crop', (1 - expansion) * 32 + 'px')
        frame.style.setProperty('--settled', clamp((expansion - 0.52) / 0.48))
        lines.forEach((line, i) => {
          const shift = 105 * (1 - clamp((height - m.top) / (0.56 * height) - 0.08 * i))
          line.style.transform = shift ? `translateY(${shift}%)` : 'none'
        })
        pillars.forEach((li, i) => li.classList.toggle('current', i === active))
        render?.()
      }
    },
  }
}
