import { $, $$, shell, notify, copyText, dialogSetup } from './components/shell.js'
import { text as t, canonicalClassName, semesterOf } from './data/portal.js'
import { taskOptions } from './services/tasks.js'
import {
  localRecords,
  LIST,
  endpoint,
  mergeRecords,
  getBlob,
  post,
  configure,
  folderId,
} from './services/storage.js'
import script from './data/drive.gs'
shell()
const GURU_PIN = '201023'
const gate = $('#fullPagePinLock'),
  results = $('#results'),
  setup = dialogSetup($('#setupModal')),
  task = $('#filterTaskSelect')
const sessionKey = 'DKV_DB_UNLOCKED'
const search = $('#searchQueryInput'),
  subject = $('#filterSubjectSelect'),
  status = $('#syncStatusText')
let term = 'all',
  cls = 'all',
  view = 'gallery',
  page = 1,
  rows = [],
  cloud = [],
  gasWebAppUrl,
  urls = [],
  loading = false
function subjectKey(r) {
  if (r.subjectKey) return r.subjectKey
  if (
    /^(ae-|t-05)/.test(r.taskId) ||
    /after effect|perangkat lunak|logo|teks animasi|bumper/i.test(r.taskTitle)
  )
    return 'perangkat_lunak'
  return window.BinaBangsaDB?.inferSubmissionSubjectKey(r) || 'editing_audio_video'
}
function local() {
  try {
    return localRecords()
  } catch {
    notify('Data lokal tidak dapat dibaca.')
    return []
  }
}
function update() {
  rows = mergeRecords(local(), cloud)
  for (const btn of $$('[data-cls]')) {
    const id = btn.dataset.cls
    const count =
      id === 'all' ? rows.length : rows.filter((s) => canonicalClassName(s.className) === id).length
    btn.textContent = (id === 'all' ? 'Semua kelas' : id) + ' (' + count + ')'
  }
  render()
}
async function sync() {
  if (loading) return
  loading = true
  $('#refresh').disabled = true
  update()
  status.textContent = 'Menyinkronkan Drive…'
  try {
    gasWebAppUrl = await endpoint()
    const res = await fetch(gasWebAppUrl + '?t=' + Date.now(), { signal: AbortSignal.timeout(20000) })
    const data = await res.json()
    if (!res.ok || !Array.isArray(data.submissions)) throw Error()
    cloud = data.submissions
    status.textContent = 'Tersinkron dengan Drive'
    update()
  } catch {
    status.textContent = 'Drive belum tersambung. Menampilkan data yang tersedia.'
  } finally {
    loading = false
    $('#refresh').disabled = false
  }
}
function mediaUrl(raw) {
  try {
    const url = new URL(raw)
    return ['https:', 'http:'].includes(url.protocol) ? url.href : ''
  } catch {
    return ''
  }
}
function embed(raw) {
  const url = mediaUrl(raw)
  if (!url) return ''
  const obj = new URL(url)
  const drive = obj.hostname === 'drive.google.com' && obj.pathname.match(/\/file\/d\/([\w-]+)/)
  if (drive) return 'https://drive.google.com/file/d/' + drive[1] + '/preview'
  if (/(^|\.)youtube\.com$|^youtu\.be$/.test(obj.hostname)) {
    const id = obj.searchParams.get('v') || obj.pathname.split('/').at(-1)
    if (/^[\w-]{11}$/.test(id)) return 'https://www.youtube.com/embed/' + id
  }
  return ''
}
async function preview(row, card) {
  const media = $('.media', card)
  const blob = await getBlob(row.id).catch(() => null)
  if (!card.isConnected) return
  if (blob) {
    const url = URL.createObjectURL(blob)
    urls.push(url)
    const download = document.createElement('a')
    download.download = row.fileName || 'Karya'
    download.href = url
    download.textContent = 'Unduh berkas'
    $('.quick', card).prepend(download)
    if (/^(image|audio|video)\//.test(blob.type)) {
      const item = document.createElement(blob.type.startsWith('image/') ? 'img' : blob.type.split('/')[0])
      item.src = url
      item.alt = 'Karya ' + row.repName
      item.controls = true
      item.playsInline = true
      item.preload = 'metadata'
      media.replaceChildren(item)
      return
    }
  }
  const src = embed(row.previewUrl || row.fileUrl)
  if (src) {
    const button = document.createElement('button')
    button.className = 'button line'
    button.textContent = 'Pratinjau karya'
    button.onclick = () => {
      const frame = document.createElement('iframe')
      frame.allowFullscreen = true
      frame.title = 'Karya ' + row.repName
      frame.src = src
      media.replaceChildren(frame)
    }
    media.replaceChildren(button)
  }
}
function fileLink(s) {
  const url = mediaUrl(s.fileUrl || s.previewUrl)
  return url ? `<a href="${t(url)}" target="_blank" rel="noopener">Buka karya ↗</a>` : ''
}
const subjects = {
  perangkat_lunak: 'Perangkat Lunak',
  editing_audio_video: 'Editing Audio & Video',
}
function card(row) {
  return `<article class="work"><div class="media"><span>${t(row.fileName || row.taskTitle)}<br>${t(row.fileSizeLabel)}</span></div>
 <span class="index">${t(canonicalClassName(row.className))} • ${t(row.groupNum)}</span>
 <h3>${t(row.taskTitle)}</h3>
 <small>${t(subjects[subjectKey(row)])} • ${t(row.createdAtLabel)}</small>
 <p>Perwakilan <strong>${t(row.repName)}</strong></p>
 <details><summary>Susunan kru</summary><p>${t(row.members)}</p></details>
 <div class="quick">${fileLink(row)}<button data-delete>Hapus</button></div></article>`
}
function table(list) {
  const headers = ['Waktu', 'Kelas', 'Kelompok', 'Perwakilan', 'Kru', 'Tugas', 'Berkas']
  return `<table><thead><tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
 <tbody>${list.map((s) => `<tr>${[s.createdAtLabel, s.className, s.groupNum, s.repName, s.members, s.taskTitle].map((v, i) => `<td data-heading="${headers[i]}">${t(v)}</td>`).join('')}<td data-heading="Berkas">${t(s.fileName)} ${fileLink(s)}</td></tr>`).join('')}</tbody></table>`
}
async function remove(row) {
  const pin = prompt('Masukkan PIN pengampu untuk menghapus kiriman ini.')
  if (pin !== GURU_PIN) {
    if (pin !== null) notify('PIN tidak sesuai.')
    return
  }
  const id = row.cloudId || row.id
  try {
    const res = await post(gasWebAppUrl, { action: 'delete', submissionId: id })
    if (res.status !== 'ok') throw Error()
    cloud = cloud.filter((s) => s.id !== id)
  } catch {
    if (row.cloudId || cloud.some((s) => s.id === id)) {
      notify('Drive belum menghapus kiriman. Coba lagi.')
      return
    }
  }
  localStorage.setItem(
    LIST,
    JSON.stringify(localRecords().filter((s) => s.id !== row.id && s.cloudId !== id)),
  )
  update()
  notify('Kiriman dihapus.')
}
function render() {
  const needle = search.value.trim().toLowerCase()
  const filtered = rows.filter((s) => {
    const name = canonicalClassName(s.className)
    return (
      (term === 'all' || semesterOf(s.taskId) === term) &&
      (cls === 'all' || cls === name) &&
      (subject.value === 'all' || subjectKey(s) === subject.value) &&
      (task.value === 'all' || s.taskId === task.value) &&
      [name, s.className, s.groupNum, s.repName, s.members, s.taskTitle, s.fileName]
        .join(' ')
        .toLowerCase()
        .includes(needle)
    )
  })
  const size = view === 'table' ? 10 : 6,
    pages = Math.max(1, Math.ceil(filtered.length / size))
  page = Math.min(page, pages)
  const start = (page - 1) * size,
    list = filtered.slice(start, start + size)
  urls.forEach((url) => URL.revokeObjectURL(url))
  urls = []
  $('#count').textContent = filtered.length + ' karya'
  results.className = 'results-' + view
  if (!list.length) results.innerHTML = '<p class="empty">Belum ada karya untuk pilihan ini.</p>'
  else if (view === 'table') results.innerHTML = table(list)
  else {
    results.innerHTML = list.map(card).join('')
    $$('.work', results).forEach((el, i) => {
      preview(list[i], el)
      $('[data-delete]', el).onclick = () => remove(list[i])
    })
  }
  const pager = $('#pagination')
  pager.replaceChildren()
  if (pages <= 1) return
  const numbers = [...new Set([1, page - 1, page, page + 1, pages])].filter((n) => n > 0 && n <= pages)
  for (const n of numbers) {
    const b = document.createElement('button')
    b.className = 'circle'
    b.textContent = n
    if (page === n) b.setAttribute('aria-current', 'page')
    b.onclick = () => {
      page = n
      render()
      $('.results-head').scrollIntoView()
    }
    pager.append(b)
  }
}
function filter() {
  page = 1
  render()
}
function buttons(selector, callback) {
  const group = $$(selector)
  group.forEach(
    (el) =>
      (el.onclick = () => {
        group.forEach((b) => b.setAttribute('aria-pressed', b === el))
        callback(el.dataset)
        filter()
      }),
  )
}
buttons('[data-sem]', (d) => {
  term = Number(d.sem) || 'all'
  taskOptions(task, term, null, true)
})
buttons('[data-cls]', (d) => (cls = d.cls))
buttons('[data-view]', (d) => (view = d.view))
taskOptions(task, term, null, true)
search.oninput = filter
task.onchange = filter
subject.onchange = filter
$('#refresh').onclick = sync
for (const format of ['xlsx', 'csv'])
  $('#' + format).onclick = async () => {
    if (!rows.length) {
      notify('Belum ada karya untuk diekspor.')
      return
    }
    try {
      const mod = await import('./services/exports.js')
      await mod[format === 'xlsx' ? 'excel' : 'csv'](rows)
    } catch {
      notify('Rekap belum dapat diunduh. Coba kembali.')
    }
  }
