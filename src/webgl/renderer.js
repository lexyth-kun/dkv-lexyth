import { WebGLRenderer, PerspectiveCamera, Scene } from 'three'
import { optics, film } from './optics.js'
const camera = new PerspectiveCamera(33, 1, 0.1, 40)
const scene = new Scene()
let renderer,
  lens,
  strip,
  view,
  ready = false,
  raf = 0,
  showing = '',
  last = 0,
  elapsed = 0
let x = 0,
  y = 0,
  tx = 0,
  ty = 0,
  phase = 0,
  velocity = 0
function request() {
  if (ready && view && !raf) raf = requestAnimationFrame(draw)
}
async function initialize(canvas) {
  try {
    const context = canvas.getContext('webgl2', { alpha: true, antialias: true })
    if (!context) throw Error('WebGL2')
    renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true })
    canvas.addEventListener('webglcontextlost', () => self.postMessage('fallback'))
    lens = optics()
    strip = film('#1735ff')
    scene.add(lens, strip)
    await renderer.compileAsync(scene, camera)
    ready = true
    request()
  } catch {
    self.postMessage('fallback')
  }
}
function draw(now) {
  raf = 0
  if (!view || !ready) return
  const { width, height, dpr, mode, pillar } = view
  if (
    renderer.domElement.width !== Math.floor(width * dpr) ||
    renderer.domElement.height !== Math.floor(height * dpr)
  ) {
    renderer.setPixelRatio(dpr)
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    camera.position.z = 8.5 / Math.min(1, camera.aspect)
  }
  const dt = Math.min(0.04, (now - last) * 0.001)
  elapsed += dt
  const follow = 1 - Math.exp(-dt * 5)
  x += (tx - x) * follow
  y += (ty - y) * follow
  phase += (pillar - phase) * (1 - Math.exp(-dt * 9))
  velocity *= Math.exp(-dt * 6)
  last = now
  const drift = Math.sin(elapsed * 0.82) * 0.054
  const delta = Math.max(-1, Math.min(1, view.offset))
  const age = (performance.timeOrigin + now - view.opening) / 950
  const impulse = mode === 'lens' && age < 1 ? (1 - Math.max(0, age)) ** 3 : 0
  lens.scale.setScalar(1 - 0.08 * impulse)
  strip.visible = mode !== 'lens'
  lens.visible = mode !== 'film'
  lens.rotation.set(
    0.58 + y * 0.14 + drift + velocity,
    0.58 + x * 0.17 + delta * 0.16,
    -0.33 + drift * 0.4 - impulse * 0.19,
    'ZXY',
  )
  lens.position.y = drift
  lens.userData.pose(0.18 + drift * 1.45 + Math.abs(delta) * 0.3, -elapsed * 0.09 + x * 0.2)
  strip.rotation.set(0.35 + x * 0.2, 0.65 + elapsed * 0.25 + delta, 0.68 + drift)
  if (mode === 'studio') {
    lens.rotation.set(0.1 + drift, 0.17 + phase * 0.46 + x * 0.1, -0.28 + elapsed * 0.08)
    strip.rotation.z = 1.05 + drift - phase * 0.12
    lens.userData.pose(-0.15 + phase * 0.14, elapsed * 0.2)
  }
  renderer.render(scene, camera)
  if (showing !== mode) {
    showing = mode
    self.postMessage(mode)
  }
  request()
}
self.onmessage = ({ data }) => {
  switch (data.type) {
    case 'init':
      initialize(data.surface)
      break
    case 'point':
      tx = data.x
      ty = data.y
      break
    case 'view':
      if (view && view.mode === data.mode)
        velocity = Math.min(0.17, Math.max(-0.17, velocity + (data.scroll - view.scroll) * 0.00035))
      view = data
      request()
      break
    case 'sleep':
      velocity = 0
      view = null
      showing = ''
      cancelAnimationFrame(raf)
      raf = 0
      break
    case 'dispose':
      ready = false
      cancelAnimationFrame(raf)
      scene.traverse((obj) => {
        obj.geometry?.dispose()
        obj.material?.map?.dispose()
        obj.material?.dispose()
      })
      renderer?.dispose()
      self.close()
      break
  }
}
