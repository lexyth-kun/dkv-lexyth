const easing = 'cubic-bezier(.16,1,.3,1)'
const running = new Set()
const seen = new WeakSet()
const nearby = new Set()

// Only animate from a temporary pose. The underlying layout is always the final frame.
function enter(el, from, delay = 0, duration = 820, to = {}) {
  const animation = el.animate([from, to], { duration, delay, easing, fill: 'backwards' })
  running.add(animation)
  animation.onfinish = animation.oncancel = () => running.delete(animation)
}

function settle(container) {
  for (const animation of running) if (container.contains(animation.effect.target)) animation.cancel()
}

function rise(el, delay, duration) {
  enter(el, { opacity: 0, transform: 'translateY(16px)' }, delay, duration)
}

export function headline(section, start) {
  section
    .querySelectorAll('.mask > span')
    .forEach((line, i) => enter(line, { transform: 'translateY(112%)' }, start + i * 70))
  section
    .querySelectorAll('.intro p, .button, .cue')
    .forEach((el, i) =>
      enter(
        el,
        { opacity: 0, transform: 'translateY(20px)', clipPath: 'inset(0 0 80% 0)' },
        start + 200 + i * 70,
        620,
        { opacity: 1, transform: 'none', clipPath: 'inset(0)' },
      ),
    )
}

function reveal(card, delay, fast = false) {
  if (card.matches(':focus-within') || document.documentElement.classList.contains('paused')) return
  const duration = fast ? 420 : 820
  const frame = card.querySelector('.cover, .media') || card
  const round = frame === card ? '22px' : '16px'
  enter(
    frame,
    {
      opacity: 0,
      transform: 'translateY(42px) scale(.97)',
      clipPath: `inset(10% 0 0 0 round ${round})`,
    },
    delay,
    duration,
    { opacity: 1, transform: 'none', clipPath: `inset(0 round ${round})` },
  )
  const image = frame.querySelector('img')
  if (image) enter(image, { scale: '1.16' }, delay, duration)
  card
    .querySelectorAll('.caption > *, :scope.work > :is(.index,h3,small,p,details,.quick)')
    .forEach((el, i) => rise(el, delay + 60 + i * 25, fast ? 320 : 620))
}

// Replay even if a filter keeps the same element in place.
export function replay(cards) {
  cards.forEach((card, i) => {
    seen.add(card)
    settle(card)
    reveal(card, i * 35, true)
  })
}

export function reveals(schedule) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        const depth = target.matches('.featured .lesson')
        if (depth) {
          if (isIntersecting) nearby.add(target)
          else nearby.delete(target)
        }
        if (!isIntersecting) continue
        if (!depth) observer.unobserve(target)
        if (seen.has(target)) continue
        seen.add(target)
        if (document.documentElement.classList.contains('paused')) continue
        if (target.matches('.cta')) headline(target, 0)
        else if (target.matches('.footer')) enter(target, { transform: 'translateY(56px)' }, 0, 720)
        else {
          const columns = target.matches('.catalog .lesson') ? 1080 : 768
          const right = target.matches('.offset, .receipt, .work:nth-child(even)')
          reveal(target, right && innerWidth > columns ? 90 : 0)
        }
      }
      schedule()
    },
    { rootMargin: '120px 0px' },
  )
  document.querySelectorAll('.lesson,.paper,.cta,.page-index .footer').forEach((el) => observer.observe(el))
  const gallery = document.querySelector('#results')
  if (gallery) {
    document.querySelector('.semesters').addEventListener('click', (e) => {
      if (e.target.closest('[data-sem]')) replay([...gallery.querySelectorAll('.work')])
    })
    new MutationObserver((records) => {
      for (const record of records) {
        for (const el of record.removedNodes) if (el.matches?.('.work')) observer.unobserve(el)
        for (const el of record.addedNodes) if (el.matches?.('.work')) observer.observe(el)
      }
    }).observe(gallery, { childList: true })
  }
  document.addEventListener('focusin', (e) => {
    const card = e.target.closest('.lesson,.paper,.work,.hero,.cta,.footer')
    if (card) settle(card)
  })
  return {
    stop() {
      settle(document)
      for (const img of document.querySelectorAll('.featured .cover img'))
        img.style.removeProperty('transform')
    },
    measure(height) {
      const shifts = []
      for (const card of nearby) {
        if (card.hidden) continue
        const rect = card.getBoundingClientRect()
        const progress = Math.min(1, Math.max(0, (height - rect.top) / (height + rect.height)))
        shifts.push([card.querySelector('img'), (progress - 0.5) * 12])
      }
      return () => {
        for (const [image, y] of shifts) image.style.transform = `translateY(${y.toFixed(3)}%)`
      }
    },
  }
}
