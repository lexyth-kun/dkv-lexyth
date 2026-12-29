import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { gzipSync } from 'node:zlib'
import { fileURLToPath } from 'node:url'
import { BLUE, blendBg, clamp, computeNextPageCharge, contrast, GLYPHS, glyphSvg, headerTheme, ROLE_LEN, ROLE_START, rolePos, seg, track, WHO_LEN } from '../src/ui-controllers.js'

const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const read = (f) => fs.readFileSync(path.join(dir, f), 'utf8')
const html = read('index.html')
const local = (url) => path.join(dir, url.replace(/^\/about\//, '').split('?')[0])

test('halaman: satu h1, bahasa Indonesia, tanpa em dash dan teks contoh', () => {
  assert.equal(html.match(/<h1/g).length, 1)
  assert.match(html, /<html lang="id"/)
  assert.ok(!html.includes('\u2014'))
  assert.ok(!/lorem ipsum|john doe|10k\+|99\.9%/i.test(html))
})

test('semua berkas /about/ yang dipakai memang ada dan tidak ada foto wajah pribadi', () => {
  const src = html + read('src/main.js') + read('src/styles.css') + read('src/card-back.js')
  const files = [...src.matchAll(/\/about\/(?:assets|dist)\/[\w./-]+\.\w+/g)].map((m) => m[0])
  assert.ok(files.length > 4)
  for (const f of files) assert.ok(fs.existsSync(local(f)), f)
  for (const f of ['lembah.webp', 'lembah.bin', 'sosok.bin', 'kepala.bin']) assert.ok(fs.existsSync(path.join(dir, 'assets/scene', f)), f)
  const brands = [...read('src/main.js').matchAll(/\['([a-z]+)', '/g)].map((m) => m[1])
  for (const b of new Set(brands)) assert.ok(fs.existsSync(path.join(dir, `assets/merek/${b}.webp`)), b)
  assert.ok(!/portrait|profile|foto-adrian/i.test(html))
})

test('jumlah karya di judul sama dengan jumlah baris tabel', () => {
  const total = +html.match(/data-count="(51)"/)[1]
  const rows = [...html.matchAll(/<dd><b>(\d{3})<\/b>/g)].map((m) => +m[1])
  assert.equal(rows.reduce((a, b) => a + b, 0), total)
})

test('formulir kelas menuju pengumpulan tugas dengan nilai yang dikenali', () => {
  assert.match(html, /<form[^>]*action="\/kumpul-tugas"/)
  const known = fs.readFileSync(path.join(dir, '../kumpul-tugas.html'), 'utf8')
  for (const k of ['XI DKV 1', 'XI DKV 2', 'XI DKV 3']) {
    assert.ok(html.includes(`<option>${k}</option>`))
    assert.ok(known.includes(k))
  }
})

test('titik kunci, peran, dan tema kepala halaman', () => {
  assert.deepEqual(track([[0, 1], [2, 3]], -1), [1])
  assert.deepEqual(track([[0, 1], [2, 3]], 1), [2])
  assert.deepEqual(track([[0, 1], [2, 3]], 9), [3])
  assert.equal(clamp(5), 1)
  assert.equal(seg(5, 0, 10), 0.5)
  assert.equal(rolePos(0), 0)
  assert.equal(Math.floor(rolePos(ROLE_START + ROLE_LEN * 2.5)), 2)
  assert.equal(Math.floor(rolePos(99)), 3)
  assert.ok(ROLE_START + ROLE_LEN * 4 <= WHO_LEN)
  assert.equal(headerTheme(500, 1400), 'dark')
  assert.equal(headerTheme(0, 900), 'light')
  assert.equal(headerTheme(-900, 0), 'dark')
})

test('pindah halaman hanya terisi di dasar halaman', () => {
  assert.equal(computeNextPageCharge(0.5, 200, false), 0)
  assert.equal(computeNextPageCharge(0, 175, true, 700), 0.25)
  assert.equal(computeNextPageCharge(0.9, 200, true, 700), 1)
  assert.equal(computeNextPageCharge(0.1, -200, true, 700), 0)
})

test('kontras lolos WCAG AA', () => {
  for (const [a, b] of [['#f0f1fa', '#000000'], ['#ffffff', BLUE], ['#000000', '#e4e6ef'], ['#ffffff', '#2b2e3a'], ['#ffffff', '#121314']]) assert.ok(contrast(a, b) >= 4.5, a + b)
  assert.deepEqual(blendBg(0), [0, 0, 0])
  assert.deepEqual(blendBg(1), [22, 44, 255])
})

test('huruf balok utuh dan bundel di bawah batas ukuran', () => {
  for (const [k, rows] of Object.entries(GLYPHS)) {
    assert.equal(rows.length, 6)
    assert.ok(rows.every((r) => r.length === 5))
    assert.match(glyphSvg(k), /^<svg/)
  }
  assert.ok(gzipSync(read('dist/about.bundle.js')).length < 200 * 1024)
})

test('semua berkas memakai nomor versi yang sama, supaya salinan lama atau salah di browser tidak terpakai', () => {
  const src = html + ['main.js', 'styles.css', 'card-back.js', 'stage.js'].map((f) => read('src/' + f)).join('')
  assert.equal(new Set(src.match(/\?v=\w+/g)).size, 1)
  assert.ok(!/\/about\/(assets\/(fonts|merek|scene)|dist)\/[^'"`\s]*\.(woff2|webp|js|css)['"`]/.test(src))
})
