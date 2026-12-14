import { $, $$, shell, dialogSetup, copyText, notify } from './components/shell.js'
import { classes, canonicalClassName, semesterOf, firstTask, requestedTask, clean } from './data/portal.js'
import { taskOptions, tasks, crew, project } from './services/tasks.js'
import {
  submit,
  link,
  MAX_FILE_SIZE_BYTES,
  GAS_FILE_LIMIT,
  WA_PHONE_NUMBER,
  buildSubmissionText,
} from './services/submission.js'
import { endpoint } from './services/storage.js'
shell()
const form = $('#submission'),
  select = $('#taskSelect'),
  klass = $('#classSelect'),
  members = $('#groupMembers')
const result = dialogSetup($('#successModal')),
  send = $('#btnSubmitTask')
const query = new URLSearchParams(location.search)
const gasWebAppUrl = endpoint()
let selectedTaskId = requestedTask(query, tasks),
  method = 'file',
  file = null,
  preview,
  template = '',
  pending = false
const labels = { file: 'Upload File', drive: 'Google Drive', youtube: 'YouTube' }
function values() {
  return {
    className: klass.value,
    groupNum: $('#groupNum').value,
    repName: $('#repName').value.trim(),
    members: members.value.trim(),
    task: tasks[selectedTaskId],
    method,
    file: method === 'file' ? file : null,
    externalUrl: method === 'file' ? '' : link($('#' + method + 'Url').value),
  }
}
function summary() {
  const data = values()
  const rows = [
    'Semester ' + semesterOf(data.task.id),
    clean(data.task.title),
    data.className + ' • ' + (data.groupNum || 'Belum dipilih'),
    data.repName || 'Belum diisi',
    labels[method] + (data.file ? ' • ' + data.file.name : data.externalUrl ? ' • ' + data.externalUrl : ''),
  ]
  rows.forEach((value, i) => ($('#receipt-' + i).textContent = value))
  $('#message').textContent = buildSubmissionText(data)
  $('#taskDeadlineTag').textContent = clean(data.task.classDeadlines?.[klass.value] || data.task.deadline)
  send.disabled = pending || data.file?.size > MAX_FILE_SIZE_BYTES
  send.textContent = pending
    ? 'Sedang mengirim…'
    : data.file?.size > GAS_FILE_LIMIT
      ? 'Simpan di perangkat'
      : 'Unggah & Kirim Tugas'
  if (!pending) {
    $('#submitError').textContent = ''
    $('#uploadProgressWrap').hidden = true
  }
}
function chooseTask(id) {
  const sem = semesterOf(id)
  selectedTaskId = id
  taskOptions(select, sem, id)
  $$('[data-sem]').forEach((btn) => btn.setAttribute('aria-pressed', Number(btn.dataset.sem) === sem))
  const task = tasks[id]
  $('#taskGuideBox').innerHTML = clean(task.guide)
    .replace(/ style='[^']*'/g, '')
    .replace("target='_blank'", "target='_blank' rel='noopener'")
  $('#requirements').replaceChildren()
  const guide = $('#guide-' + id)
  if (guide) $('#requirements').append(guide.content.cloneNode(true))
  $('#fillTeam').textContent = '+ Isi format tim ' + project(id)
  if (template && members.value === template) members.value = template = crew(id)
  summary()
}
function fillTeamTemplate() {
  if (!members.value.trim() || members.value === template) members.value = template = crew(selectedTaskId)
  else if (!members.value.includes(crew(selectedTaskId)))
    members.value += '\n' + (template = crew(selectedTaskId))
  members.focus()
  const pos = members.value.lastIndexOf(crew(selectedTaskId)) + crew(selectedTaskId).indexOf('\n')
  members.setSelectionRange(pos, pos)
  summary()
}
function chooseMethod(value) {
  method = value
  $$('[data-method]').forEach((btn) => btn.setAttribute('aria-pressed', btn.dataset.method === method))
  $$('[data-panel]').forEach((panel) => (panel.hidden = panel.dataset.panel !== method))
  if (method !== 'file') $('#localMediaPreviewBox video')?.pause()
  summary()
}
function selectFile(item) {
  if (pending || !item) return
  file = item
  if (preview) URL.revokeObjectURL(preview)
  const holder = $('#localMediaPreviewBox')
  holder.replaceChildren()
  const size = (file.size / 1048576).toFixed(2)
  $('#dropzoneLabel').textContent = `${file.name} (${size} MB)`
  $('#fileStatusBox').textContent =
    file.size > MAX_FILE_SIZE_BYTES
      ? 'Berkas melebihi 200 MB. Pilih berkas lain atau gunakan tautan Drive.'
      : file.size > GAS_FILE_LIMIT
        ? 'Berkas ini hanya bisa disimpan di perangkat. Kirim tautan Drive untuk menyerahkannya ke guru.'
        : ''
  if (file.size <= MAX_FILE_SIZE_BYTES) {
    const tag = file.type.startsWith('image/')
      ? 'img'
      : file.type.startsWith('video/')
        ? 'video'
        : file.type.startsWith('audio/')
          ? 'audio'
          : ''
    if (tag) {
      preview = URL.createObjectURL(file)
      const media = document.createElement(tag)
      media.src = preview
      media.controls = true
      media.playsInline = true
      media.alt = 'Pratinjau ' + file.name
      holder.append(media)
    }
  }
  summary()
}
const zone = $('#fileDropzone')
zone.ondragover = (e) => {
  e.preventDefault()
  zone.classList.add('dragging')
}
zone.ondragleave = () => zone.classList.remove('dragging')
zone.ondrop = (e) => {
  e.preventDefault()
  zone.classList.remove('dragging')
  selectFile(e.dataTransfer.files[0])
}
$('#fileUpload').onchange = (e) => selectFile(e.target.files[0])
function progress(n, status) {
  $('#uploadProgressWrap').hidden = false
  $('#uploadProgressBar').value = n
  $('#uploadProgressPct').textContent = n + '%'
  $('#uploadProgressText').textContent = status
}
form.onsubmit = async (e) => {
  e.preventDefault()
  if (pending) return
  const data = values()
  const invalid = [
    ['repName', !data.repName, 'Isi nama perwakilan.'],
    ['groupMembers', !data.members, 'Lengkapi susunan kru.'],
    ['fileUpload', method === 'file' && !file, 'Pilih berkas tugas.'],
    [method + 'Url', method !== 'file' && !data.externalUrl, 'Masukkan tautan yang lengkap.'],
  ].find((row) => row[1])
  if (invalid) {
    $('#submitError').textContent = invalid[2]
    notify(invalid[2])
    $('#' + invalid[0]).focus()
    return
  }
  pending = true
  $$('fieldset', form).forEach((el) => (el.disabled = true))
  summary()
  try {
    const { record, saved, tooLarge } = await submit(data, gasWebAppUrl, progress)
    const delivered = record.uploadedToDrive
    const proof = buildSubmissionText(data)
    $('#modalSuccessTitle').textContent = delivered ? 'Tugas terkirim' : 'Tersimpan di perangkat'
    $('#modalSuccessDesc').textContent = delivered
      ? `Drive sudah menerima tugas ${data.className}, ${data.groupNum}.${saved ? '' : ' Salinan lokal belum tersimpan.'}`
      : tooLarge
        ? 'Berkas di atas 45 MB belum terkirim ke guru. Unggah ke Drive dan kirim tautannya.'
        : 'Drive belum mengonfirmasi pengiriman. Periksa koneksi dan coba lagi.'
    $('#modalTextPreview').textContent = delivered ? proof : ''
    $('#btnModalOpen').hidden = !delivered
    $('[data-copy]', result).hidden = !delivered
    if (delivered)
      $('#btnModalOpen').href = 'https://wa.me/' + WA_PHONE_NUMBER + '?text=' + encodeURIComponent(proof)
    result.showModal()
  } catch (error) {
    $('#submitError').textContent = error.message
    $('#uploadProgressWrap').hidden = true
  } finally {
    pending = false
    $$('fieldset', form).forEach((el) => (el.disabled = false))
    send.disabled = false
    send.textContent = data.file?.size > GAS_FILE_LIMIT ? 'Simpan di perangkat' : 'Unggah & Kirim Tugas'
  }
}
$$('[data-copy]').forEach(
  (btn) =>
    (btn.onclick = async () => {
      const ok = await copyText(buildSubmissionText(values()), result.open ? result : document.body)
      const label = btn.textContent
      btn.textContent = ok ? 'Teks disalin' : 'Pilih teks dan salin manual'
      setTimeout(() => (btn.textContent = label), 2200)
    }),
)
$('#fillTeam').onclick = fillTeamTemplate
$$('[data-sem]').forEach(
  (btn) =>
    (btn.onclick = () => {
      const sem = Number(btn.dataset.sem)
      if (sem !== semesterOf(selectedTaskId)) chooseTask(firstTask(sem))
    }),
)
$$('[data-method]').forEach((btn) => (btn.onclick = () => chooseMethod(btn.dataset.method)))
select.onchange = () => chooseTask(select.value)
form.addEventListener('input', summary)
form.addEventListener('change', summary)
chooseTask(selectedTaskId)
const requestedClass = canonicalClassName(query.get('kelas') || '')
if (classes.includes(requestedClass)) klass.value = requestedClass
chooseMethod('file')
