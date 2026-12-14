import { interactions } from './interactions.js'
export const $ = (selector, parent = document) => parent.querySelector(selector)
export const $$ = (selector, parent = document) => Array.from(parent.querySelectorAll(selector))
export const yieldTask = () =>
  globalThis.scheduler?.yield?.() ?? new Promise((resolve) => setTimeout(resolve, 0))
let timer
export function notify(message) {
  const box = $('#notice')
  box.textContent = message
  clearTimeout(timer)
  timer = setTimeout(() => (box.textContent = ''), 4200)
}
export function dialogSetup(dialog) {
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog || event.target.closest('[data-close]')?.closest('dialog') === dialog)
      dialog.close()
  })
  dialog.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab' || event.target.closest('dialog') !== dialog) return
    const items = $$(
      'a[href],button:enabled,summary,input:enabled,textarea:enabled,select:enabled,[tabindex="0"],video[controls],iframe',
      dialog,
    ).filter((el) => el.getClientRects().length && el.tabIndex !== -1)
    if (!items.length) return
    const first = items[0],
      last = items.at(-1)
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  })
  return dialog
}
// Keep dialog contents in the top layer until the native close transition ends.
export function afterClose(dialog, cleanup) {
  dialog.addEventListener('close', async () => {
    await Promise.allSettled(dialog.getAnimations().map((animation) => animation.finished))
    if (!dialog.open) cleanup()
  })
}
export async function copyText(value, host = document.body) {
  try {
    await navigator.clipboard.writeText(value)
    return true
  } catch {
    const field = document.createElement('textarea')
    field.value = value
    host.append(field)
    field.select()
    try {
      return document.execCommand('copy')
    } catch {
      return false
    } finally {
      field.remove()
    }
  }
}
function menuSetup() {
  const button = $('#menuBtn'),
    menu = dialogSetup($('#menu'))
  button.onclick = () => {
    button.setAttribute('aria-expanded', 'true')
    menu.showModal()
    $('a', menu).focus()
  }
  menu.onclose = () => {
    button.setAttribute('aria-expanded', 'false')
    button.focus({ preventScroll: true })
  }
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) menu.close()
  })
}
function inversion(schedule) {
  const bar = $('#topbar')
  const wordmark = $('.brand', bar)
  wordmark.dataset.wordmark = wordmark.textContent
  const surfaces = $$('[data-tone]:not(header)').reverse()
  const io = new IntersectionObserver(schedule)
  surfaces.forEach((el) => io.observe(el))
  return () => {
    const y = bar.getBoundingClientRect().bottom - 20
    const surface = surfaces.find((el) => {
      const r = el.getBoundingClientRect()
      return r.top <= y && r.bottom > y
    })
    const tone = surface?.dataset.tone || 'light'
    const over = scrollY > 80
    return () => {
      if (bar.dataset.tone !== tone) bar.dataset.tone = tone
      bar.classList.toggle('over-content', over)
    }
  }
}
function chargeNext() {
  const next = $('.next')
  let amount = 0,
    timeout,
    touch,
    armed = false
  const end = () => innerHeight + scrollY >= document.documentElement.scrollHeight - 2
  function reset() {
    amount = 0
    armed = false
    next.style.setProperty('--charge', 0)
  }
  function charge(delta) {
    if (!end() || delta <= 0 || $('dialog[open]') || document.documentElement.classList.contains('paused')) {
      reset()
      return
    }
    clearTimeout(timeout)
    timeout = setTimeout(reset, 850)
    if (!armed) {
      armed = true
      return
    }
    amount += Math.min(delta, 80)
    next.style.setProperty('--charge', Math.min(1, amount / 480))
    if (amount >= 480) {
      reset()
      location.assign(next.href)
    }
  }
  addEventListener(
    'wheel',
    (e) => {
      if (!e.ctrlKey) charge(e.deltaY)
    },
    { passive: true },
  )
  next.addEventListener(
    'touchstart',
    (e) => {
      touch = e.touches[0].clientY
      armed = end()
    },
    { passive: true },
  )
  next.addEventListener(
    'touchmove',
    (e) => {
      let y = e.touches[0].clientY
      charge((touch - y) * 2)
      touch = y
    },
    { passive: true },
  )
}
export function shell(home) {
  menuSetup()
  interactions(home, inversion)
  chargeNext()
  if ('serviceWorker' in navigator)
    navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' }).catch(() => {})
  const install = $('#install')
  addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    install.hidden = false
    install.onclick = async () => {
      await e.prompt()
      install.hidden = true
    }
  })
  addEventListener('offline', () => notify('Koneksi terputus. Materi yang tersimpan masih bisa dibuka.'))
  addEventListener('online', () => notify('Kembali terhubung.'))
}
