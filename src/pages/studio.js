import lessons from '../data/syllabus.json' with { type: 'json' }
import extras from '../data/library.json' with { type: 'json' }
import { cover, titles, summaries } from '../data/covers.js'
import { semesterOf, phaseOf, semesters, text } from '../data/portal.js'
export function semesterControl(form = false, all = false) {
  return `<div class="segments semesters" role="group" aria-label="Semester">${all ? '<button type="button" data-sem="all" aria-pressed="true">Semua</button>' : ''}
 ${semesters.map(({ id, status, count }) => `<button type="button" aria-pressed="${!all && id === 2}" data-sem="${id}">Semester ${id}${all ? '' : `<small>${status}${form ? ' • ' + count + ' pertemuan' : ''}</small>`}</button>`).join('')}</div>`
}
function scene(name) {
  return `<div data-scene="${name}" aria-hidden="true"><img src="/thumbnails/studio/${name}.webp" width="1200" height="1200" alt="" ${name === 'lens' ? 'fetchpriority="high"' : 'loading="lazy"'}></div>`
}
function masked(...lines) {
  return lines.map((line) => `<span class="mask"><span>${text(line)}</span></span>`).join(' ')
}
function card(m, catalogue) {
  const sem = semesterOf(m.id),
    phase = phaseOf(m.id)
  const tag = sem === 1 ? 'Arsip' : phase ? 'Pra-SAS' : 'Pra-STS'
  const url = m.directLinks[0].altUrl || m.directLinks[0].url
  const quick = `<div class="quick">
 <a href="${url}">Buka slide ↗</a>
 ${m.slideDeck ? `<a href="${m.slideDeck.pdfUrl}">PDF ↗</a>` : ''}
 <button data-quiz="${m.id}">Kuis singkat</button>
 ${m.directLinks
   .slice(1)
   .map(
     (link) =>
       `<a href="${link.url}">${link.url.startsWith('https') ? 'RuangKuis' : 'Panduan syuting'} ↗</a>`,
   )
   .join('')}
 <a href="${m.assignment.submissionUrl}">Kumpul tugas ↗</a></div>`
  return `<article class="lesson" data-phase="${phase}" data-term="${sem}" ${sem === 2 ? '' : 'hidden'}>
 <button type="button" data-meeting="${m.id}" aria-haspopup="dialog">
 <span class="cover"><img width="960" height="600" loading="lazy" decoding="async" src="${cover(m)}" alt=""></span>
 <span class="caption"><span class="index">S${sem} • M${m.weekNumber} • ${tag}</span>
 <strong>${text(catalogue ? m.title : titles[m.id])}</strong>
 <span class="summary">${text(summaries[m.id])}</span></span>
 </button>${catalogue ? quick : ''}</article>`
}
function curriculum(catalogue = false) {
  return `<section id="secCurriculum" class="wrap ${catalogue ? 'catalog' : 'featured'}">
 <div class="curriculum-head">
 ${catalogue ? '<h1>Katalog Materi</h1>' : '<h2 id="silabus">Silabus</h2>'}
 ${semesterControl()}</div>
 <div class="browse"><div class="phases" role="group" aria-label="Tahap belajar"></div>
 <div class="quick"><a href="/panduan-shooting-pro.html">Panduan syuting ↗</a>
 ${catalogue ? '<a href="/panduan-guru">Panduan guru ↗</a>' : '<a href="/materi-siswa">Katalog materi ↗</a>'}
 <a href="/quiz">RuangKuis ↗</a></div></div>
 <div class="lessons">${lessons.map((m) => card(m, catalogue)).join('\n')}</div>
 </section>`
}
export function home() {
  return `<section class="hero wrap">
 ${scene('lens')}
 <div class="intro">
 <h1>${masked('Editing Audio', '& Video.', 'Presisi Visual.')}</h1>
 <p>Belajar menata gambar dan suara dari balik kamera hingga meja editing di DKV SMK Bina Bangsa.</p>
 <a href="#silabus" class="button cobalt">Jelajahi Silabus <span aria-hidden="true">↓</span></a>
 </div>
 <div class="cue"><span>+</span><a href="#showreel" class="eyebrow">Gulir untuk menjelajah ↓</a><span>+</span></div>
 </section>
 <section id="showreel" aria-label="Showreel Kak Adrian" class="reel" data-tone="dark">
 <div class="reel-frame">
 <video width="1280" height="720" playsinline preload="none" poster="/thumbnails/showreel-poster.jpg" id="reelVideo" aria-label="Showreel Kak Adrian"></video>
 <div class="transport"><button id="playReel">Putar</button><button id="muteReel">Bisukan</button>
 <input type="range" id="seek" min="0" step="0.1" value="0" aria-label="Posisi video"><output id="time" class="index" aria-live="off">00:00 / 00:00</output></div></div>
 </section>
 <section class="manifesto wrap">
 <h2>${['Melampaui', 'Teknis.', 'Melatih Rasa', 'Visual.'].map((s) => `<span class="manifest-line"><span>${s}</span></span>`).join(' ')}</h2>
 <div class="manifest-art">${scene('film')}<p>Kapan harus memotong adegan? Kapan suara perlu dibiarkan mengisi ruang? Di kelas, kita mencoba beberapa versi dan melihat bagaimana satu potongan kecil mengubah rasa sebuah cerita.</p></div>
 </section>
 ${curriculum()}
 <section class="studio" data-tone="dark"><div class="wrap">
 ${scene('studio')}<div class="pillars">
 <h2 class="eyebrow">Empat tahap produksi</h2>
 <ol>${['Pra-Produksi', 'Shooting', 'Editing & Audio', 'Publikasi & Portofolio'].map((item, i) => `<li><span class="index">0${i + 1}</span>${text(item)}</li>`).join('')}</ol></div></div></section>
`
}
export function cta() {
  return `<section class="cta wrap" data-tone="blue">
 <h2>${masked('Siap Mulai', 'Praktik di Kelas?')}</h2>
 <div><a class="button" href="/materi-siswa">Buka Materi <span aria-hidden="true">↗</span></a>
 <a class="button line" href="/kumpul-tugas">Kumpul Tugas <span aria-hidden="true">↗</span></a></div></section>`
}
export function catalog() {
  return `${curriculum(true)}
 <section class="archive wrap"><h2>Arsip PAV &amp; After Effects</h2>
 <p>Materi tambahan dari kelas produksi audio visual dan perangkat lunak.</p>
 ${extras
   .map(
     (x) => `<article><span class="index">${x.id.toUpperCase()}</span>
 <h3><a href="${x.url}">${text(x.title)} ↗</a></h3>
 <div class="quick">${x.video ? `<a href="${x.video}">YouTube ↗</a>` : ''}
 ${x.pdf ? `<a href="${x.pdf}">PDF ↗</a>` : ''}
 ${x.example ? `<a href="${x.example}">Contoh video ↗</a>` : ''}
 <button data-quiz="${x.id}">Kuis singkat</button>
 <a href="/kumpul-tugas?id=${x.id}">Kumpul tugas ↗</a></div></article>`,
   )
   .join('')}</section>`
}
