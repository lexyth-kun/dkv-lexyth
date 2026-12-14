import { folderId } from './storage.js'
const folder = 'https://drive.google.com/drive/folders/' + folderId
export async function excel(rows) {
  await import('/assets/excel-report-exporter.js')
  window.DKVExcelExporter.exportRekapTugasXlsx({
    teacherName: 'Adrian Ali Muthi, S.Ds',
    subjectLabel: 'Desain Komunikasi Visual',
    subjectCode: 'DKV',
    classLabel: 'Semua Kelas DKV',
    rows: rows.map((s) => ({
      submittedAt: s.createdAtLabel || s.createdAt || '-',
      className: s.className || '-',
      nis: s.studentNis || s.student_nis || '-',
      studentName: s.repName || s.studentName || '-',
      groupNum: s.groupNum || '',
      members: s.members || '',
      taskTitle: s.taskTitle || '-',
      status: s.score != null && s.score !== '' ? 'Sudah Dinilai' : 'Terkirim',
      score: s.score != null && s.score !== '' ? Number(s.score) : null,
      feedback: s.feedback || '-',
      fileUrl: s.fileUrl || folder,
    })),
  })
}
export function csv(rows) {
  const headers = [
    'Waktu',
    'Kelas',
    'Kelompok',
    'Perwakilan',
    'Tim yang Bertugas',
    'ID Tugas',
    'Judul Tugas',
    'Nama File',
    'Link Drive',
  ]
  const cells = rows.map((s) => [
    s.createdAtLabel || s.createdAt,
    s.className,
    s.groupNum,
    s.repName,
    (s.members || '').replace(/\n/g, ' | '),
    s.taskId,
    s.taskTitle,
    s.fileName || '-',
    s.fileUrl || folder,
  ])
  const content = [headers, ...cells]
    .map((row) =>
      row
        .map(
          (value) =>
            '"' +
            String(value ?? '')
              .replace(/^[=+\-@\t\r]/, "'$&")
              .replaceAll('"', '""') +
            '"',
        )
        .join(','),
    )
    .join('\n')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob(['\uFEFF' + content], { type: 'text/csv;charset=utf-8;' }))
  a.download = 'Rekap_Tugas_DKV_' + new Date().toISOString().slice(0, 10) + '.csv'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 5000)
}
