import { serve } from '../scripts/server.mjs'
import { writeFile, readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
import { classes, navigation } from '../src/data/portal.js'
import lessons from '../src/data/syllabus.json' with { type: 'json' }
import tasks from '../src/data/assignments.json' with { type: 'json' }
import { WA_PHONE_NUMBER } from '../src/services/submission.js'
export async function flows(browser, selected) {
  const server = await serve()
  const base = 'http://127.0.0.1:' + server.address().port
  const log = [],
    issues = [],
    violations = [],
    metrics = []
  let requests = [],
    posts = [],
    cloud = [],
    connected = true
  const ok = (name) => {
    console.log('✓', name)
    log.push(name)
  }
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    serviceWorkers: 'block',
    permissions: ['clipboard-read', 'clipboard-write'],
    reducedMotion: 'no-preference',
  })
  const page = await ctx.newPage()
  page.setDefaultTimeout(7000)
  page.on('request', (req) => requests.push(req.url()))
  page.on('console', (m) => {
    if (m.type() === 'error') issues.push(m.text())
  })
  page.on('pageerror', (e) => issues.push(e.message))
  page.on('response', (r) => {
    if (r.status() >= 400) issues.push(r.status() + ' ' + r.url())
  })
  await page.addInitScript(() => {
    window.longTasks = []
    new PerformanceObserver((l) =>
      l.getEntries().forEach((x) => window.longTasks.push([Math.round(x.startTime), Math.round(x.duration)])),
    ).observe({ type: 'longtask' })
  })
  // The browser never contacts a class endpoint. No real records, PIN session or proof messages leave this context.
  await page.route('https://**/*', async (route) => {
    const req = route.request()
    if (!req.url().startsWith('https://script.google.com/'))
      return route.fulfill({ body: '', contentType: 'text/html' })
    if (req.method() === 'GET') return route.fulfill({ json: { status: 'ok', submissions: cloud } })
    const payload = req.postDataJSON()
    posts.push(payload)
    if (payload.action === 'delete') return route.fulfill({ json: { status: 'ok' } })
    if (!connected) return route.fulfill({ json: { status: 'error' } })
    const { fileBase64, ...data } = payload
    const record = {
      ...data,
      id: 'cloud-' + posts.length,
      fileUrl: payload.externalUrl || (fileBase64 ? 'https://drive.google.com/file/d/test/view' : ''),
      previewUrl: payload.externalUrl,
      createdAt: new Date().toISOString(),
    }
    cloud.unshift(record)
    await new Promise((r) => setTimeout(r, 120))
    return route.fulfill({ json: { status: 'ok', record } })
  })
  const $ = (s) => page.locator(s),
    click = (s) => $(s).first().click(),
    press = (key) => page.keyboard.press(key)
  async function go(url) {
    await page.goto(base + url)
    await page.evaluate(() => document.fonts.ready)
  }
  async function audit(name) {
    await page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' })
    const result = await page.evaluate(async () => {
      const report = await axe.run({
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
      })
      return report.violations.map((v) => [
        v.id,
        v.nodes.length,
        v.nodes.slice(0, 4).map((n) => [n.target, n.failureSummary]),
      ])
    })
    if (result.length) violations.push({ name, result })
    console.log(
      'axe',
      name,
      result.map((x) => x.slice(0, 2)),
    )
  }
  const focused = () => page.evaluate(() => document.activeElement.id)
  const wheelHandled = () =>
    page.evaluate(
      () =>
        !document.body.dispatchEvent(
          new WheelEvent('wheel', { deltaY: 360, cancelable: true, bubbles: true }),
        ),
    )
  const settled = () =>
    page.evaluate(() =>
      [
        ...document.querySelectorAll(
          '.mask > span,.intro p,.intro .button,.cue,.lesson,.cover,.cover img,.caption > *,.manifest-line span',
        ),
      ].every((el) => {
        const style = getComputedStyle(el)
        return (
          style.opacity === '1' &&
          style.transform === 'none' &&
          style.clipPath === 'none' &&
          style.scale === 'none'
        )
      }),
    )
  const noOverflow = async () =>
    assert.equal(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth <= innerWidth &&
          [...document.querySelectorAll('dialog[open]')].every((el) => el.scrollWidth <= el.clientWidth),
      ),
      true,
    )
  try {
    if (!selected || selected === 'home') {
      await go('/')
      await page.waitForTimeout(1450)
      metrics.push({ initial: await page.evaluate(() => window.longTasks) })
      await $('.live canvas').waitFor()
      assert.equal(await $('canvas').count(), 1)
      assert.ok(!requests.some((url) => /showreel.mp4|kuis-materi|\/detail-/.test(url)))
      await click('#motion')
      assert.equal(await $('#motion').getAttribute('aria-label'), 'Putar gerakan')
      assert.equal(await $('#motion').getAttribute('aria-pressed'), null)
      assert.equal(await wheelHandled(), false)
      assert.ok(await settled())
      await click('#sound')
      assert.equal(await $('#sound').getAttribute('aria-pressed'), 'true')
      await click('#sound')
      await click('#motion')
      await page.mouse.move(650, 400)
      await page.mouse.move(920, 520)
      await page.waitForFunction(() => document.querySelector('.loader') === null)
      await audit('Beranda dengan gerakan')
      ok('WebGL tunggal, jeda dan lanjut, musik, pemuatan video dan kuis ditunda')
      await $('#menuBtn').focus()
      await press('Enter')
      assert.equal(await wheelHandled(), false)
      for (const selector of ['#menu nav a', 'footer nav[aria-label="Portal DKV"] a']) {
        assert.equal(await $(selector).count(), 5)
        assert.deepEqual(
          await $(selector).evaluateAll((els) => els.map((el) => [el.textContent, el.getAttribute('href')])),
          navigation,
        )
      }
      await press('Shift+Tab')
      await press('Shift+Tab')
      assert.equal(await page.evaluate(() => document.activeElement.getAttribute('href')), '/quiz')
      await press('Tab')
      await press('Escape')
      await page.waitForTimeout(60)
      assert.equal(await focused(), 'menuBtn')
      assert.equal(await wheelHandled(), true)
      await page.waitForFunction(() => scrollY > 0 && scrollY < 360)
      await click('#menuBtn')
      const locked = await page.evaluate(() => scrollY)
      await page.waitForTimeout(180)
      assert.equal(await page.evaluate(() => scrollY), locked)
      await page.mouse.click(50, 380)
      assert.equal(await $('#menu[open]').count(), 0)
      ok('Lima tautan siswa di menu dan footer, Enter, Tab, Shift+Tab, Escape, pengembalian fokus, klik luar')
      await click('#menuBtn')
      await click('#menu [data-close]')
      await click('.cue a')
      await page.waitForTimeout(850)
      assert.ok(!requests.some((url) => url.endsWith('showreel.mp4')))
      await click('#playReel')
      await page.waitForFunction(() => document.querySelector('video').currentTime > 0)
      await click('#muteReel')
      assert.equal(await $('#reelVideo').evaluate((v) => v.muted), true)
      await $('#seek').focus()
      await press('ArrowRight')
      await click('#playReel')
      assert.equal(await $('#reelVideo').evaluate((v) => v.paused), true)
      await click('#muteReel')
      ok('Showreel diputar, dibisukan, digeser dan dijeda')
      await go('/')
      assert.equal(await $('.loader:visible').count(), 0)
      await click('.intro a')
      await page.waitForTimeout(850)
      assert.equal(new URL(page.url()).hash, '#silabus')
      await $('.lesson:visible').first().locator('button').hover()
      await $('.cursor-badge.shown').waitFor()
      assert.equal(await $('.cursor-badge').textContent(), 'LIHAT')
      await click('[data-sem="1"]')
      await page.waitForFunction(() =>
        document
          .querySelector('.lesson:not([hidden]) .cover')
          .getAnimations()
          .some((a) => a.effect.getTiming().duration === 420),
      )
      await $('#motion').evaluate((el) => el.click())
      assert.ok(await settled())
      assert.equal(await $('.cursor-badge').isVisible(), false)
      await $('#motion').evaluate((el) => el.click())
      await click('[data-meeting="pr-01"]')
      await $('.lesson-detail[open] .deck img').waitFor()
      await $('.lesson-detail').evaluate((el) => Promise.all(el.getAnimations().map((a) => a.finished)))
      await click('.deck [data-zoom]')
      assert.equal(await wheelHandled(), false)
      await press('Escape')
      assert.equal(await wheelHandled(), false)
      await press('Escape')
      await page.waitForFunction(() =>
        document
          .querySelector('.lesson-detail')
          ?.getAnimations()
          .some((a) => a.transitionProperty === 'opacity'),
      )
      await page.waitForFunction(() => !document.querySelector('.lesson-detail article'))
      ok('Inersia roda, kunci dialog bertingkat, kursor kartu, animasi filter, jeda dan transisi keluar')
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.waitForFunction(() => document.documentElement.classList.contains('paused'))
      assert.equal(await wheelHandled(), false)
      assert.ok(await settled())
      await go('/#silabus')
      assert.equal(await $('canvas,.loader:visible').count(), 0)
      await audit('Beranda')
      for (const sem of [2, 1]) {
        await click(`[data-sem="${sem}"]`)
        for (const [index, n] of [
          [1, sem === 1 ? 2 : 5],
          [2, sem === 1 ? 2 : 6],
          [0, sem === 1 ? 4 : 11],
        ]) {
          await $('.phases button').nth(index).click()
          assert.equal(await $('.lesson:visible').count(), n)
        }
      }
      ok('Pemuatan ulang, tautan silabus, gerak terbatas, dua semester dan enam filter fase')
      await $('[data-meeting="pr-01"]').focus()
      await press('Enter')
      await $('.deck img').waitFor()
      await click('.deck [data-next]')
      assert.match(await $('.deck img').getAttribute('src'), /slide-02/)
      await click('.deck [data-prev]')
      await click('.deck [data-zoom]')
      await press('ArrowRight')
      assert.match(await $('.zoom img').getAttribute('src'), /slide-02/)
      await click('.zoom [data-close]')
      assert.equal(await $('.lesson-detail[open]').count(), 1)
      await click('.pdf summary')
      await $('.pdf iframe').waitFor()
      assert.match(await $('.pdf iframe').getAttribute('src'), /pdf/)
      await click('.pdf summary')
      await click('.following')
      await page.waitForFunction(() => document.querySelector('.lesson-bar a')?.href.endsWith('pr-02'))
      await press('Escape')
      ok('Slide PAV, arah keyboard, perbesar dan tutup, PDF, pertemuan berikutnya')
      await click('[data-sem="2"]')
      await click('[data-meeting="s2-05"]')
      await $('.deck [data-next]').waitFor()
      await click('.deck [data-zoom]')
      await press('Escape')
      await click('.deck [data-next]')
      await click('.deck [data-prev]')
      for (const summary of await $('.lesson-detail summary').all()) {
        await summary.click()
        await summary.click()
      }
      await click('.quiz-trigger')
      await $('.bb-quiz-root').waitFor()
      await audit('Pertemuan dan kuis')
      await click('[data-action="submit-quiz"]')
      await $('.bb-quiz-error').waitFor()
      for (const card of await $('.bb-quiz-qcard').all()) {
        if (await card.locator('textarea').count())
          await card.locator('textarea').fill('Jawaban praktik kelas')
        else await card.locator('.bb-quiz-opt').first().click()
      }
      await click('[data-action="submit-quiz"]')
      await $('.bb-quiz-score-big').waitFor()
      await click('[data-action="retry-quiz"]')
      await $('.bb-quiz-input').first().waitFor()
      await noOverflow()
      await click('.lesson-bar a')
      await page.waitForURL('**/kumpul-tugas?id=s2-05')
      assert.equal(await $('#taskSelect').inputValue(), 's2-05')
      ok('Slide Semester 2, tutorial, kuis wajib isi, penilaian, ulangi, tautan kirim S2-05')
      await go('/materi-siswa')
      await audit('Katalog')
      await click('[data-sem="2"]')
      await click('[data-quiz="s2-05"]')
      await $('.bb-quiz-score-big').waitFor()
      await press('Escape')
      await click('[data-quiz="ae-01"]')
      await $('.bb-quiz-root').waitFor()
      await press('Escape')
      ok('Katalog, skor tersimpan dan kuis arsip After Effects')
      for (const sem of [2, 1]) {
        await click(`[data-sem="${sem}"]`)
        for (const m of lessons.filter((x) => x.semester === 'sem' + sem)) {
          await click(`[data-meeting="${m.id}"]`)
          await $('.deck [data-next]').waitFor()
          assert.equal(await $('.lesson-bar a').getAttribute('href'), m.assignment.submissionUrl)
          assert.equal(await $('.track').count(), m.aeLayers.length)
          await click('.lesson-bar button')
        }
      }
      ok('Semua 15 dialog, slide, jumlah trek, dan tujuan pengumpulan')
      await $('.foot-base a').click()
      await page.waitForFunction(() => scrollY === 0)
      await $('.next').focus()
      await press('Enter')
      await page.waitForURL('**/about/')
      await go('/')
      await click('.cta a')
      await page.waitForURL('**/materi-siswa')
      await click('.main-link')
      await page.waitForURL('**/kumpul-tugas')
      await click('.main-link')
      await page.waitForURL('**/materi-siswa')
      await click('.brand')
      await page.waitForURL(base + '/')
      await $('.cta a').last().click()
      await page.waitForURL('**/kumpul-tugas')
      await click('.brand')
      await page.waitForURL(base + '/')
      await go('/dashboard-guru')
      await $('#loginTeacherPass').waitFor({ state: 'attached' })
      await go('/database-tugas')
      await $('#pagePinField').waitFor()
      await click('.brand')
      await page.waitForURL(base + '/')
      ok('Tombol ajakan kelas, tautan header, logo dan akses langsung ke dasbor guru serta galeri')
      await page.emulateMedia({ reducedMotion: 'no-preference' })
      await page.waitForFunction(() => !document.documentElement.classList.contains('paused'))
      await page.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }))
      // Arm once, then charge 6 × 80px. Do not send another wheel to the navigating page.
      for (let i = 0; i < 7; i++) await page.mouse.wheel(0, 100)
      await page.waitForURL('**/about/')
      ok('Kembali ke atas dan perpindahan ke /about/ lewat Enter serta gulir lanjut')
    }
    if (!selected || selected === 'form') {
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.setViewportSize({ width: 390, height: 844 })
      await go('/kumpul-tugas?task=s2-05&kelas=XI%20DKV%203')
      assert.equal(await $('#classSelect').inputValue(), 'XI DKV 3')
      assert.equal(await $('#taskSelect').inputValue(), 's2-05')
      await audit('Kumpul')
      assert.deepEqual(await $('#classSelect option').allTextContents(), classes)
      for (const [id, n, role] of [
        ['s2-01', 11, 'ILM'],
        ['s2-09', 11, 'Film Pendek'],
        ['pr-01', 4, 'TVC'],
        ['pr-03', 4, 'Breaking News'],
      ]) {
        const sem = id.startsWith('s') ? id[1] : 1
        await click(`[data-sem="${sem}"]`)
        await $('#taskSelect').selectOption(id)
        assert.equal(await $('#taskSelect option').count(), n)
        assert.ok((await $('#fillTeam').textContent()).includes(role))
        await click('#fillTeam')
        assert.ok((await $('#groupMembers').inputValue()).length > 10)
        await click('#criteria summary')
        await noOverflow()
        await click('#criteria summary')
      }
      await go('/kumpul-tugas?sem=1')
      assert.equal(await $('#taskSelect').inputValue(), 'pr-01')
      await go('/kumpul-tugas?id=ae-03')
      assert.equal(await $('#taskSelect').inputValue(), 'ae-03')
      await go('/kumpul-tugas?id=s2-05')
      ok('3 kelas XI, 4 format kru, 2 semester, kriteria, ?id=, ?task=, ?sem= dan ?kelas=')
      await click('#btnSubmitTask')
      assert.equal(await focused(), 'groupNum')
      await $('#groupNum').selectOption('Kelompok 2')
      await $('#repName').fill('Uji DKV')
      await $('#groupMembers').fill('Editor: Uji\nKamera: Kelas')
      // Simulate the file size boundary without allocating hundreds of MB in CI.
      const dropFile = (mb) =>
        page.evaluate((mb) => {
          const dt = new DataTransfer(),
            file = new File(['x'], 'besar.zip', { type: 'application/zip' })
          Object.defineProperty(file, 'size', { value: mb * 1024 * 1024 })
          dt.items.add(file)
          document
            .querySelector('#fileDropzone')
            .dispatchEvent(new DragEvent('drop', { dataTransfer: dt, bubbles: true, cancelable: true }))
        }, mb)
      await dropFile(201)
      assert.ok(await $('#btnSubmitTask').isDisabled())
      await click('[data-method="drive"]')
      assert.ok(await $('#btnSubmitTask').isEnabled())
      await click('[data-method="file"]')
      await $('#fileUpload').setInputFiles('favicon-32x32.png')
      await $('#localMediaPreviewBox img').waitFor()
      await click('.receipt summary')
      await click('.receipt [data-copy]')
      await page.waitForFunction(
        () => document.querySelector('.receipt [data-copy]').textContent === 'Teks disalin',
      )
      assert.equal(
        await page.evaluate(() => navigator.clipboard.readText()),
        await $('#message').textContent(),
      )
      ok('Validasi identitas, drop 201 MB, pratinjau gambar, ringkasan dan papan klip')
      await click('#btnSubmitTask')
      await $('#successModal[open]').waitFor()
      await noOverflow()
      assert.equal(await $('#uploadProgressBar').getAttribute('value'), '100')
      assert.equal(posts.at(-1).taskId, 's2-05')
      assert.equal(posts.at(-1).fileBase64, (await readFile('favicon-32x32.png')).toString('base64'))
      const wa = new URL(await $('#btnModalOpen').getAttribute('href'))
      assert.equal(wa.pathname, '/' + WA_PHONE_NUMBER)
      assert.equal(wa.searchParams.get('text'), await $('#message').textContent())
      await click('#successModal [data-copy]')
      await click('#successModal [data-close]')
      for (const [method, url] of [
        ['drive', 'drive.google.com/file/d/test/view'],
        ['youtube', 'youtu.be/AncnuhGuzvE'],
      ]) {
        await click(`[data-method="${method}"]`)
        await $('#' + method + 'Url').fill(url)
        await click('#btnSubmitTask')
        await $('#successModal[open]').waitFor()
        assert.equal(posts.at(-1).externalUrl, 'https://' + url)
        assert.equal(posts.at(-1).fileBase64, '')
        assert.equal(posts.at(-1).fileName, '')
        await press('Escape')
      }
      const state = await page.evaluate(() => [
        JSON.parse(localStorage.DKV_SUBMISSIONS_LIST_V1),
        JSON.parse(localStorage.SMK_GURU_MASTER_DASHBOARD_V1).submissions,
      ])
      assert.equal(state[0].length, 3)
      assert.equal(state[0][2].hasLocalBlob, true)
      assert.equal(state[1][0].class_key, 'DKV1')
      assert.equal(state[1][0].task_id, 's2-05')
      connected = false
      await click('#btnSubmitTask')
      await $('#successModal[open]').waitFor()
      assert.ok(!(await $('#btnModalOpen').isVisible()))
      assert.equal(await $('#modalSuccessTitle').textContent(), 'Tersimpan di perangkat')
      await press('Escape')
      connected = true
      ok('Tiga metode GAS simulasi, progres, WhatsApp, rekaman dasbor, IndexedDB dan kegagalan Drive')
      await go('/database-tugas')
      await audit('PIN')
      await click('[data-eye="pagePinField"]')
      await $('#pagePinField').fill('0')
      await click('#fullPagePinLock .button')
      assert.ok(!(await $('#protectedDatabaseContent').isVisible()))
      const pin = (await readFile('src/database-tugas.js', 'utf8')).match(/GURU_PIN\s*=\s*["'](\d+)/)[1]
      await $('#pagePinField').fill(pin)
      await click('#fullPagePinLock .button')
      await page.waitForFunction(() =>
        document.querySelector('#syncStatusText').textContent.includes('Tersinkron'),
      )
      await $('.media img').waitFor()
      assert.equal(await $('.work').count(), 4)
      await audit('Galeri')
      const [media] = await Promise.all([page.waitForEvent('download'), click('.work a[download]')])
      assert.match(media.suggestedFilename(), /favicon-32x32.png/)
      for (const name of classes) {
        await click(`[data-cls="${name}"]`)
        assert.equal(await $('.work').count(), name === 'XI DKV 1' ? 4 : 0)
      }
      ok('Unduh salinan lokal dan pemilihan setiap kelas XI DKV 1-3')
      await click('[data-sem="2"]')
      await click('[data-cls="XI DKV 1"]')
      await $('#filterTaskSelect').selectOption('s2-05')
      await $('#filterSubjectSelect').selectOption('editing_audio_video')
      await $('#searchQueryInput').fill('uji')
      assert.equal(await $('.work').count(), 4)
      await click('.media button')
      await $('.media iframe').first().waitFor()
      await click('[data-view="table"]')
      assert.equal(await $('tbody tr').count(), 4)
      await noOverflow()
      await click('[data-view="gallery"]')
      await click('[data-sem="1"]')
      assert.equal(await $('.work').count(), 0)
      await click('[data-sem="all"]')
      await click('[data-cls="all"]')
      await click('#refresh')
      await $('#searchQueryInput').fill('')
      ok(
        'PIN, gabung data lokal dan Drive tanpa duplikat, media lokal, kelas XI, filter, pencarian dan tabel',
      )
      for (const key of ['xlsx', 'csv']) {
        const [download] = await Promise.all([page.waitForEvent('download'), click('#' + key)])
        assert.ok(download.suggestedFilename().endsWith('.' + key))
      }
      await click('#setup')
      await click('[data-eye="guruPinInput"]')
      await $('#guruPinInput').fill(pin)
      await click('#pinGateBox .button')
      await click('#configContentBox summary')
      await click('#copyCode')
      await click('#configContentBox .cobalt')
      await click('#driveFolder summary')
      await click('[data-drive="list"]')
      await click('[data-drive="grid"]')
      await click('#driveFolder summary')
      page.once('dialog', (d) => d.accept(pin))
      await click('[data-delete]')
      await page.waitForFunction(() => document.querySelectorAll('.work').length === 3)
      assert.equal(posts.at(-1).action, 'delete')
      ok('CSV, Excel, konfigurasi, salin Apps Script, pratinjau Drive, hapus simulasi dengan PIN')
      cloud = Array.from({ length: 12 }, (_, i) => ({ ...cloud[0], id: 'fixture-' + i }))
      await click('#refresh')
      await $('#pagination button').first().waitFor()
      await $('#pagination button').last().click()
      assert.equal(await $('.work').count(), 3)
      await click('[data-view="table"]')
      await $('#pagination button').last().click()
      assert.equal(await $('tbody tr').count(), 5)
      ok('Paginasi enam karya per halaman dan sepuluh baris per tabel')
      await go('/kumpul-tugas?id=s2-11')
      await $('#groupNum').selectOption('Kelompok 2')
      await $('#repName').fill('Uji DKV')
      await $('#groupMembers').fill('Kamera: Kelas')
      await dropFile(200)
      assert.equal(await $('#btnSubmitTask').textContent(), 'Simpan di perangkat')
      await click('#btnSubmitTask')
      await $('#successModal[open]').waitFor()
      assert.equal(posts.at(-1).fileSizeLabel, '200.00 MB')
      assert.equal(posts.at(-1).fileBase64, '')
      assert.equal(await $('#modalSuccessTitle').textContent(), 'Tersimpan di perangkat')
      assert.ok(!(await $('#btnModalOpen').isVisible()))
      const record = await page.evaluate(() => JSON.parse(localStorage.DKV_SUBMISSIONS_LIST_V1)[0])
      assert.equal(record.hasLocalBlob, true)
      assert.equal(record.uploadedToDrive, false)
      ok('Simulasi berkas 200 MB, hanya metadata ke Drive, salinan lokal tanpa bukti kirim')
    }
    assert.deepEqual(issues, [])
    assert.deepEqual(violations, [])
  } finally {
    console.log(JSON.stringify({ issues, violations, metrics }).slice(0, 2400))
    await writeFile(
      '.qa/flows' + (selected || '') + '.json',
      JSON.stringify({ log, issues, violations, metrics }, null, 2),
    )
    await ctx.close()
    server.close()
  }
}
