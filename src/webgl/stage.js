// DOM stays here. The transferable canvas lets the worker compile shaders and
// draw frames without blocking the student's scrolling, typing or media controls.
export function createStage(slots) {
  const canvas = document.createElement('canvas')
  canvas.setAttribute('aria-hidden', 'true')
  if (!canvas.transferControlToOffscreen || !navigator.onLine) throw Error('Gunakan gambar statis')
  const worker = new Worker(document.querySelector('[data-renderer]').dataset.renderer, { type: 'module' })
  const surface = canvas.transferControlToOffscreen()
  let active,
    paused = false,
    pillar = 0,
    disposed = false,
    observed = false
  const observer = new IntersectionObserver(updateScene)
  const resize = new ResizeObserver(updateScene)
  function updateScene() {
    if (disposed) return
    const next = slots.find((el) => {
      const r = el.getBoundingClientRect()
      return r.bottom > 0 && r.top < innerHeight
    })
    if (active !== next) {
      if (active) {
        active.classList.remove('live')
        resize.unobserve(active)
        canvas.remove()
      }
      active = next
      if (active) {
        active.append(canvas)
        resize.observe(active)
      }
    }
    if (!active || document.hidden || document.querySelector('dialog[open]')) {
      worker.postMessage({ type: 'sleep' })
      return
    }
    const rect = active.getBoundingClientRect()
    const width = active.clientWidth,
      height = active.clientHeight
    if (!width || !height) return
    const dpr = Math.min(2, devicePixelRatio, 1650 / Math.max(width, height))
    worker.postMessage({
      type: 'view',
      width,
      height,
      dpr,
      mode: active.dataset.scene,
      paused,
      pillar,
      offset: (rect.top + rect.height / 2 - innerHeight / 2) / innerHeight,
      scroll: scrollY,
    })
  }
  function pointer(e) {
    if (active && !paused && !disposed)
      worker.postMessage({
        type: 'point',
        x: (e.clientX / innerWidth) * 2 - 1,
        y: (e.clientY / innerHeight) * 2 - 1,
      })
  }
  const dialogs = new MutationObserver((records) => {
    if (records.some((r) => r.target.tagName === 'DIALOG')) updateScene()
  })
  function dispose() {
    if (disposed) return
    disposed = true
    observer.disconnect()
    resize.disconnect()
    dialogs.disconnect()
    document.removeEventListener('visibilitychange', updateScene)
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
  slots.forEach((el) => observer.observe(el))
  dialogs.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] })
  addEventListener('pointermove', pointer, { passive: true })
  document.addEventListener('visibilitychange', updateScene)
  return {
    update(stop, index) {
      if (disposed) return
      if (!observed || !stop || !paused) {
        paused = stop
        pillar = index
        observed = true
        updateScene()
      }
    },
    dispose,
  }
}
