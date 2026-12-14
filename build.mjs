import { build } from 'esbuild'
import { mkdir, readFile, readdir, writeFile, unlink } from 'node:fs/promises'
import { gzipSync } from 'node:zlib'
import { pages, layout } from './src/pages/layout.js'

const dir = 'assets/app'
await mkdir(dir, { recursive: true })
const old = await readdir(dir)
const {
  metafile: { outputs },
} = await build({
  entryPoints: [
    ...Object.keys(pages).map((name) => `src/${name}.js`),
    'src/styles/main.css',
    'src/webgl/renderer.js',
  ],
  outdir: dir,
  bundle: true,
  format: 'esm',
  splitting: true,
  treeShaking: true,
  minify: true,
  metafile: true,
  target: ['es2022', 'safari16.4'],
  entryNames: '[name]-[hash]',
  chunkNames: '[name]-[hash]',
  loader: { '.gs': 'text' },
  external: ['/assets/*', '/about/*', '/thumbnails/*'],
})
const entry = (source) => Object.keys(outputs).find((file) => outputs[file].entryPoint === source)
function dependencies(path, files = new Set()) {
  if (files.has(path)) return files
  files.add(path)
  for (const item of outputs[path].imports)
    if (item.kind === 'import-statement' && !item.external) dependencies(item.path, files)
  return files
}
const sizes = {}
for (const path of Object.keys(outputs)) {
  sizes[path] = gzipSync(await readFile(path), { level: 9 }).length
  console.log(path, (sizes[path] / 1024).toFixed(2), 'KiB gzip')
}
const shell = new Set()
for (const name of Object.keys(pages)) {
  const js = entry(`src/${name}.js`),
    css = entry('src/styles/main.css')
  const scripts = [...dependencies(js)]
  const size = scripts.reduce((sum, file) => sum + sizes[file], 0)
  if (size > 250 * 1024) throw new Error('Anggaran JavaScript terlampaui')
  console.log(name, 'JS awal', (size / 1024).toFixed(2), 'KiB gzip')
  for (const asset of [...scripts, css]) shell.add('/' + asset)
  const html = layout(
    name,
    '/' + js,
    '/' + css,
    scripts.slice(1),
    '/' + entry('src/webgl/renderer.js'),
  ).replace(/[ \t]+$/gm, '')
  await writeFile(`${name}.html`, html)
  if (name !== 'index') {
    await mkdir(name, { recursive: true })
    await writeFile(`${name}/index.html`, html)
  }
}
// The worker only precaches static imports. The 3D stage, lessons and quizzes stay lazy.
await writeFile(`${dir}/shell.js`, `self.PORTAL_ASSETS = ${JSON.stringify([...shell].sort(), null, 2)};\n`)
for (const name of old) {
  const file = `${dir}/${name}`
  if (/^[\w-]+-[A-Z0-9]{8}\.(js|css)$/.test(name) && !outputs[file]) await unlink(file)
}
