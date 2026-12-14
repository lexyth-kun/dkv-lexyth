import { reveals } from './reveals.js'

const root = document.documentElement
const fine = matchMedia('(hover: hover) and (pointer: fine)')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')

// Keep native scrolling for touch, zoom, nested scroll areas, keys and anchors.
// Integrate fractional pixels at a frame-rate independent 0.085 per 60 Hz frame.
function inertia(schedule) {
  let target, position, last
  function cancel() {
    target = undefined
  }
  function wheel(e) {
    if (
      !e.cancelable ||
      reduced.matches ||
      e.defaultPrevented ||
      e.ctrlKey ||
      e.shiftKey ||
      !e.deltaY ||
      Math.abs(e.deltaX) > Math.abs(e.deltaY) ||
      e.target.closest?.('dialog,textarea,select,input,.receipt,[contenteditable]')
    )
      return
    if (target == null) {
      position = scrollY
      target = position
      last = performance.now() - 16
    }
    target += e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1)
    e.preventDefault()
    schedule()
  }
  for (const event of ['keydown', 'pointerdown', 'touchstart', 'pagehide'])
    addEventListener(event, cancel, { passive: true })
  return {
    enable(on) {
      cancel()
      if (on) addEventListener('wheel', wheel, { passive: false })
      else removeEventListener('wheel', wheel)
    },
    step(now) {
      if (target == null) return
      if (Math.abs(scrollY - position) > 1) return cancel()
      target = Math.max(0, Math.min(root.scrollHeight - innerHeight, target))
      const delta = Math.max(1, Math.min(64, now - last))
      last = now
      position += (target - position) * (1 - (1 - 0.085) ** (delta * 0.06))
      if (Math.abs(target - position) < 0.5) {
        position = target
        cancel()
      } else schedule()
      window.scrollTo({ top: position, behavior: 'instant' })
    },
  }
}

// Clone text visually with a pseudo element so accessible names and textContent stay intact.
export function labels(host) {
  for (const control of host.querySelectorAll('.pill,.button')) {
    const node = control.firstChild
    if (node?.nodeType !== Node.TEXT_NODE || !node.textContent.trim()) continue
    const label = node.textContent.trim()
    const roll = document.createElement('span')
    const copy = document.createElement('span')
    roll.className = 'roll'
    copy.dataset.label = copy.textContent = label.replace(/\s*[↓↗→↑]$/, '')
    roll.append(copy)
    node.replaceWith(roll)
    if (copy.textContent !== label) {
      const arrow = document.createElement('span')
      arrow.setAttribute('aria-hidden', 'true')
      arrow.textContent = label.at(-1)
      control.append(arrow)
    }
  }
}

