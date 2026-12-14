import { titles, milestoneTitles } from '../data/covers.js'
import tasks from '../data/assignments.json' with { type: 'json' }
import { semesterOf, phaseOf, semesters, clean } from '../data/portal.js'
export { tasks }
const teams = {
  ILM: ['Sutradara', 'Penata kamera', 'Penata suara', 'Penata cahaya & kontinuitas', 'Pemeran', 'Editor'],
  'Film Pendek': [
    'Sutradara',
    'Penulis skenario',
    'Penata kamera',
    'Penata suara & foley',
    'Pemeran',
    'Editor',
  ],
  TVC: ['Sutradara iklan', 'Penata produk', 'Penata kamera', 'Penata cahaya', 'Model', 'Editor'],
  'Breaking News': ['Pembawa berita', 'Kamerawan', 'Editor audio & video', 'Penulis naskah'],
  'After Effects': ['Desainer aset', 'Animator', 'Penata suara', 'Editor'],
}
export function project(id) {
  if (id.startsWith('ae-')) return 'After Effects'
  if (id === 'pr-01') return 'TVC'
  if (semesterOf(id) === 1) return 'Breaking News'
  return ['ILM', 'Film Pendek'][phaseOf(id)]
}
export const crew = (id) => teams[project(id)].map((role) => role + ': ').join('\n')
export function taskOptions(select, sem, id, filter = false) {
  select.replaceChildren()
  if (filter) select.add(new Option('Semua pertemuan', 'all'))
  for (const semester of semesters) {
    if (sem !== 'all' && sem !== semester.id) continue
    const prefix = sem === 'all' ? `Semester ${semester.id} • ` : ''
    const groups = new Map()
    for (const item of Object.values(tasks)) {
      if (semesterOf(item.id) !== semester.id) continue
      const archived = /^(pr-0[56]|ae-)/.test(item.id)
      if (archived && !filter && item.id !== id) continue
      const phase = phaseOf(item.id)
      const label =
        semester.id === 1
          ? archived
            ? 'Materi tambahan'
            : 'Arsip semester 1'
          : `Pra-${phase ? 'SAS' : 'STS'} • ${semester.phases[phase]}`
      if (!groups.has(label)) {
        const group = document.createElement('optgroup')
        group.label = prefix + label
        groups.set(label, group)
        select.append(group)
      }
      const n = item.id.slice(-2)
      const milestone = semester.id === 1 ? '' : n === '05' ? 'STS • ' : n === '11' ? 'SAS • ' : ''
      const short =
        milestoneTitles[item.id] ||
        titles[item.id] ||
        clean(item.title.split(': ').slice(1).join(': ') || item.title)
      groups
        .get(label)
        .append(new Option(`${archived ? item.id.toUpperCase() : 'M' + n} • ${milestone}${short}`, item.id))
    }
  }
  select.value = filter ? 'all' : id
}
