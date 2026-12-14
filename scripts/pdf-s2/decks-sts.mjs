// Pra-STS decks: s2-01 … s2-05 (Iklan Layanan Masyarakat).
// Content follows s2-pertemuan-X.html and src/data/syllabus.json. Brief tables are
// generated from the syllabus `assignment` object at build time (see build-s2-pdfs.mjs).
import * as D from './diagrams.mjs'

const TAG = 'Pra-STS • Iklan Layanan Masyarakat'

export default [
  // ───────────────────────────── S2-01 ─────────────────────────────
  {
    id: 's2-01',
    n: 1,
    cover: {
      tag: TAG,
      words: [
        { text: 'shooting', x: 360, y: 14, size: 240, max: 740 },
        { text: 'pro', x: 1130, y: 150, size: 220, max: 400 },
      ],
      pill: [400, 330],
      script: { text: '^Area ^Sekolah', right: 230, y: 850, size: 128, max: 640 },
      art: { x: 470, y: 380, w: 640, h: 498 },
      star1: [440, 650],
      star2: [1560, 610],
    },
    slides: [
      { type: 'cover', label: 'Cover: Shooting Profesional di Area Sekolah (Pertemuan 1 • Semester 2)' },
      {
        type: 'concept',
        label: 'Apa itu Set Mindset? (90% Kualitas Video Ditentukan Sebelum REC)',
        title: '^Apa itu ^Set ^Mindset?',
        bullets: [
          '**Set Mindset** adalah cara kerja kru iklan komersial: **90% kualitas video ditentukan sebelum tombol REC ditekan**. Shot List, peran kru, cahaya, dan latar dibereskan lebih dulu.',
          'Masalah nyata di lapangan sekolah: **HP kadang vertikal, fokus naik-turun, notifikasi WA masuk**, dan tiga anggota hanya menonton tanpa tugas.',
          'Minggu ini kelompokmu (4–5 siswa) turun ke area sekolah dan **merekam 3–5 klip A-Roll ILM** dengan disiplin set iklan profesional.',
        ],
      },
      {
        type: 'cards',
        label: 'Pembagian 5 Peran Kru Set Mini (Call Sheet)',
        title: '^Pembagian 5 ^Peran ^Kru',
        lead: 'Wajib ditulis di **Call Sheet** sebelum kelompok diizinkan keluar kelas: **zero penonton nganggur**.',
        cards: [
          { icon: 'megaphone', title: '01. Director', text: 'Pegang Shot List, beri komando Action/Cut, dan putuskan take terbaik.' },
          { icon: 'camera', title: '02. DOP Kamera', text: 'Kunci 16:9, 1080p 30fps, Grid 3×3, AE/AF Lock, dan kestabilan framing.' },
          { icon: 'mic', title: '03. Sound Recordist', text: 'Mic/HP kedua 30–50 cm dari sumber suara (luar frame) + 30 detik Room Tone.' },
          { icon: 'reflector', title: '04. Lighting & Continuity', text: 'Pegang reflektor, bersihkan latar dari orang lewat, catat properti & seragam.' },
          { icon: 'talent', title: '05. Talent', text: 'Hafalkan dialog/aksi, ulangi gerakan yang sama di setiap take (overlap action).' },
        ],
      },
      {
        type: 'versus',
        label: 'Kebiasaan Amatir vs Standar Set Iklan Profesional',
        title: '^Amatir vs ^Standar ^Set',
        left: {
          title: 'Kebiasaan Amatir',
          bullets: [
            '**"Rekam asal dulu"** nanti dirapikan di Premiere Pro.',
            '**Semua bingung** pegang HP tanpa pembagian peran.',
            '**HP vertikal–mendatar** bergantian, fokus naik-turun.',
          ],
        },
        right: {
          title: 'Standar Set Iklan Profesional',
          bullets: [
            '**Shot List, peran, cahaya & latar** dibereskan sebelum REC.',
            '**Tiap siswa** punya tanggung jawab jelas di Call Sheet.',
            '**Landscape 16:9 terkunci**, AE/AF Lock, Pre/Post-Roll 3 detik.',
          ],
        },
      },
      {
        type: 'practice',
        label: 'Peta Set: Cahaya Jendela 45°, Reflektor Karton & Posisi Kru',
        title: '^Peta Set & Posisi Kru',
        subtitle: 'Cahaya alami 45°, reflektor karton putih, dan posisi aman tiap kru di area sekolah',
        layout: 'split',
        rows: '1fr 1.25fr',
        cards: [
          {
            title: 'Cahaya Jendela 45° + Reflektor',
            red: true,
            text: 'Arahkan wajah talent **45° ke jendela/open shade**, lalu pantulkan cahaya ke sisi pipi yang gelap dengan **karton A3 putih**. Hindari terik jam 12 siang dan membelakangi jendela.',
          },
          {
            title: 'Jarak Aman Tiap Kru',
            tone: 'blue',
            bullets: [
              'Talent **≥ 1,5 m dari dinding** agar latar punya kedalaman.',
              'Mic Sound **30–50 cm** dari mulut, tepat di luar frame.',
              'Director di samping kamera, **bukan di depan lensa**.',
              'Continuity menjaga latar bersih dari orang lewat.',
            ],
          },
        ],
        visual: D.setPlan(),
      },
      {
        type: 'practice',
        label: 'Komposisi 3 Lapis (Foreground, Midground, Background) & Rule of Thirds',
        title: '^Komposisi 3 Lapis',
        subtitle: 'Menyusun kedalaman frame ala iklan komersial dengan gear siswa',
        layout: 'stack',
        cards: [
          { title: 'Leading Lines', red: true, text: 'Manfaatkan **koridor, tangga, atau pagar** sebagai garis yang menuntun mata ke talent.' },
          { title: 'Headroom & Looking Room', tone: 'blue', text: 'Sisakan ruang di atas kepala secukupnya dan **beri ruang ke arah tatapan** talent.' },
          { title: '3-Point Contact', red: true, text: 'Siku menempel ke rusuk + dua tangan memegang HP, atau pakai **tripod** agar frame tidak goyang.' },
        ],
        visual: D.thirdsFrame(),
      },
      {
        type: 'practice',
        label: '6 Cek Wajib Kamera/HP Sebelum Tombol REC',
        title: '^Cek Wajib Sebelum REC',
        subtitle: 'Berlaku untuk kamera HP maupun DSLR/Mirrorless di area sekolah',
        layout: 'split-r',
        ratio: '640px 1fr',
        rows: '1fr 1fr',
        cards: [
          {
            title: 'Kamera & Layar',
            red: true,
            bullets: ['**1 • Lap lensa & kunci 16:9** landscape sampai selesai.', '**2 • 1080p 30fps** di pengaturan kamera.', '**3 • Grid 3×3 ON** untuk komposisi.'],
          },
          {
            title: 'Fokus & Gangguan',
            tone: 'blue',
            bullets: ['**4 • Tap-tahan wajah** = AE/AF Lock.', '**5 • Mode Pesawat/DND**: nol notifikasi.', '**6 • Mata talent** di garis sepertiga atas.'],
          },
        ],
        visual: D.phoneChecklist(),
      },
      {
        type: 'practice',
        label: 'Protokol Aba-Aba Set: Quiet, Sound, Camera, Slate Clap, Action, Cut',
        title: '^Protokol Aba-aba Set',
        subtitle: 'Disiplin komunikasi set yang membuat pekerjaan editor 3× lebih cepat',
        layout: 'stack',
        cols: '1fr 1fr',
        cards: [
          {
            title: 'Slate Clap = Penanda Sinkron',
            red: true,
            text: 'Sebut **"Scene 1, Shot 2, Take 1"** lalu tepuk tangan **1× keras di depan lensa**. Puncak gelombangnya jadi patokan sinkron audio di editing.',
          },
          {
            title: 'Pre-Roll & Post-Roll 2–3 Detik',
            tone: 'blue',
            text: 'Tunggu **2–3 detik hening** sebelum "Action!" dan **tahan pose 2–3 detik** sebelum "Cut!" agar editor punya ruang potong & transisi bersih.',
          },
        ],
        visual: D.slateTimeline(),
      },
      { type: 'brief', label: 'Brief Tugas S2-01: Shooting Hari 1 (Foto BTS + 3 Klip A-Roll ILM)', line2: 'Shooting Hari 1 • A-Roll ILM' },
      {
        type: 'closing',
        label: 'Penutup: Shoot it Like a Pro!',
        line1: '^Shoot it',
        quote: 'Kamera hanya alat. Disiplin set, cahaya, dan aba-aba yang membuat 3 klip A-Roll-mu layak tayang seperti iklan TV.',
      },
    ],
  },
]
