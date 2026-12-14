import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import meetings from '../src/data/syllabus.json' with { type: 'json' }
import tasks from '../src/data/assignments.json' with { type: 'json' }
import library from '../src/data/library.json' with { type: 'json' }
import {
  requestedTask,
  semesterOf,
  slideUrl,
  classes,
  canonicalClassName,
  navigation,
  number,
} from '../src/data/portal.js'

const context = { window: {} }
runInNewContext(readFileSync('assets/kuis-materi.js', 'utf8'), context)
function check(url) {
  const parsed = new URL(url, 'https://local.test')
  assert.equal(parsed.protocol, 'https:')
  if (parsed.host !== 'local.test') {
    assert.ok(['quiz.smkbinabangsa.biz.id', 'www.youtube.com'].includes(parsed.host), url)
    return
  }
  const path = '.' + decodeURIComponent(parsed.pathname)
  assert.ok(
    [path, path + '.html', path + '/index.html'].some((p) => existsSync(p)),
    url,
  )
}
test('15 rekaman silabus kelas XI (Sem 1 & Sem 2) sesuai ekstraksi', () => {
  const legacy = readFileSync('assets/index-D0mw0hQR.js', 'utf8')
  const original = JSON.parse(legacy.split(',ys=')[1].split(';class Pl')[0]).filter(
    (m) => m.semester !== 'sem3',
  )
  // Semester 2 records gain only the generated slideDeck (scripts/pdf-s2/build-s2-pdfs.mjs).
  const withoutS2Decks = meetings.map((m) => {
    if (m.semester !== 'sem2') return m
    const { slideDeck, ...rest } = m
    assert.ok(slideDeck, m.id + ' slideDeck')
    return rest
  })
  assert.deepEqual(withoutS2Decks, original)
  assert.equal(meetings.length, 15)
  assert.equal(new Set(meetings.map((m) => m.id)).size, 15)
  assert.ok(meetings.every((m) => ['sem1', 'sem2'].includes(m.semester)))
})
for (const sem of [1, 2])
  test('Materi, tautan, slide, kuis, dan tugas semester ' + sem, () => {
    const list = meetings.filter((m) => m.semester === `sem${sem}`)
    assert.equal(list.length, sem === 1 ? 4 : 11)
    for (const [i, m] of list.entries()) {
      assert.equal(m.id, `${sem === 1 ? 'pr' : 's' + sem}-${number(i + 1)}`)
      assert.equal(semesterOf(m.id), sem)
      assert.equal(m.weekNumber, number(i + 1))
      for (const key of [
        'title',
        'overview',
        'subtitle',
        'aeLayers',
        'directLinks',
        'breakdownStages',
        'tutorialSteps',
        'assets',
        'keyTerms',
      ])
        assert.ok(m[key]?.length, m.id + key)
      assert.equal(m.assignment.submissionUrl, '/kumpul-tugas?id=' + m.id)
      assert.ok(m.assignment.requirements.length && m.assignment.Formats.length && m.assignment.FileNaming)
      assert.ok(tasks[m.id].guide && tasks[m.id].deadline)
      assert.ok(context.window.BinaBangsaQuiz.getQuiz(m.id))
      for (const url of [
        m.heroImage,
        m.videoReelPlaceholder,
        m.fallbackImage,
        m.assignment.submissionUrl,
        ...m.directLinks.flatMap((a) => [a.url, a.altUrl]),
        ...m.assets.map((a) => a.downloadUrl),
      ].filter(Boolean))
        check(url)
      assert.equal(m.slideDeck.titles.length, m.slideDeck.count)
      check(m.slideDeck.pdfUrl)
      m.slideDeck.titles.forEach((_, i) => check(slideUrl(m, i)))
      if (sem === 2) {
        assert.equal(m.directLinks[0].url, `/s${sem}-pertemuan-${i + 1}.html`)
        assert.equal(m.slideDeck.basePath, '/assets/slides/' + m.id)
        assert.equal(m.slideDeck.version, '20261214s2')
        assert.equal(m.slideDeck.pdfUrl, `/downloads/Pertemuan%20${i + 1}%20-%20S2%20(PAV).pdf?v=20261214s2`)
        assert.equal(m.slideDeck.count, 10)
      }
    }
  })
test('Katalog PAV, AE dan menu', () => {
  assert.equal(library.length, 12)
  assert.deepEqual(navigation, [
    ['Beranda', '/'],
    ['Katalog Materi', '/materi-siswa'],
    ['Tentang & Mentor', '/about/'],
    ['Kumpul Tugas', '/kumpul-tugas'],
    ['RuangKuis', '/quiz'],
  ])
  assert.equal(Object.keys(tasks).length, 23)
  assert.ok(!tasks['dkvx-01'])
  assert.ok(!Object.keys(tasks).some((k) => k.startsWith('s3-')))
  for (const x of library) {
    assert.ok(tasks[x.id])
    for (const url of [x.url, x.video, x.pdf, x.example].filter(Boolean)) check(url)
  }
  for (const [, url] of navigation) check(url)
})
test('Tautan tugas lama, semester dan kelas XI saja', () => {
  for (const key of ['task', 'id'])
    for (const id of Object.keys(tasks))
      assert.equal(requestedTask(new URLSearchParams(`sem=1&${key}=${id}`), tasks), id)
  for (const [q, id] of [
    ['', 's2-01'],
    ['sem=2', 's2-01'],
    ['sem=3', 's2-01'],
    ['id=constructor&sem=1', 'pr-01'],
    ['task=0', 's2-01'],
  ])
    assert.equal(requestedTask(new URLSearchParams(q), tasks), id)
  assert.deepEqual(classes, ['XI DKV 1', 'XI DKV 2', 'XI DKV 3'])
  for (const cls of classes) assert.equal(canonicalClassName(cls), cls)
  assert.equal(canonicalClassName('Kelas XI - 2'), 'XI DKV 2')
})
