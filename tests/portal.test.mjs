import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { classes, semesters } from '../src/data/portal.js'
import { crew, project, tasks } from '../src/services/tasks.js'
import { link, MAX_FILE_SIZE_BYTES, GAS_FILE_LIMIT, buildSubmissionText } from '../src/services/submission.js'
import { dashboardRecord, mergeRecords, validGas } from '../src/services/storage.js'
import { cover, titles } from '../src/data/covers.js'
import lessons from '../src/data/syllabus.json' with { type: 'json' }
import config from '../drive-config.json' with { type: 'json' }

test('Sumber lokal dan satu h1 di setiap rute hasil build', () => {
  for (const route of ['index', 'kumpul-tugas', 'materi-siswa', 'database-tugas']) {
    const html = readFileSync(route + '.html', 'utf8')
    if (route !== 'index') assert.equal(html, readFileSync(route + '/index.html', 'utf8'))
    assert.equal(html.match(/<h1\b/g).length, 1)
    assert.doesNotMatch(
      html,
      /user-scalable|maximum-scale|document\.cookie|fonts\.googleapis|cdnfonts|!important|—|lusion-portal|index-D0mw|pwa-mobile/,
    )
    for (const [, url] of html.matchAll(/(?:src|href|data-renderer)="(\/assets\/app\/[^"]+)"/g))
      assert.ok(existsSync('.' + url), url)
  }
  for (const path of readdirSync('src/styles'))
    assert.doesNotMatch(
      readFileSync('src/styles/' + path, 'utf8'),
      /!important|@import.*https?:|overflow-x:\s*hidden/,
    )
  assert.doesNotMatch(readFileSync('index.html', 'utf8'), /showreel\.mp4/)
})
test('Sampul dan isi presentasi lokal sesuai pertemuan', () => {
  let count = 0
  for (const m of lessons) {
    assert.ok(titles[m.id])
    assert.ok(existsSync('.' + cover(m).split('?')[0]))
    if (m.slideDeck) count += m.slideDeck.count
    else {
      const html = readFileSync('.' + m.directLinks[0].url, 'utf8')
      const slides = html.match(/<section class="slide[^>]*>[\s\S]*?<\/section>/g)
      for (const slide of slides) {
        assert.match(slide, /<h2/)
        assert.match(slide, /class="slide-content"/)
      }
      count += slides.length
    }
  }
  assert.equal(count, 152)
  for (const sem of semesters)
    assert.equal(lessons.filter((m) => m.semester === 'sem' + sem.id).length, sem.count)
})
test('Peralihan proyek dan media tidak mengubah identitas siswa', () => {
  assert.equal(project('s2-05'), 'ILM')
  assert.equal(project('s2-06'), 'Film Pendek')
  assert.match(crew('s2-05'), /Sutradara/)
  assert.match(crew('s2-06'), /skenario/)
  assert.match(crew('pr-03'), /berita/)
  assert.ok(validGas(config.scriptUrl))
  assert.ok(!validGas('https://example.invalid'))
  assert.equal(MAX_FILE_SIZE_BYTES, 209715200)
  assert.equal(GAS_FILE_LIMIT, 47185920)
  assert.equal(link('youtu.be/AncnuhGuzvE'), 'https://youtu.be/AncnuhGuzvE')
  assert.equal(link('javascript:alert(1)'), '')
  const text = buildSubmissionText({
    className: 'XI DKV 2',
    groupNum: 'Kelompok 4',
    task: tasks['s2-05'],
    members: 'A, B\nC',
    repName: 'A',
    method: 'drive',
    externalUrl: 'https://drive.google.com/',
  })
  assert.match(text, /\*XI DKV 2\*/)
  assert.match(text, /\*A, B, C\*/)
  assert.match(text, /S2-05/)
})
test('Rekaman diterima oleh API lama BinaBangsaDB untuk kelas XI DKV 1-3', () => {
  const context = { window: { addEventListener() {} }, document: { addEventListener() {} } }
  runInNewContext(readFileSync('assets/bina-bangsa-db.js', 'utf8'), context)
  const db = context.window.BinaBangsaDB
  for (const className of classes) {
    const record = {
      className,
      taskId: 's2-05',
      id: 'local',
      cloudId: 'remote',
      fileName: 't.mp4',
      repName: 'Uji',
      fileUrl: 'https://drive.google.com/',
    }
    const mapped = dashboardRecord(record)
    assert.equal(db.canonicalClassCode(mapped.className), className)
    assert.equal(db.legacyClassKey(mapped.className), mapped.class_key)
    assert.equal(mapped.student_name, record.repName)
    assert.equal(mapped.task_id, record.taskId)
    assert.equal(db.inferSubmissionSubjectKey(mapped), 'editing_audio_video')
    assert.equal(mergeRecords([record], [{ ...record, id: 'remote', cloudId: null }]).length, 1)
  }
})