function pointerEffects(schedule) {
  const badge = document.createElement('div')
  badge.className = 'cursor-badge'
  badge.setAttribute('aria-hidden', 'true')
  document.body.append(badge)
  const video = document.querySelector('#reelVideo')
  let active, magnet, x, y, px, py
  function reset() {
    active = magnet = null
    schedule()
  }
  function track(e) {
    if (e.pointerType === 'touch') return reset()
    const item = e.target.closest('.lesson > button,.reel-frame,.next')
    const button = e.target.closest('#topbar .circle,#topbar .pill,.button')
    if (!item && !button && !active && !magnet) return
    x = e.clientX
    y = e.clientY
    if (!active) {
      px = x
      py = y
    }
    active = item
    magnet = button
    schedule()
  }
  let previous
  function clear() {
    previous?.style.removeProperty('translate')
    previous = null
    badge.classList.remove('shown')
  }
  video?.addEventListener('play', schedule)
  video?.addEventListener('pause', schedule)
  return {
    enable(on) {
      clear()
      reset()
      for (const [type, handler] of [
        ['pointermove', track],
        ['pointerover', track],
        ['pointerleave', reset],
        ['keydown', reset],
      ]) {
        if (on) document.addEventListener(type, handler, { passive: true })
        else document.removeEventListener(type, handler)
      }
    },
    measure() {
      const hovered = active?.matches(':hover') ? active : null
      const label =
        hovered &&
        (hovered.matches('.next')
          ? 'BUKA'
          : hovered.matches('.reel-frame')
            ? video.paused
              ? 'PUTAR'
              : 'JEDA'
            : 'LIHAT')
      const control = magnet?.matches(':hover') ? magnet : hovered?.querySelector('.cover img')
      let offset, placement
      if (control) {
        const r = (magnet || hovered).getBoundingClientRect()
        const dx = (x - r.left) / r.width - 0.5
        const dy = (y - r.top) / r.height - 0.5
        const strength = (magnet ? 5 : 6) / Math.max(0.5, Math.hypot(dx, dy))
        offset = `${dx * strength}px ${dy * strength}px`
      }
      if (label) {
        px += (x - px) * 0.24
        py += (y - py) * 0.24
        if (Math.abs(x - px) + Math.abs(y - py) > 0.2) schedule()
        placement = `translate3d(${Math.min(innerWidth - 108, px + 18)}px,${Math.min(innerHeight - 46, py + 18)}px,0)`
      }
      return () => {
        if (control !== previous) previous?.style.removeProperty('translate')
        if (control) control.style.translate = offset
        previous = control
        badge.classList.toggle('shown', !!label)
        if (label) {
          if (badge.textContent !== label) badge.textContent = label
          badge.style.transform = placement
        }
      }
    },
  }
}

export function interactions(home, inversion) {
  const toggle = document.querySelector('#motion')
  let paused,
    manual = false,
    blocked,
    queued = false
  const wheel = inertia(schedule)
  const pointer = pointerEffects(schedule)
  const cards = reveals(schedule)
  const measureHeader = inversion(schedule)
  const low =
    navigator.connection?.saveData || navigator.deviceMemory <= 2 || navigator.hardwareConcurrency < 2
  function schedule() {
    if (queued) return
    queued = true
    requestAnimationFrame(frame)
  }
  function frame(now) {
    queued = false
    wheel.step(now)
    const height = innerHeight
    const header = measureHeader()
    const depth = !paused && !blocked && cards.measure(height)
    const hover = fine.matches && !paused && pointer.measure()
    const scene = studio?.measure(height, paused, blocked)
    // All element geometry has been sampled before any visual styles are touched.
    header()
    if (depth) depth()
    if (hover) hover()
    scene?.()
  }
  function sync() {
    paused = manual || reduced.matches || low
    blocked = document.hidden || !!document.querySelector('dialog[open]')
    root.classList.toggle('paused', paused)
    if (toggle) {
      toggle.hidden = reduced.matches || low
      toggle.setAttribute('aria-label', paused ? 'Putar gerakan' : 'Jeda gerakan')
      toggle.firstElementChild.className = paused ? 'play-symbol' : 'pause-symbol'
    }
    if (paused) {
      cards.stop()
      studio?.settle()
    }
    if (blocked || paused) studio?.sleep()
    wheel.enable(fine.matches && !paused && !blocked)
    pointer.enable(fine.matches && !paused && !document.hidden)
    schedule()
  }
  labels(document)
  const studio = home?.(schedule, reduced.matches || low)
  if (toggle)
    toggle.onclick = () => {
      manual = !manual
      sync()
    }
  new MutationObserver((records) => {
    const dialogs = records.filter((r) => r.target.tagName === 'DIALOG')
    if (!dialogs.length) return
    for (const { target } of dialogs) if (target.open) labels(target)
    sync()
  }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] })
  for (const el of document.querySelectorAll('#btnSubmitTask,.button[data-copy],#copyCode')) {
    new MutationObserver(() => labels(el.parentElement)).observe(el, { childList: true })
  }
  document.addEventListener('visibilitychange', sync)
  reduced.addEventListener('change', sync)
  fine.addEventListener('change', sync)
  addEventListener('scroll', schedule, { passive: true })
  addEventListener('resize', schedule)
  sync()
  root.classList.add('anim-ready')
}