function drive(mode) {
  $('#driveFolderIframe').src = `https://drive.google.com/embeddedfolderview?id=${folderId}#${mode}`
}
$('#driveFolder').ontoggle = (e) => {
  if (e.target.open) drive('grid')
  else $('#driveFolderIframe').removeAttribute('src')
}
$$('[data-drive]').forEach((btn) => (btn.onclick = () => drive(btn.dataset.drive)))
$$('[data-eye]').forEach(
  (btn) =>
    (btn.onclick = () => {
      const input = $('#' + btn.dataset.eye)
      input.type = input.type === 'password' ? 'text' : 'password'
      btn.textContent = input.type === 'password' ? 'Tampilkan' : 'Sembunyikan'
    }),
)
$('#setup').onclick = () => {
  $('#pinGateBox').hidden = false
  $('#configContentBox').hidden = true
  $('#guruPinInput').value = ''
  $('#setupModal .error').textContent = ''
  setup.showModal()
}
$('#pinGateBox').onsubmit = (e) => {
  e.preventDefault()
  if ($('#guruPinInput').value.trim() !== GURU_PIN) {
    $('#setupModal .error').textContent = 'PIN tidak sesuai.'
    return
  }
  e.target.hidden = true
  $('#configContentBox').hidden = false
  $('#gasUrlInput').value = gasWebAppUrl || ''
  $('#appsScriptCodePreview').textContent = script
  $('#gasUrlInput').focus()
}
$('#configContentBox').onsubmit = (e) => {
  e.preventDefault()
  try {
    configure($('#gasUrlInput').value.trim())
    setup.close()
    sync()
  } catch {
    alert('Periksa alamat Google Apps Script.')
  }
}
$('#copyCode').onclick = async (e) => {
  e.target.textContent = (await copyText(script, setup)) ? 'Kode disalin' : 'Salin kode secara manual'
}
async function unlock() {
  gate.hidden = true
  $('#protectedDatabaseContent').hidden = false
  try {
    sessionStorage.setItem(sessionKey, '1')
  } catch {}
  addEventListener('storage', (e) => {
    if (e.key === LIST) update()
  })
  try {
    await import('/assets/bina-bangsa-db.js')
  } catch {
    notify('Modul data belum tersedia.')
  }
  sync()
}
gate.onsubmit = (e) => {
  e.preventDefault()
  if ($('#pagePinField').value.trim() === GURU_PIN) unlock()
  else $('#pagePinErr').textContent = 'PIN tidak sesuai.'
}
try {
  if (sessionStorage.getItem(sessionKey) === '1') unlock()
} catch {}
