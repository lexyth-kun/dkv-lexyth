export const navigation = [
  ['Beranda', '/'],
  ['Katalog Materi', '/materi-siswa'],
  ['Tentang & Mentor', '/about/'],
  ['Kumpul Tugas', '/kumpul-tugas'],
  ['Galeri Karya', '/database-tugas'],
  ['RuangKuis', '/quiz'],
  ['Portal Guru', '/dashboard-guru'],
]
export const contacts = [
  ['Instagram', '@lexyth', 'https://instagram.com/lexyth'],
  ['YouTube', '@lexyth', 'https://youtube.com/@lexyth'],
  ['GitHub', 'github.com/lexyth', 'https://github.com/lexyth'],
]
export const semesters = [
  { id: 2, status: 'Aktif', count: 11, phases: ['ILM', 'Film Pendek'] },
  { id: 1, status: 'Arsip', count: 4, phases: ['Dasar Editing', 'Audio & Grafis'] },
]
export const classes = [1, 2, 3].map((n) => `XI DKV ${n}`)
export function canonicalClassName(raw = '') {
  const match = raw.trim().match(/^(?:kelas\s*)?(XI)?\s*(?:DKV|-)\s*([1-3])$/i)
  return match ? `XI DKV ${match[2]}` : raw.trim()
}
export const semesterOf = (id) => (id?.startsWith('s2-') ? 2 : 1)
export const firstTask = (sem) => (sem === 1 ? 'pr-01' : 's2-01')
export const phaseOf = (id) => (Number(id.slice(-2)) <= (semesterOf(id) === 1 ? 2 : 5) ? 0 : 1)
export function requestedTask(query, tasks) {
  const id = [query.get('id'), query.get('task')].find((id) => Object.hasOwn(tasks, id))
  const sem = Number(query.get('sem')?.replace(/^sem?/, ''))
  return id || firstTask([1, 2].includes(sem) ? sem : 2)
}
export const slideUrl = (meeting, index) =>
  `${meeting.slideDeck.basePath}/slide-${String(index + 1).padStart(2, '0')}.webp?v=${meeting.slideDeck.version}`
export const text = (value) =>
  String(value ?? '')
    .replaceAll('—', '•')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
export const clean = (value) => value.replaceAll('—', '•')
export const number = (n) => String(n).padStart(2, '0')
