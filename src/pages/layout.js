import { navigation, contacts, text } from '../data/portal.js'
import { home, catalog, cta } from './studio.js'
import { submission, gallery } from './workspace.js'
export const pages = {
  index: [
    'Editing Audio & Video',
    'Materi dan praktik produksi video untuk siswa XI DKV SMK Bina Bangsa.',
    home,
  ],
  'materi-siswa': [
    'Katalog Materi',
    'Slide kelas, panduan praktik, dan kuis XI DKV untuk dua semester.',
    catalog,
  ],
  'kumpul-tugas': ['Kumpul Tugas', 'Pilih pertemuan dan kirim karya tim XI DKV ke guru.', submission],
  'database-tugas': ['Galeri Karya', 'Lihat dan kelola karya siswa XI DKV sesuai semester dan kelas.', gallery],
}
const logo = '<img src="/about/assets/logo.webp" width="48" height="48" alt="" loading="lazy">'
const brand = '<a class="brand" href="/">DKV LEXYTH</a>'
function header(name) {
  const isForm = name === 'kumpul-tugas'
  const path = name === 'index' ? '/' : '/' + name
  return `<a href="#utama" class="skip">Lewati navigasi</a>
 <header id="topbar" data-tone="light">
 ${brand}
 <div class="tools">
 ${
   name === 'index'
     ? `<button class="circle" id="motion" aria-label="Jeda gerakan"><span class="pause-symbol"></span></button>
 <button class="circle" id="sound" aria-label="Musik latar" aria-pressed="false"><i></i><i></i><i></i></button>`
     : ''
 }
 <a class="pill main-link" href="${isForm ? '/materi-siswa' : '/kumpul-tugas'}">${isForm ? 'Silabus' : 'Kumpul Tugas'} <span aria-hidden="true">•</span></a>
 <button class="pill menu-btn" id="menuBtn" aria-expanded="false" aria-controls="menu" aria-haspopup="dialog">Menu <span aria-hidden="true">••</span></button>
 </div></header>
 <dialog id="menu" aria-label="Navigasi utama">
 <div class="menu-wrap">
 <button class="pill menu-btn" data-close>Tutup <span aria-hidden="true">••</span></button>
 <nav>${navigation.map(([label, url]) => `<a ${path === url ? 'aria-current="page"' : ''} href="${url}">${text(label)}</a>`).join('')}
 <div class="menu-school">${logo} SMK Bina Bangsa • DKV</div></nav>
 </div></dialog>`
}
function footer() {
  return `<footer class="footer wrap" data-tone="light">
 <div class="foot-grid">
 <div><div class="mentor">${logo}<div><p class="eyebrow">SMK Bina Bangsa • DKV</p><h2>Kak Adrian (Adrian Ali Muthi, S.Ds)</h2></div></div>
 <p>Pengajar Editing Audio &amp; Video, desain grafis, produksi konten AI, dan desain web.</p>
 <button class="button line" id="install" hidden>Pasang Portal DKV</button></div>
 <nav aria-label="Portal DKV"><h3 class="eyebrow">Portal DKV</h3>
 ${[navigation[0], navigation[1], navigation[3], navigation[4], ['Presensi Kelas', '/absensi']].map(([label, url]) => `<a href="${url}">${label}</a>`).join('')}</nav>
 <div><h3 class="eyebrow">Kontak &amp; kanal resmi</h3>
 <a class="email" href="mailto:hello@lexyth.my.id">hello@lexyth.my.id</a>
 ${contacts.map(([label, handle, url]) => `<a href="${url}">${label} <small>${handle}</small></a>`).join('')}</div></div>
 <div class="foot-base"><small>© 2026 Portal DKV SMK Bina Bangsa • Kak Adrian</small>
 <a href="#atas" class="pill line">Kembali ke atas <span aria-hidden="true">↑</span></a></div></footer>
 <a href="/about/" class="next wrap" data-tone="dark"><div>
 <span class="eyebrow">Tentang Mentor • Halaman berikutnya</span>
 <strong>Tentang Mentor</strong>
 <small>Gulir terus atau klik untuk mengenal Kak Adrian</small></div><span class="circle" aria-hidden="true">→</span></a>`
}
export function layout(name, js, css, preloads, renderer) {
  const [title, description, body] = pages[name]
  return `<!doctype html>
<html lang="id" id="atas">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${text(title)} • DKV LEXYTH</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="#F0F1FA">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Portal DKV">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="icon" href="/favicon-32x32.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
${['400.woff2', '700.woff2', 'Variable.ttf'].map((file) => `<link rel="preload" as="font" type="font/${file.split('.').pop()}" ${file.endsWith('.ttf') ? 'fetchpriority="low"' : ''} href="/assets/fonts/Inter-${file}" crossorigin>`).join('\n')}
<link rel="stylesheet" href="${css}">
${preloads.map((url) => `<link rel="modulepreload" href="/${url}">`).join('\n')}
<script type="module" ${name === 'index' ? `data-renderer="${renderer}"` : ''} src="${js}"></script>
</head>
<body class="page-${name}">
${name === 'index' ? '<div class="loader" hidden aria-hidden="true"><b>DKV LEXYTH</b><span>000</span></div>' : ''}
${header(name)}
<main id="utama" tabindex="-1">${body()}</main>
${name === 'index' ? cta() : ''}
${footer()}
<div id="notice" role="status"></div>
</body></html>
`
}
