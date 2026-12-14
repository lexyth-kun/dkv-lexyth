import defaults from '../../drive-config.json' with { type: 'json' }
import { canonicalClassName } from '../data/portal.js'
export const LIST = 'DKV_SUBMISSIONS_LIST_V1'
export const DASH = 'SMK_GURU_MASTER_DASHBOARD_V1'
const GAS_KEY = 'DKV_GAS_WEBAPP_URL'
export const folderId = defaults.folderId
export const validGas = (value) => typeof value === 'string' && value.startsWith('https://script.google.com/')
export async function endpoint() {
  let url = defaults.scriptUrl
  try {
    const stored = localStorage.getItem(GAS_KEY)
    if (validGas(stored)) {
      url = stored
      if (localStorage.getItem('DKV_GAS_MANUAL_OVERRIDE') === '1') return stored
    }
    const res = await fetch('/drive-config.json', { cache: 'no-store', signal: AbortSignal.timeout(7000) })
    if (res.ok) {
      const config = await res.json()
      if (validGas(config.scriptUrl)) {
        url = config.scriptUrl
        localStorage.setItem(GAS_KEY, url)
      }
    }
  } catch {}
  return url
}
export function configure(url) {
  if (!validGas(url)) throw Error('URL Apps Script tidak sesuai.')
  localStorage.setItem(GAS_KEY, url)
  localStorage.setItem('DKV_GAS_MANUAL_OVERRIDE', '1')
}
export function post(url, payload) {
  if (!validGas(url)) throw Error('Alamat Drive tidak tersedia.')
  return fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(180000),
  }).then((response) => {
    if (!response.ok) throw Error('Drive')
    return response.json()
  })
}
function media(action, mode = 'readonly') {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('DKV_Media_Vault_DB', 1)
    request.onupgradeneeded = () => request.result.createObjectStore('files', { keyPath: 'id' })
    request.onerror = () => reject(request.error)
    request.onsuccess = () => {
      const db = request.result,
        tx = db.transaction('files', mode)
      const result = action(tx.objectStore('files'))
      tx.oncomplete = () => resolve(result.result)
      tx.onabort = () => reject(tx.error)
      db.close()
    }
  })
}
export const getBlob = (id) => media((store) => store.get(id)).then((item) => item?.blob)
export const cacheBlob = (id, file) =>
  media(
    (store) =>
      store.put({
        id,
        name: file.name,
        type: file.type || 'video/mp4',
        size: file.size,
        blob: file,
        savedAt: Date.now(),
      }),
    'readwrite',
  )
    .then(() => true)
    .catch(() => false)
export function localRecords() {
  const rows = JSON.parse(localStorage.getItem(LIST) || '[]')
  if (!Array.isArray(rows)) throw Error('Format data lokal tidak dikenal.')
  return rows
}
export function dashboardRecord(r) {
  const name = canonicalClassName(r.className)
  return {
    id: r.id,
    student_name: r.repName,
    student_nis: r.studentNis || '',
    group_num: r.groupNum,
    members: r.members,
    class_key: name.replace(/^XI DKV /, 'DKV').replace(/^X DKV /, 'XDKV'),
    className: name,
    class_name: name,
    subjectKey: r.subjectKey,
    subject: r.subject,
    task_id: r.taskId,
    task_title: r.taskTitle,
    created_at: r.createdAt,
    submitted_at: r.createdAtLabel,
    file_url: r.previewUrl || r.fileUrl,
    file_name: r.fileName || r.origFileName || 'Berkas_Tugas',
    method: r.method,
    score: null,
    status: 'Pending',
    note: r.notes || '',
  }
}
export function storeRecord(record) {
  const rows = localRecords()
  localStorage.setItem(LIST, JSON.stringify([record, ...rows.filter((r) => r?.id !== record.id)]))
  const state = JSON.parse(localStorage.getItem(DASH) || '{}')
  const prev = Array.isArray(state.submissions) ? state.submissions : []
  state.submissions = [dashboardRecord(record), ...prev.filter((r) => r?.id !== record.id)]
  localStorage.setItem(DASH, JSON.stringify(state))
}
export function mergeRecords(local, cloud) {
  const map = new Map()
  for (const row of [...cloud, ...local]) {
    if (!row?.id || !(row.fileName || row.driveFileId || row.fileUrl || row.previewUrl)) continue
    const key = row.cloudId || row.id
    map.set(key, { ...map.get(key), ...row })
  }
  return [...map.values()].sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')))
}
