import { semesterControl } from './studio.js'
import { classes, text } from '../data/portal.js'
import lessons from '../data/syllabus.json' with { type: 'json' }
import config from '../../drive-config.json' with { type: 'json' }
function field(id, label, hint, attrs = '') {
  return `<label class="field">${label}<input id="${id}" placeholder="${hint}" ${attrs}></label>`
}
function pin(id) {
  return `<label class="field">PIN pengampu<span class="pin-input"><input id="${id}" type="password" inputmode="numeric" autocomplete="current-password" required>
 <button type="button" data-eye="${id}">Tampilkan</button></span></label>`
}
function section(label, title, hint) {
  return `<div class="workspace-head"><span class="eyebrow">${label} • DKV</span><h1>${title}</h1><p>${hint}</p></div>`
}
export function submission() {
  return `<div class="workspace wrap">
 ${section('Portal pengumpulan', 'Kumpul Tugas', 'Pilih pertemuan, isi data tim, lalu unggah karya atau kirim tautannya.')}
 <form id="submission">
 <div class="paper form-paper">
 <fieldset><legend><span class="index">01</span>Pilih tugas</legend>
 ${semesterControl(true)}
 <label class="field">Pertemuan<select id="taskSelect" required></select></label>
 <details id="criteria"><summary>Lihat Kriteria &amp; Format Penamaan File</summary>
 <div id="taskGuideBox"></div><div id="requirements"></div>
 <p>Batas pengumpulan<br><strong id="taskDeadlineTag"></strong></p></details>
 ${lessons
   .map(
     (
       m,
     ) => `<template id="guide-${m.id}"><p>Format berkas<br><strong>${m.assignment.Formats.map(text).join(', ')}</strong></p>
 <p>Nama berkas<br><strong>${text(m.assignment.FileNaming)}</strong></p><p>${text(m.assignment.submissionNote)}</p>
 <ul>${m.assignment.requirements.map((r) => `<li>${text(r)}</li>`).join('')}</ul></template>`,
   )
   .join('')}
 </fieldset>
 <fieldset><legend><span class="index">02</span>Identitas tim</legend>
 <div class="pair"><label class="field">Kelas<select id="classSelect">${classes.map((cls) => `<option ${cls === 'XI DKV 1' ? 'selected' : ''}>${cls}</option>`).join('')}</select></label>
 <label class="field">Nomor kelompok<select id="groupNum" required><option value="">Pilih kelompok</option>
 ${Array.from({ length: 10 }, (_, i) => `<option>Kelompok ${i + 1}</option>`).join('')}<option value="Kelompok Mandiri">Mandiri / Individu</option></select></label></div>
 ${field('repName', 'Nama perwakilan', 'Nama lengkap', 'required autocomplete="name"')}
 <label class="field">Anggota &amp; peran kru<textarea id="groupMembers" rows="4" required placeholder="Tuliskan nama dan peran setiap anggota tim."></textarea></label>
 <button type="button" class="text-link" id="fillTeam">+ Isi format tim</button>
 </fieldset>
 <fieldset><legend><span class="index">03</span>Metode penyerahan</legend>
 <div class="segments methods" role="group" aria-label="Metode penyerahan">
 <button type="button" data-method="file">Upload File</button><button type="button" data-method="drive">Link Google Drive</button><button type="button" data-method="youtube">Link YouTube</button></div>
 <div data-panel="file">
 <label id="fileDropzone"><span aria-hidden="true">↑</span><strong id="dropzoneLabel">Pilih atau letakkan berkas di sini</strong>
 <small>Maksimal 200 MB</small><input type="file" id="fileUpload" accept=".mp4,.mov,.avi,.mkv,.webm,.mp3,.wav,.zip,.rar,.7z,.pdf,.prproj,.aep,.jpg,.jpeg,.png,.webp,.ai,.eps,.svg"></label>
 <p class="hint">Unggah langsung ke Drive hingga 45 MB. Untuk berkas lebih besar, kirim tautan Drive agar guru bisa membukanya.</p>
 <p id="fileStatusBox" role="status"></p><div id="localMediaPreviewBox"></div></div>
 <div data-panel="drive" hidden>${field('driveUrl', 'Tautan Google Drive', 'drive.google.com/…', 'inputmode="url"')}<p class="hint">Pastikan guru memiliki akses untuk melihat berkas.</p></div>
 <div data-panel="youtube" hidden>${field('youtubeUrl', 'Tautan YouTube', 'youtu.be/…', 'inputmode="url"')}<p class="hint">Pilih visibilitas Publik atau Tidak Publik agar video bisa ditonton.</p></div>
 </fieldset></div>
 <aside class="paper receipt">
 <h2>Ringkasan tugas</h2>
 <dl>${['Semester', 'Pertemuan', 'Kelas & kelompok', 'Perwakilan', 'Metode / berkas'].map((label, i) => `<div><dt>${label}</dt><dd id="receipt-${i}"></dd></div>`).join('')}</dl>
 <details><summary>Format pesan siap salin</summary><p id="message"></p></details>
 <div id="uploadProgressWrap" hidden><div><span id="uploadProgressText"></span><span id="uploadProgressPct"></span></div><progress id="uploadProgressBar" max="100" aria-label="Progres pengiriman"></progress></div>
 <p role="alert" id="submitError"></p>
 <button class="button cobalt" id="btnSubmitTask">Unggah &amp; Kirim Tugas</button>
 <button type="button" class="button line" data-copy>Salin Format Teks</button>
 </aside></form></div>
 <dialog class="popup" id="successModal" aria-labelledby="modalSuccessTitle">
 <div><h2 id="modalSuccessTitle"></h2><p id="modalSuccessDesc"></p>
 <p id="modalTextPreview"></p>
 <a id="btnModalOpen" class="button cobalt" target="_blank" rel="noopener">Kirim bukti via WhatsApp ↗</a>
 <div class="quick"><button data-copy>Salin format teks</button><a href="/dashboard">Dasbor guru ↗</a></div>
 <button class="pill line" data-close>Tutup</button></div></dialog>`
}
export function gallery() {
  return `<div class="workspace wrap">
 ${section('Database tugas', 'Galeri Karya', 'Telusuri karya dan rekap tugas berdasarkan semester, kelas, atau pertemuan.')}
 <form class="paper gate" id="fullPagePinLock">
 <h2>Akses pengampu</h2>
 <p>Masukkan PIN untuk melihat karya siswa.</p>
 ${pin('pagePinField')}<p class="error" id="pagePinErr" role="alert"></p>
 <button class="button cobalt">Buka galeri ↗</button>
 <div class="quick"><a href="/kumpul-tugas">Kumpul tugas ↗</a><a href="/dashboard">Dasbor guru ↗</a></div></form>
 <div id="protectedDatabaseContent" hidden>
 <div class="paper filters">
 ${semesterControl(false, true)}
 <div class="class-filter" role="group" aria-label="Kelas">
 ${['all', ...classes].map((c) => `<button type="button" data-cls="${c}" aria-pressed="${c === 'all'}">${c === 'all' ? 'Semua kelas' : c}</button>`).join('')}</div>
 <div class="filter-fields">
 <label class="field">Mata pelajaran<select id="filterSubjectSelect">
 <option value="all">Semua pelajaran</option><option value="editing_audio_video">Editing Audio &amp; Video</option>
 <option value="perangkat_lunak">Perangkat Lunak</option></select></label>
 <label class="field">Pertemuan<select id="filterTaskSelect"></select></label>
 ${field('searchQueryInput', 'Cari karya', 'Nama, kru, atau judul…', 'type="search"')}</div>
 <div class="quick"><button id="refresh">Sinkronkan</button><button id="xlsx">Unduh Excel</button><button id="csv">Unduh CSV</button><button id="setup">Atur Drive</button>
 <a href="/dashboard">Dasbor guru ↗</a><a href="/kumpul-tugas">Kumpul tugas ↗</a></div></div>
 <div class="results-head"><div><h2 id="count" aria-live="polite"></h2><p id="syncStatusText" role="status"></p></div>
 <div class="segments" role="group" aria-label="Tampilan">
 <button data-view="gallery" aria-pressed="true">Galeri</button><button data-view="table" aria-pressed="false">Tabel</button></div></div>
 <div id="results"></div>
 <nav aria-label="Halaman karya" id="pagination"></nav>
 <details id="driveFolder"><summary>Folder Google Drive kelas</summary>
 <div class="quick"><button data-drive="grid">Kisi</button><button data-drive="list">Daftar</button>
 <a target="_blank" rel="noopener" href="https://drive.google.com/drive/folders/${config.folderId}">Buka Drive ↗</a></div>
 <iframe title="Folder tugas kelas" id="driveFolderIframe"></iframe></details>
 </div>
 <dialog id="setupModal" class="popup" aria-labelledby="setup-title"><div>
 <h2 id="setup-title">Pengaturan Drive</h2>
 <form id="pinGateBox">${pin('guruPinInput')}<p class="error" role="alert"></p><button class="button">Lanjutkan</button></form>
 <form id="configContentBox" hidden>
 ${field('gasUrlInput', 'URL aplikasi Google Apps Script', 'https://script.google.com/…', 'type="url" required')}
 <p>Salin kode ke Apps Script, lalu tempel alamat aplikasi yang sudah diterbitkan.</p>
 <details><summary>Lihat kode</summary><pre id="appsScriptCodePreview"></pre></details>
 <button type="button" id="copyCode" class="button line">Salin kode</button>
 <button class="button cobalt">Simpan URL</button></form>
 <button class="pill line" data-close>Tutup</button></div></dialog></div>`
}
