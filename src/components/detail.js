import { $, dialogSetup, afterClose, yieldTask } from './shell.js'
import { labels } from './interactions.js'
import data from '../data/syllabus.json' with { type: 'json' }
import library from '../data/library.json' with { type: 'json' }
import { text as t, semesterOf } from '../data/portal.js'
import { cover, titles } from '../data/covers.js'
const dialog = dialogSetup(document.createElement('dialog'))
dialog.className = 'lesson-detail'
dialog.setAttribute('aria-labelledby', 'lesson-title')
document.body.append(dialog)
afterClose(dialog, () => dialog.replaceChildren())
const links = library.filter((x) => x.video || x.example)
function lessonMarkup(m, next) {
  const a = m.assignment
  const htmlSlides = m.directLinks[0].altUrl || m.directLinks[0].url
  return `<article>
 <header class="lesson-bar">
 <span class="index">S${semesterOf(m.id)} • M${m.weekNumber}</span>
 <div><a href="${a.submissionUrl}" class="pill cobalt">Kumpul tugas ↗</a> <button class="pill" data-close autofocus>Tutup ×</button></div></header>
 <div class="detail-content">
 <div class="lead"><div><span class="eyebrow">${t(m.phaseLabel)}</span>
 <h2 id="lesson-title">${t(m.title)}</h2>
 <p>${t(m.subtitle)}</p><p>${t(m.level)} • ${t(m.duration)}</p></div>
 <img src="${cover(m)}" width="960" height="600" alt=""></div>
 <section><h3>Fokus pertemuan</h3><div><h4>${t(m.category)}</h4><p>${t(m.overview)}</p><p><strong>${m.keyTerms.map(t).join(' • ')}</strong></p></div></section>
 <section><h3>Slide kelas</h3><div>
 <p>${t(m.mode)}</p><div class="deck" aria-label="Slide pertemuan">Memuat slide…</div>
 <div class="quick"><a href="${htmlSlides}">Buka slide asli ↗</a>
 ${m.slideDeck ? `<a href="${m.slideDeck.pdfUrl}" target="_blank" rel="noopener">Buka PDF ↗</a>` : ''}
 <button class="quiz-trigger">Kuis singkat ↓</button></div>
 ${m.slideDeck ? '<details class="pdf"><summary>Pratinjau PDF</summary></details>' : ''}
 ${m.directLinks
   .slice(1)
   .map((x) => `<a class="resource" href="${x.url}"><b>${t(x.title)} ↗</b><small>${t(x.desc)}</small></a>`)
   .join('')}
 </div></section>
 ${m.caseStudies?.length ? `<section><h3>Studi kasus</h3><div>${m.caseStudies.map((c) => `<details><summary>${t(c.brand)} • ${t(c.focus)}</summary><p>${t(c.tag)}</p><p>${t(c.concept)}</p></details>`).join('')}</div></section>` : ''}
 <section><h3>Alur kerja</h3><div>${m.breakdownStages.map((s) => `<div class="stage-step"><span class="index">${t(s.step)} • ${t(s.badge)}</span><h4>${t(s.name)}</h4><p>${t(s.desc)}</p></div>`).join('')}</div></section>
 <section><h3>Langkah praktik</h3><div>${m.tutorialSteps
   .map(
     (s) => `<details><summary>${t(s.title)}</summary><span class="index">${t(s.step)} • ${t(s.phase)}</span>
 <p>${t(s.action)}</p><p><b>${t(s.shortcut)}</b></p><p>${t(s.param)}</p></details>`,
   )
   .join('')}</div></section>
 <section><h3>Timeline</h3><div>${m.aeLayers.map((s) => `<div class="track"><span class="index">${t(s.type)} • ${t(s.inPoint)} • durasi ${t(s.duration)}</span><b>${t(s.name)}</b><small>${t(s.blend)}</small></div>`).join('')}</div></section>
 <section><h3>Materi &amp; berkas</h3><div>${m.assets
   .map(
     (s) => `<div class="resource"><span>${t(s.type)} • ${t(s.size)}</span>
 <b>${t(s.name)}</b>${s.downloadUrl ? `<a href="${s.downloadUrl}">${t(s.actionLabel)} ↗</a>` : `<small>${t(s.actionLabel)}</small>`}</div>`,
   )
   .join('')}
 <details><summary>Video referensi After Effects</summary>
 ${links.map((x) => `<a class="resource" href="${x.video || x.example}" target="_blank" rel="noopener">${x.video ? 'YouTube' : 'MP4'} • ${t(x.title)} ↗</a>`).join('')}</details></div></section>
 <section><h3>Kuis singkat</h3><div class="quiz-content"><button class="button start-quiz">Buka kuis</button></div></section>
 <section><h3>Tugas praktik</h3><div><h4>${t(a.title)}</h4><p>${t(a.description)}</p>
 <ul>${a.requirements.map((r) => `<li>${t(r)}</li>`).join('')}</ul>
 <p>${a.Formats.map(t).join(' • ')}</p><p><b>${t(a.FileNaming)}</b></p>
 <p>${t(a.submissionNote)}</p><p>${t(a.deadline)}</p>
 <a class="button cobalt" href="${a.submissionUrl}">Kumpul tugas ↗</a></div></section>
 <button class="following">${next ? `<span class="eyebrow">Pertemuan berikutnya</span>${t(titles[next.id])} →` : 'Kembali ke silabus ↑'}</button></div></article>`
}
export async function openLesson(id) {
  const i = data.findIndex((m) => m.id === id),
    m = data[i],
    next = data[i + 1]
  if (!m) return
  dialog.innerHTML = lessonMarkup(m, next)
  if (!dialog.open) dialog.showModal()
  else {
    labels(dialog)
    $('[data-close]', dialog).focus({ preventScroll: true })
  }
  dialog.scrollTop = 0
  $('.following', dialog).onclick = () => (next ? openLesson(next.id) : dialog.close())
  const deck = $('.deck', dialog),
    pdf = $('.pdf', dialog),
    host = $('.quiz-content', dialog)
  if (pdf)
    pdf.ontoggle = () => {
      if (pdf.open && !$('iframe', pdf)) {
        const frame = document.createElement('iframe')
        frame.src = m.slideDeck.pdfUrl
        frame.title = 'Modul PDF ' + m.title
        pdf.append(frame)
      }
    }
  let pending = false
  async function quiz() {
    if (!pending) {
      pending = true
      try {
        await (await import('./quiz.js')).mountQuiz(host, id)
      } catch {
        pending = false
        $('.start-quiz', host).textContent = 'Coba muat kuis lagi'
      }
    }
    host.scrollIntoView({ block: 'start', behavior: 'instant' })
    $('input,button', host)?.focus({ preventScroll: true })
  }
  $('.quiz-trigger', dialog).onclick = quiz
  $('.start-quiz', dialog).onclick = quiz
  await yieldTask()
  try {
    await (await import('./slides.js')).mountDeck(deck, m)
    labels(deck)
  } catch {
    deck.textContent = 'Gunakan tautan slide asli di bawah.'
  }
}
