// Offline renders of the same models for the reduced motion / WebGL fallback
// and the meeting covers. Run node tests/browser.mjs --stills after art changes.
import {
  Scene,
  PerspectiveCamera,
  WebGLRenderer,
  Group,
  Mesh,
  Color,
  MeshStandardMaterial,
  DirectionalLight,
  HemisphereLight,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { optics, film } from '../src/webgl/optics.js'
const renderer = new WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true })
const camera = new PerspectiveCamera(33, 1, 0.1, 40),
  scene = new Scene()
const lens = optics(),
  blue = film('#1834ff'),
  white = film('#eeeeff', 1.5),
  black = film('#080811', 1.8)
const wave = new Group(),
  clap = new Group(),
  cut = new Group()
function block(group, w, h, d, x, y, z, color) {
  const b = new Mesh(
    new RoundedBoxGeometry(w, h, d, 4, Math.min(0.075, w / 2)),
    new MeshStandardMaterial({ color, metalness: 0.22, roughness: 0.34 }),
  )
  b.position.set(x, y, z)
  group.add(b)
  return b
}
const ink = '#0a0b11',
  frost = '#ffffff',
  accent = '#132eff'
for (let i = -22; i <= 22; i++) {
  const h = 0.36 + 2.4 * Math.pow(Math.sin(i * 0.4 + 0.6) * Math.cos(i * 0.13), 2)
  block(wave, 0.106, h, 0.34, i * 0.165, 0, 0.65 * Math.sin(i * 0.15), i % 6 === 0 ? ink : accent)
}
for (let i = -3; i <= 3; i++)
  for (let j = -2; j <= 2; j++)
    block(
      cut,
      1.22,
      0.32,
      0.44,
      j * 1.29 + 0.25 * Math.sin(i * 3.2 + j * 1.6),
      i * 0.39,
      0.55 * Math.sin(i + j),
      [ink, frost, accent][(i * j + 18) % 3],
    )
block(clap, 3.4, 2, 0.26, 0, -0.52, 0, ink)
for (const x of [-1.15, -0.36, 0.36, 1.15]) block(clap, 0.016, 0.72, 0.014, x, -0.7, 0.132, frost)
for (const y of [0.12, -0.34, -1.05]) block(clap, 3.04, 0.015, 0.014, 0, y, 0.132, frost)
for (const k of [0, 1]) {
  const board = new Group()
  clap.add(board)
  block(board, 3.4, 0.31, 0.27, 1.7, 0, 0, k ? accent : ink)
  for (let i = 0; i < 5; i++)
    block(board, 0.29, 0.32, 0.02, 0.37 + 0.65 * i, 0, 0.137, frost).rotation.z = k ? -0.45 : 0.45
  board.position.set(-1.7, 0.63 + k * 0.33, 0)
  board.rotation.z = k ? 0.28 : 0
}
const key = new DirectionalLight(0xffffff, 3.6)
key.position.set(-4, 4, 3)
const kicker = new DirectionalLight(0x95a6ff, 4)
kicker.position.set(2, -3, -2)
scene.add(key, kicker, new HemisphereLight(0xffffff, 0x47497f, 1.2))
const models = { lens, blue, white, black, wave, clap, cut }
scene.add(...Object.values(models))
window.renderStill = (name, index) => {
  const art = [
    ['lens', 0.58, 0.58, -0.33, 8.5, null],
    ['blue', 0.35, 0.65, 0.68, 8.5, null],
    ['studio', 0.1, 0.17, -0.28, 8.5, null],
    ['clap', -0.24, 0.66, -0.16, 8, '#b6c2ff'],
    ['wave', 0.34, -0.68, -0.32, 5.9, '#cfd2df'],
    ['cut', 0.64, 0.62, 0.51, 5.4, '#101119'],
    ['blue', 0.65, 0.3, 0.88, 5, '#08090b'],
    ['lens', 0.25, -0.32, 0.2, 5.5, '#233eff'],
    ['white', -0.3, 0.9, -0.75, 5.7, '#193aff'],
    ['lens', 0.76, 0.94, 0.36, 6.75, '#b9bbca'],
    ['black', 0.15, 0.25, 1.13, 5.5, '#e2e6ff'],
    ['cut', -0.63, -0.76, -0.34, 6.3, '#acb5f9'],
    ['wave', -0.46, 0.47, 0.25, 4.8, '#080910'],
    ['lens', -0.04, 0.08, 0.53, 5.26, '#060608'],
  ]
  const [model, x, y, z, distance, bg] = art[index]
  const large = index < 3
  renderer.setSize(large ? 1200 : 960, large ? 1200 : 600)
  scene.background = bg ? new Color(bg) : null
  camera.aspect = large ? 1 : 1.6
  camera.position.z = distance
  camera.updateProjectionMatrix()
  for (const [key, obj] of Object.entries(models)) obj.visible = key === model
  if (model === 'studio') {
    lens.visible = blue.visible = true
    blue.rotation.set(0.35, 0.65, 1.05)
  }
  const obj = models[model] || lens
  obj.rotation.set(x, y, z, 'ZXY')
  renderer.render(scene, camera)
  return renderer.domElement.toDataURL('image/webp', 0.91).split(',')[1]
}
