import { $, $$, notify } from './shell.js'
import { replay } from './reveals.js'
import { semesterOf, semesters } from '../data/portal.js'
export function syllabus() {
  const controls = $$('.semesters button')
  const list = $$('.lesson')
  let current,
    ready = false
  function filter(phase) {
    let index = 0
    for (const el of list) {
      el.hidden = Number(el.dataset.term) !== current || (phase !== -1 && Number(el.dataset.phase) !== phase)
      if (!el.hidden) el.classList.toggle('offset', ++index % 2 === 0)
    }
    if (ready) replay(list.filter((el) => !el.hidden))
    $$('.phases button').forEach((btn, i) => btn.setAttribute('aria-pressed', i === phase + 1))
  }
  function choose(id) {
    current = id
    controls.forEach((btn) => btn.setAttribute('aria-pressed', Number(btn.dataset.sem) === id))
    const labels = semesters
      .find((s) => s.id === id)
      .phases.map((s, i) => (id === 1 ? s : `Pra-${i ? 'SAS' : 'STS'} • ${s}`))
    $('.phases').replaceChildren(
      ...['Semua', ...labels].map((label, i) => {
        const btn = document.createElement('button')
        btn.textContent = label
        btn.onclick = () => filter(i - 1)
        return btn
      }),
    )
    filter(-1)
  }
  controls.forEach((btn, i) => {
    btn.onclick = () => choose(Number(btn.dataset.sem))
    btn.onkeydown = (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
      const next = controls[(i + (e.key === 'ArrowLeft' ? controls.length - 1 : 1)) % controls.length]
      next.focus()
      next.click()
    }
  })
  const query = new URLSearchParams(location.search),
    sem = Number(query.get('sem')),
    id = query.get('id')
  choose(id ? semesterOf(id) : [1, 2].includes(sem) ? sem : 2)
  ready = true
  let opening = false
  document.addEventListener('click', async (event) => {
    const btn = event.target.closest('[data-meeting],[data-quiz]')
    if (!btn || opening) return
    opening = true
    try {
      if (btn.dataset.quiz) await (await import('./quiz.js')).quickQuiz(btn.dataset.quiz)
      else await (await import('./detail.js')).openLesson(btn.dataset.meeting)
    } catch {
      notify('Materi belum dapat dimuat. Coba muat ulang.')
    } finally {
      opening = false
    }
  })
  if (id)
    $$('[data-meeting]')
      .find((el) => el.dataset.meeting === id)
      ?.click()
  if (location.hash === '#materi') $('#secCurriculum').scrollIntoView({ behavior: 'instant' })
  if (location.hash === '#about') location.replace('/about/')
}
