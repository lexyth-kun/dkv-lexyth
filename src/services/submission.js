import { cacheBlob, post, storeRecord } from './storage.js'
import { clean } from '../data/portal.js'
export const MAX_FILE_SIZE_BYTES = 200 * 1024 * 1024
export const GAS_FILE_LIMIT = 45 * 1024 * 1024
export const WA_PHONE_NUMBER = '27748304118'
export function link(raw) {
  const trimmed = raw.trim()
  if (!trimmed) return ''
  const url = /^https?:\/\//i.test(trimmed) ? trimmed : 'https://' + trimmed
  try {
    const parsed = new URL(url)
    return parsed.hostname.includes('.') ? url : ''
  } catch {
    return ''
  }
}
export function buildSubmissionText({
  task,
  method,
  repName,
  groupNum,
  members,
  className,
  file,
  externalUrl,
}) {
  const team =
    members
      .split(/[\n,]+/)
      .map((m) => m.trim())
      .filter(Boolean)
      .join(', ') || '[nama anggota & tim]'
  const detail =
    method === 'file'
      ? file
        ? `file: ${file.name} (${(file.size / 1048576).toFixed(1)} MB)`
        : 'file: [berkas video .mp4 / tugas]'
      : method === 'drive'
        ? 'link Drive: ' + (externalUrl || '[tautan link google drive]')
        : 'link YouTube: ' + (externalUrl || '[tautan link youtube]')
  return `Halo, kami dari kelas *${className}* (*${groupNum || '[kelompok berapa]'}* - Perwakilan: *${repName || '[nama perwakilan]'}*) dengan susunan tim: *${team}* telah mengumpulkan *${clean(task.title)}* (*${detail}*).`
}
function base64(file, progress) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onprogress = (e) => {
      if (e.lengthComputable) progress(20 + Math.round((50 * e.loaded) / e.total), 'Membaca berkas')
    }
    reader.onload = () => resolve(reader.result.split(',')[1])
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })
}
export async function submit(
  { task, className, groupNum, repName, members, method, file, externalUrl },
  gasWebAppUrl,
  progress,
) {
  if (method === 'file' && (!file || file.size > MAX_FILE_SIZE_BYTES))
    throw Error('Pilih satu berkas hingga 200 MB.')
  if (method !== 'file' && !externalUrl) throw Error('Periksa tautan karya.')
  const now = new Date()
  const id = 'sub_' + now.getTime() + '_' + Math.random().toString(36).slice(2, 7)
  const subjectKey = task.subjectKey || 'editing_audio_video'
  const subject = subjectKey === 'perangkat_lunak' ? 'Perangkat Lunak' : 'Editing Audio & Video'
  const metadata = {
    className,
    subjectKey,
    subject,
    taskId: task.id,
    taskTitle: task.title,
    groupNum,
    repName,
    members,
    method,
    fileName: file?.name || '',
    fileSizeLabel: file ? (file.size / 1048576).toFixed(2) + ' MB' : '-',
    mimeType: file ? file.type || 'video/mp4' : '',
  }
  const record = {
    ...metadata,
    id,
    createdAt: now.toISOString(),
    createdAtLabel:
      now.toLocaleString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Asia/Jakarta',
      }) + ' WIB',
    fileName: file ? `${className.replace(/\s+/g, '_')}_${groupNum.replace(/\s+/g, '_')}_${file.name}` : '',
    origFileName: metadata.fileName,
    fileUrl: externalUrl,
    previewUrl: externalUrl,
    hasLocalBlob: false,
    uploadedToDrive: false,
  }
  progress(5, 'Menyimpan di perangkat')
  if (file) record.hasLocalBlob = await cacheBlob(id, file)
  progress(20, 'Menyiapkan tugas')
  // The deployed GAS contract accepts metadata for larger files, but no bytes.
  // Never count that response as delivery of a file.
  const tooLarge = file?.size > GAS_FILE_LIMIT
  try {
    const fileBase64 = file && !tooLarge ? await base64(file, progress) : ''
    progress(75, tooLarge ? 'Mengirim data tugas' : 'Menunggu konfirmasi Drive')
    const response = await post(await gasWebAppUrl, {
      action: 'upload',
      ...metadata,
      fileBase64,
      externalUrl,
    })
    if (response.status === 'ok' && response.record) {
      const remote = response.record
      record.cloudId = remote.id
      record.fileUrl = remote.fileUrl || record.fileUrl
      record.previewUrl = remote.previewUrl || record.previewUrl
      record.driveFileId = remote.driveFileId || ''
      record.uploadedToDrive = !tooLarge && Boolean(record.fileUrl || record.driveFileId || record.previewUrl)
    }
  } catch {
    /* The local copy remains available if Drive cannot be reached. */
  }
  let saved = false
  try {
    storeRecord(record)
    saved = !file || record.hasLocalBlob
  } catch {}
  if (!saved && !record.uploadedToDrive)
    throw Error('Tugas belum tersimpan. Periksa koneksi atau ruang penyimpanan, lalu coba lagi.')
  progress(100, record.uploadedToDrive ? 'Terkirim ke Drive' : 'Tersimpan di perangkat')
  return { record, saved, tooLarge }
}
