(function () {
  var body = document.body;
  if (!body) return;

  var rawPdfUrl = body.getAttribute('data-pdf-url') || '';
  var pdfMode = body.getAttribute('data-pdf-mode') || 'auto'; // 'always' | 'auto'
  var pdfTitle = body.getAttribute('data-pdf-title') || document.title || 'Modul PDF Materi';
  if (!rawPdfUrl) return;

  var SLIDE_VERSION = '20261207d';
  var PAV_SLIDE_DECKS = {
    '1': {
      id: 'pr-01',
      count: 13,
      label: 'Pertemuan 01 — Pra-Produksi & Storyboard 6 Frame (Iklan Produk TVC)',
      titles: [
        'Cover: Pra-Produksi Iklan Produk TVC (Pertemuan 1)',
        'Apa itu Pra-Produksi? (70% Penentu Kesuksesan)',
        'Fondasi Pra-Produksi: Ide, Tema & Konsep',
        'Apa itu Storyboard? (Pengertian & 3 Tujuan Utama)',
        'Apa itu Ide? (Masalah Harian & Produk Solusi)',
        'Apa itu Tema? (Payung Besar & Nuansa Emosi)',
        'Konsep Eksekusi: TVC Monolog 16:9 vs Vlog Biasa',
        '5 Ukuran Shot Kamera (WS, MS, MCU, CU, ECU)',
        'Contoh Iklan Produk: Ultra Milk',
        'Contoh Iklan Produk: Scarlett',
        "Contoh Iklan Produk: Slai O'lai",
        'Brief Tugas 1: Pra-Produksi Monolog & Storyboard 6 Frame',
        'Penutup: Plan it Like a Pro!'
      ]
    },
    '2': {
      id: 'pr-02',
      count: 8,
      label: 'Pertemuan 02 — Rough Cut & Foldering (Anti Media Offline)',
      titles: [
        'Cover: Rough Cut & Foldering (Pertemuan 2)',
        'Apa itu Media Offline? & Solusi Folder Induk Drive D:',
        'Standar 5 Subfolder di Data D:\\',
        'Workspace Premiere Pro (4 Panel Utama)',
        'Fungsi 4 Panel Utama Premiere Pro',
        'Playhead & Shortcut (I, O, Q, W)',
        'Shortcut Premiere (Rough Cut & Ripple Edit)',
        'Penutup: Cut it Like a Pro!'
      ]
    },
    '3': {
      id: 'pr-03',
      count: 11,
      label: 'Pertemuan 03 — Tata Suara: Audio Denoise & Ducking',
      titles: [
        'Cover: Tata Suara — Ducking & Denoise Audio (Pertemuan 3)',
        'Apa itu Ducking? (50% Kualitas Video & Masalah Audio Amatir)',
        'Analogi Ducking (Mengecilkan Musik Saat Telepon Masuk)',
        'Disiplin Pemisahan: 3 Jalur Audio (A1, A2, A3)',
        'Disiplin Mixing: Kebiasaan Pemula vs Standar Profesional',
        'Langkah 1: Ratakan Volume Vokal (-6 dB) dengan Tombol G & Audio Meter',
        'Langkah 2: Efek DeNoise (20%–35% Jernih Alami vs 80%–100% Robot)',
        'Langkah 3: Audio Ducking di A3 (Pola 4 Titik Keyframe)',
        'Visualisasi Kurva Trapesium Ducking (4 Titik dengan Pen Tool P)',
        'Brief Tugas 2: Audio Denoise – Breaking News',
        'Penutup: Mix Audio Like a Pro!'
      ]
    },
    '4': {
      id: 'pr-04',
      count: 10,
      label: 'Pertemuan 04 — Grafis Siaran: Lower Third & Running Text',
      titles: [
        'Cover: Grafis Siaran — Lower Third & Running Text (Pertemuan 4)',
        'Apa itu Lower Third? (Pengertian, Durasi 4–7 Detik & Hierarki Teks)',
        '3 Elemen Grafis Berita (Teks Fakta Isu, Lower Third, Running Text)',
        "Do's & Don'ts Tipografi Grafis Siaran",
        'Langkah 1: Membuat Lower 3rd di Essential Graphics (Track V4)',
        '2 Cara Memunculkan Safe Margins (Button Editor + & Settings Wrench)',
        'Fungsi Safe Margins (Action Safe 90% & Title Safe 80%)',
        'Letak & Fungsi 3 Grafis Berita di Layar Siaran',
        'Brief Tugas 3: Tambahkan Lower 3rd ke Berita',
        'Penutup: Editing Like a Pro!'
      ]
    }
  };

  var pavMatch = rawPdfUrl.match(/Pertemuan\s*(\d+)\s*\(PAV\)\.pdf/i);
  var slideDeck = pavMatch && PAV_SLIDE_DECKS[pavMatch[1]] ? PAV_SLIDE_DECKS[pavMatch[1]] : null;

  var cleanPdfUrl = rawPdfUrl.split('?')[0];
  var encodedPdfUrl = encodeURI(cleanPdfUrl) + '?v=' + SLIDE_VERSION;
  var urlParams = new URLSearchParams(window.location.search || '');
  var preferSlides = urlParams.get('view') === 'slides' || window.location.hash === '#slides';

  var styleEl = document.createElement('style');
  styleEl.textContent = [
    'html.pdf-primary-view .slide,',
    'html.pdf-primary-view body .slide,',
    'html.pdf-primary-view body.ag-carousel-mode .slide,',
    'html.pdf-primary-view body.ag-carousel-mode .slide.ag-active-slide,',
    'html.pdf-primary-view .ag-slide-bar,',
    'html.pdf-primary-view .ag-slide-bottom-bar { display: none !important; }',
    'html.pdf-primary-view body { padding: 76px 16px 32px !important; gap: 0 !important; }',
    '.pdf-viewer-shell {',
    '  display: none;',
    '  width: 100%;',
    '  max-width: 1220px;',
    '  margin: 0 auto;',
    '  background: rgba(15, 23, 42, 0.96);',
    '  border: 1px solid rgba(56, 189, 248, 0.28);',
    '  border-radius: 18px;',
    '  overflow: hidden;',
    '  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);',
    '}',
    'html.pdf-primary-view .pdf-viewer-shell { display: flex; flex-direction: column; }',
    '.pdf-viewer-toolbar {',
    '  display: flex;',
    '  align-items: center;',
    '  justify-content: space-between;',
    '  flex-wrap: wrap;',
    '  gap: 10px;',
    '  padding: 12px 18px;',
    '  background: rgba(15, 23, 42, 0.98);',
    '  border-bottom: 1px solid rgba(148, 163, 184, 0.2);',
    '  color: #F8FAFC;',
    '}',
    '.pdf-viewer-info { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; min-width: 0; }',
    '.pdf-viewer-badge {',
    '  font-family: "JetBrains Mono", monospace;',
    '  font-size: 11px;',
    '  font-weight: 700;',
    '  padding: 4px 10px;',
    '  border-radius: 999px;',
    '  background: rgba(2, 132, 199, 0.25);',
    '  border: 1px solid rgba(56, 189, 248, 0.45);',
    '  color: #7DD3FC;',
    '  flex-shrink: 0;',
    '}',
    '.pdf-viewer-name { font-size: 14px; font-weight: 700; color: #F8FAFC; }',
    '.pdf-viewer-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }',
    '.pdf-tool-btn {',
    '  appearance: none;',
    '  border: 1px solid rgba(148, 163, 184, 0.35);',
    '  background: rgba(30, 41, 59, 0.9);',
    '  color: #E2E8F0;',
    '  font-size: 12.5px;',
    '  font-weight: 700;',
    '  padding: 7px 14px;',
    '  border-radius: 10px;',
    '  cursor: pointer;',
    '  text-decoration: none;',
    '  display: inline-flex;',
    '  align-items: center;',
    '  gap: 6px;',
    '  transition: all 0.16s ease;',
    '}',
    '.pdf-tool-btn:hover { border-color: #38BDF8; color: #FFFFFF; background: rgba(2, 132, 199, 0.35); }',
    '.pdf-tool-btn.primary { background: linear-gradient(135deg, #0284C7, #2563EB); border-color: #38BDF8; color: #FFFFFF; }',
    '.pdf-frame-wrap { width: 100%; height: calc(100vh - 165px); min-height: 540px; background: #1E293B; }',
    '.pdf-frame-wrap iframe { width: 100%; height: 100%; border: 0; display: block; background: #FFFFFF; }',
    '.pdf-slide-body { padding: 18px 20px 20px; display: flex; flex-direction: column; gap: 14px; background: #0B1220; }',
    '.pdf-slide-stage {',
    '  position: relative;',
    '  width: 100%;',
    '  aspect-ratio: 16 / 9;',
    '  max-height: 70vh;',
    '  margin: 0 auto;',
    '  border-radius: 14px;',
    '  overflow: hidden;',
    '  background: #FFFFFF;',
    '  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);',
    '  display: flex;',
    '  align-items: center;',
    '  justify-content: center;',
    '  user-select: none;',
    '}',
    '.pdf-slide-stage img { width: 100%; height: 100%; object-fit: contain; display: block; }',
    '.pdf-slide-arrow {',
    '  position: absolute;',
    '  top: 50%;',
    '  transform: translateY(-50%);',
    '  width: 44px;',
    '  height: 44px;',
    '  border-radius: 999px;',
    '  border: 1px solid rgba(15, 23, 42, 0.18);',
    '  background: rgba(255, 255, 255, 0.92);',
    '  color: #0F172A;',
    '  display: flex;',
    '  align-items: center;',
    '  justify-content: center;',
    '  cursor: pointer;',
    '  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);',
    '  transition: all 0.15s ease;',
    '}',
    '.pdf-slide-arrow:hover:not(:disabled) { background: #2563EB; color: #FFFFFF; border-color: #38BDF8; }',
    '.pdf-slide-arrow:disabled { opacity: 0.35; cursor: not-allowed; }',
    '.pdf-slide-arrow.prev { left: 14px; }',
    '.pdf-slide-arrow.next { right: 14px; }',
    '.pdf-slide-caption {',
    '  display: flex;',
    '  align-items: center;',
    '  justify-content: space-between;',
    '  gap: 10px;',
    '  flex-wrap: wrap;',
    '  color: #CBD5E1;',
    '  font-size: 13.5px;',
    '}',
    '.pdf-slide-caption strong { color: #F8FAFC; }',
    '.pdf-slide-thumbs {',
    '  display: flex;',
    '  gap: 10px;',
    '  overflow-x: auto;',
    '  padding: 4px 2px 8px;',
    '}',
    '.pdf-slide-thumb {',
    '  position: relative;',
    '  flex: 0 0 116px;',
    '  width: 116px;',
    '  aspect-ratio: 16 / 9;',
    '  padding: 0;',
    '  border-radius: 9px;',
    '  overflow: hidden;',
    '  border: 2px solid rgba(148, 163, 184, 0.3);',
    '  background: #FFFFFF;',
    '  cursor: pointer;',
    '  transition: all 0.15s ease;',
    '}',
    '.pdf-slide-thumb:hover { border-color: #60A5FA; transform: translateY(-2px); }',
    '.pdf-slide-thumb.active { border-color: #38BDF8; box-shadow: 0 0 0 2px rgba(56, 189, 248, 0.35); }',
    '.pdf-slide-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }',
    '.pdf-slide-thumb-num {',
    '  position: absolute;',
    '  bottom: 4px;',
    '  right: 5px;',
    '  padding: 1px 6px;',
    '  border-radius: 5px;',
    '  background: rgba(15, 23, 42, 0.85);',
    '  color: #FFFFFF;',
    '  font-size: 10.5px;',
    '  font-weight: 700;',
    '}',
    '.pdf-slide-thumb.active .pdf-slide-thumb-num { background: #2563EB; }',
    '.pdf-slide-grid {',
    '  display: none;',
    '  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));',
    '  gap: 14px;',
    '}',
    '.pdf-slide-body.is-grid .pdf-slide-stage,',
    '.pdf-slide-body.is-grid .pdf-slide-caption,',
    '.pdf-slide-body.is-grid .pdf-slide-thumbs { display: none; }',
    '.pdf-slide-body.is-grid .pdf-slide-grid { display: grid; }',
    '.pdf-slide-grid-card {',
    '  background: rgba(30, 41, 59, 0.8);',
    '  border: 1.5px solid rgba(148, 163, 184, 0.25);',
    '  border-radius: 12px;',
    '  overflow: hidden;',
    '  cursor: pointer;',
    '  text-align: left;',
    '  padding: 0;',
    '  color: #F8FAFC;',
    '  transition: border-color 0.15s ease, transform 0.15s ease;',
    '}',
    '.pdf-slide-grid-card:hover { border-color: #38BDF8; transform: translateY(-2px); }',
    '.pdf-slide-grid-card img { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; display: block; background: #FFF; }',
    '.pdf-slide-grid-meta { padding: 8px 10px; font-size: 12px; color: #E2E8F0; font-weight: 600; }',
    '.pdf-mobile-hint {',
    '  display: none;',
    '  padding: 8px 14px;',
    '  font-size: 12px;',
    '  color: #CBD5E1;',
    '  background: rgba(2, 132, 199, 0.12);',
    '  border-top: 1px solid rgba(56, 189, 248, 0.2);',
    '  text-align: center;',
    '}',
    '@media (max-width: 768px) {',
    '  .pdf-frame-wrap { height: 72vh; min-height: 420px; }',
    '  .pdf-mobile-hint { display: block; }',
    '  .pdf-slide-body { padding: 12px; }',
    '  .pdf-slide-arrow { width: 36px; height: 36px; }',
    '  .pdf-slide-thumb { flex: 0 0 88px; width: 88px; }',
    '}'
  ].join('\n');
  document.head.appendChild(styleEl);

  var navBar = document.querySelector('.floating-nav-bar');
  var navToggleBtn = null;
  var viewerShell = null;
  var pdfReady = false;

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function ensureNavButtons() {
    if (!navBar) return;
    if (!navBar.querySelector('a[href*="/downloads/"], [data-pdf-direct-link]')) {
      var directLink = document.createElement('a');
      directLink.href = encodedPdfUrl;
      directLink.target = '_blank';
      directLink.rel = 'noopener noreferrer';
      directLink.className = 'nav-link-btn';
      directLink.setAttribute('data-pdf-direct-link', '1');
      directLink.style.cssText = 'background:rgba(2,132,199,0.28);padding:4px 12px;border-radius:999px;border:1px solid rgba(56,189,248,0.4);';
      directLink.textContent = '📄 Unduh PDF';
      var pill = navBar.querySelector('.slide-counter-pill');
      if (pill) navBar.insertBefore(directLink, pill);
      else navBar.appendChild(directLink);
    }
    if (slideDeck) {
      var counterPill = navBar.querySelector('.slide-counter-pill');
      if (counterPill) {
        counterPill.textContent = 'SLIDE 01 / ' + pad2(slideDeck.count);
      }
      return;
    }
    if (!navToggleBtn) {
      navToggleBtn = document.createElement('button');
      navToggleBtn.type = 'button';
      navToggleBtn.className = 'nav-link-btn';
      navToggleBtn.style.cssText = 'background:rgba(15,23,42,0.75);padding:4px 12px;border-radius:999px;border:1px solid rgba(148,163,184,0.4);cursor:pointer;';
      navToggleBtn.addEventListener('click', function () {
        setPdfActive(!document.documentElement.classList.contains('pdf-primary-view'));
      });
      var pill2 = navBar.querySelector('.slide-counter-pill');
      if (pill2) navBar.insertBefore(navToggleBtn, pill2);
      else navBar.appendChild(navToggleBtn);
    }
  }

  function buildSlideDeckShell() {
    viewerShell = document.createElement('section');
    viewerShell.className = 'pdf-viewer-shell';
    viewerShell.id = 'pdfViewerShell';

    var cnt = slideDeck.count;
    var slideUrl = function (idx) {
      return '/assets/slides/' + slideDeck.id + '/slide-' + pad2(idx + 1) + '.webp?v=' + SLIDE_VERSION;
    };
    var titleOf = function (idx) {
      return (slideDeck.titles && slideDeck.titles[idx]) || ('Slide ' + pad2(idx + 1));
    };

    var thumbsHtml = '';
    var gridHtml = '';
    for (var i = 0; i < cnt; i++) {
      var u = slideUrl(i);
      var t = titleOf(i);
      thumbsHtml +=
        '<button type="button" class="pdf-slide-thumb' + (i === 0 ? ' active' : '') + '" data-idx="' + i + '" title="' + t.replace(/"/g, '&quot;') + '">' +
        '  <img src="' + u + '" alt="Slide ' + (i + 1) + '" loading="' + (i < 4 ? 'eager' : 'lazy') + '">' +
        '  <span class="pdf-slide-thumb-num">' + pad2(i + 1) + '</span>' +
        '</button>';
      gridHtml +=
        '<button type="button" class="pdf-slide-grid-card" data-idx="' + i + '">' +
        '  <img src="' + u + '" alt="Slide ' + (i + 1) + '" loading="lazy">' +
        '  <div class="pdf-slide-grid-meta">Slide ' + pad2(i + 1) + ' — ' + t + '</div>' +
        '</button>';
    }

    viewerShell.innerHTML =
      '<div class="pdf-viewer-toolbar">' +
      '  <div class="pdf-viewer-info">' +
      '    <span class="pdf-viewer-badge" id="pdfSlideCounterBadge">SLIDE 1 / ' + cnt + '</span>' +
      '    <span class="pdf-viewer-name">' + slideDeck.label + '</span>' +
      '  </div>' +
      '  <div class="pdf-viewer-actions">' +
      '    <button type="button" class="pdf-tool-btn" id="pdfSlideGridToggle">▦ Semua Slide</button>' +
      '    <a class="pdf-tool-btn primary" target="_blank" rel="noopener noreferrer" href="' + encodedPdfUrl + '">↗️ Buka / Unduh PDF</a>' +
      '  </div>' +
      '</div>' +
      '<div class="pdf-slide-body" id="pdfSlideBody">' +
      '  <div class="pdf-slide-stage" id="pdfSlideStage">' +
      '    <button type="button" class="pdf-slide-arrow prev" id="pdfSlidePrev" aria-label="Slide sebelumnya" disabled>' +
      '      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M15 18l-6-6 6-6"/></svg>' +
      '    </button>' +
      '    <img id="pdfSlideMainImg" src="' + slideUrl(0) + '" alt="' + titleOf(0).replace(/"/g, '&quot;') + '">' +
      '    <button type="button" class="pdf-slide-arrow next" id="pdfSlideNext" aria-label="Slide berikutnya">' +
      '      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M9 18l6-6-6-6"/></svg>' +
      '    </button>' +
      '  </div>' +
      '  <div class="pdf-slide-caption">' +
      '    <strong id="pdfSlideTitleText">Slide 01 / ' + pad2(cnt) + ' — ' + titleOf(0) + '</strong>' +
      '    <span>Gunakan tombol panah ← / → atau geser slide</span>' +
      '  </div>' +
      '  <div class="pdf-slide-thumbs" id="pdfSlideThumbs">' + thumbsHtml + '</div>' +
      '  <div class="pdf-slide-grid" id="pdfSlideGrid">' + gridHtml + '</div>' +
      '</div>';

    var cur = 0;
    var bodyEl = viewerShell.querySelector('#pdfSlideBody');
    var mainImg = viewerShell.querySelector('#pdfSlideMainImg');
    var badgeEl = viewerShell.querySelector('#pdfSlideCounterBadge');
    var titleEl = viewerShell.querySelector('#pdfSlideTitleText');
    var prevBtn = viewerShell.querySelector('#pdfSlidePrev');
    var nextBtn = viewerShell.querySelector('#pdfSlideNext');
    var thumbsWrap = viewerShell.querySelector('#pdfSlideThumbs');
    var gridWrap = viewerShell.querySelector('#pdfSlideGrid');
    var gridBtn = viewerShell.querySelector('#pdfSlideGridToggle');
    var stageEl = viewerShell.querySelector('#pdfSlideStage');

    function go(idx) {
      cur = Math.max(0, Math.min(cnt - 1, idx));
      mainImg.src = slideUrl(cur);
      mainImg.alt = titleOf(cur);
      badgeEl.textContent = 'SLIDE ' + (cur + 1) + ' / ' + cnt;
      titleEl.textContent = 'Slide ' + pad2(cur + 1) + ' / ' + pad2(cnt) + ' — ' + titleOf(cur);
      prevBtn.disabled = cur <= 0;
      nextBtn.disabled = cur >= cnt - 1;
      var navPill = navBar && navBar.querySelector('.slide-counter-pill');
      if (navPill) navPill.textContent = 'SLIDE ' + pad2(cur + 1) + ' / ' + pad2(cnt);
      thumbsWrap.querySelectorAll('.pdf-slide-thumb').forEach(function (b, k) {
        var active = k === cur;
        b.classList.toggle('active', active);
        if (active) b.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      });
      if (cur + 1 < cnt) {
        var pre = new Image();
        pre.src = slideUrl(cur + 1);
      }
    }

    prevBtn.addEventListener('click', function () { go(cur - 1); });
    nextBtn.addEventListener('click', function () { go(cur + 1); });
    thumbsWrap.addEventListener('click', function (ev) {
      var btn = ev.target && ev.target.closest && ev.target.closest('.pdf-slide-thumb');
      if (!btn) return;
      go(parseInt(btn.getAttribute('data-idx') || '0', 10));
    });
    gridWrap.addEventListener('click', function (ev) {
      var btn = ev.target && ev.target.closest && ev.target.closest('.pdf-slide-grid-card');
      if (!btn) return;
      bodyEl.classList.remove('is-grid');
      gridBtn.textContent = '▦ Semua Slide';
      go(parseInt(btn.getAttribute('data-idx') || '0', 10));
    });
    gridBtn.addEventListener('click', function () {
      var isGrid = bodyEl.classList.toggle('is-grid');
      gridBtn.textContent = isGrid ? '🖥️ Mode Slide' : '▦ Semua Slide';
    });

    var sx = 0, sy = 0;
    stageEl.addEventListener('touchstart', function (ev) {
      if (ev.touches && ev.touches.length === 1) {
        sx = ev.touches[0].clientX;
        sy = ev.touches[0].clientY;
      }
    }, { passive: true });
    stageEl.addEventListener('touchend', function (ev) {
      if (!ev.changedTouches || !ev.changedTouches.length) return;
      var dx = ev.changedTouches[0].clientX - sx;
      var dy = ev.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
        go(dx < 0 ? cur + 1 : cur - 1);
      }
    }, { passive: true });

    window.addEventListener('keydown', function (ev) {
      if (!document.documentElement.classList.contains('pdf-primary-view')) return;
      if (ev.target && ev.target.closest && ev.target.closest('input, textarea, select')) return;
      if (ev.key === 'ArrowRight' || ev.key === 'PageDown') {
        ev.preventDefault();
        go(cur + 1);
      } else if (ev.key === 'ArrowLeft' || ev.key === 'PageUp') {
        ev.preventDefault();
        go(cur - 1);
      }
    });

    if (navBar && navBar.parentNode) {
      navBar.parentNode.insertBefore(viewerShell, navBar.nextSibling);
    } else {
      body.insertBefore(viewerShell, body.firstChild);
    }
    return viewerShell;
  }

  function buildViewerShell() {
    if (viewerShell) return viewerShell;
    if (slideDeck) return buildSlideDeckShell();

    viewerShell = document.createElement('section');
    viewerShell.className = 'pdf-viewer-shell';
    viewerShell.id = 'pdfViewerShell';

    var fileName = cleanPdfUrl.split('/').pop() || 'Materi.pdf';
    viewerShell.innerHTML =
      '<div class="pdf-viewer-toolbar">' +
      '  <div class="pdf-viewer-info">' +
      '    <span class="pdf-viewer-badge">MODUL PDF</span>' +
      '    <span class="pdf-viewer-name"></span>' +
      '  </div>' +
      '  <div class="pdf-viewer-actions">' +
      '    <button type="button" class="pdf-tool-btn" data-action="toggle-slides">🖥️ Lihat Slide Ringkas HTML</button>' +
      '    <a class="pdf-tool-btn primary" target="_blank" rel="noopener noreferrer" href="' + encodedPdfUrl + '">↗️ Buka Penuh / Unduh PDF</a>' +
      '  </div>' +
      '</div>' +
      '<div class="pdf-frame-wrap">' +
      '  <iframe title="' + pdfTitle.replace(/"/g, '&quot;') + '" src="' + encodedPdfUrl + '#view=FitH"></iframe>' +
      '</div>' +
      '<div class="pdf-mobile-hint">Jika di layar HP hanya muncul halaman pertama atau pratinjau tertutup, tekan tombol <strong>Buka Penuh / Unduh PDF</strong> di atas.</div>';

    viewerShell.querySelector('.pdf-viewer-name').textContent = fileName;
    viewerShell.querySelector('[data-action="toggle-slides"]').addEventListener('click', function () {
      setPdfActive(false);
    });

    if (navBar && navBar.parentNode) {
      navBar.parentNode.insertBefore(viewerShell, navBar.nextSibling);
    } else {
      body.insertBefore(viewerShell, body.firstChild);
    }
    return viewerShell;
  }

  function updateToggleLabel() {
    var active = document.documentElement.classList.contains('pdf-primary-view');
    if (navToggleBtn) {
      navToggleBtn.textContent = active ? '🖥️ Lihat Slide HTML' : '📄 Tampilkan PDF';
    }
  }

  function setPdfActive(active) {
    if (!pdfReady) return;
    if (active) {
      buildViewerShell();
      document.documentElement.classList.add('pdf-primary-view');
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else {
      document.documentElement.classList.remove('pdf-primary-view');
    }
    updateToggleLabel();
  }

  function activatePdfSupport(showNow) {
    pdfReady = true;
    ensureNavButtons();
    if (showNow) {
      setPdfActive(true);
    } else {
      updateToggleLabel();
    }
  }

  function checkPdfAvailable(url, cb) {
    fetch(url, { method: 'HEAD', cache: 'no-cache' })
      .then(function (res) {
        var ct = (res.headers.get('content-type') || '').toLowerCase();
        if (res.ok && ct.indexOf('pdf') !== -1) {
          cb(true);
          return;
        }
        if (res.status === 405 || (res.ok && !ct)) {
          return fetch(url, { method: 'GET', headers: { Range: 'bytes=0-4' }, cache: 'no-cache' })
            .then(function (r2) {
              var ct2 = (r2.headers.get('content-type') || '').toLowerCase();
              if (!r2.ok) { cb(false); return; }
              if (ct2.indexOf('pdf') !== -1) { cb(true); return; }
              return r2.text().then(function (txt) { cb(txt.indexOf('%PDF') === 0); });
            });
        }
        cb(false);
      })
      .catch(function () {
        cb(false);
      });
  }

  if (slideDeck) {
    activatePdfSupport(true);
  } else if (pdfMode === 'always') {
    activatePdfSupport(!preferSlides);
  } else {
    checkPdfAvailable(encodedPdfUrl, function (exists) {
      if (exists) {
        activatePdfSupport(!preferSlides);
      }
    });
  }
})();
