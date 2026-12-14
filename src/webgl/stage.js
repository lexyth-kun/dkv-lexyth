// DOM stays here. The transferable canvas lets the worker compile shaders and
// draw frames without blocking the student's scrolling, typing or media controls.
export function createStage(slots, schedule) {
  const canvas = document.createElement('canvas')
  canvas.setAttribute('aria-hidden', 'true')
  if (!canvas.transferControlToOffscreen || !navigator.onLine) throw Error('Gunakan gambar statis')
  const worker = new Worker(document.querySelector('[data-renderer]').dataset.renderer, { type: 'module' })
  const surface = canvas.transferControlToOffscreen()
  let active,
    sleeping = true,
    disposed = false
  const observer = new IntersectionObserver(schedule)
  const resize = new ResizeObserver(schedule)
  function sleep() {
    if (!sleeping && !disposed) worker.postMessage({ type: 'sleep' })
    sleeping = true
  }
  function measure(pillar, opening) {
    if (disposed) return
    let rect
    const next = slots.find((el) => {
      rect = el.getBoundingClientRect()
      return rect.bottom > 0 && rect.top < innerHeight
    })
    const width = next?.clientWidth,
      height = next?.clientHeight
    const view = width &&
      height && {
        type: 'view',
        width,
        height,
        dpr: Math.min(2, devicePixelRatio, 1650 / Math.max(width, height)),
        mode: next.dataset.scene,
        pillar,
        opening,
        offset: (rect.top + rect.height / 2 - innerHeight / 2) / innerHeight,
        scroll: scrollY,
      }
    return () => {
      if (active !== next) {
        active?.classList.remove('live')
        canvas.remove()
        active = next
        active?.append(canvas)
      }
      if (!view) return sleep()
      sleeping = false
      worker.postMessage(view)
    }
  }
  function pointer(e) {
    if (!sleeping && !disposed)
      worker.postMessage({
        type: 'point',
        x: (e.clientX / innerWidth) * 2 - 1,
        y: (e.clientY / innerHeight) * 2 - 1,
      })
  }
  function dispose() {
    if (disposed) return
    disposed = true
    observer.disconnect()
    resize.disconnect()
    removeEventListener('pointermove', pointer)
    active?.classList.remove('live')
    canvas.remove()
    worker.postMessage({ type: 'dispose' })
    setTimeout(() => worker.terminate(), 500)
  }
  worker.onmessage = (e) => {
    if (e.data === 'fallback') dispose()
    else if (e.data === active?.dataset.scene && !disposed) active.classList.add('live')
  }
  worker.onerror = dispose
  worker.postMessage({ type: 'init', surface }, [surface])
  for (const el of slots) {
    observer.observe(el)
    resize.observe(el)
  }
  addEventListener('pointermove', pointer, { passive: true })
  return { measure, sleep, dispose }
}
