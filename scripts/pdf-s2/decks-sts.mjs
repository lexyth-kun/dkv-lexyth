// Pra-STS decks: s2-01 … s2-05 (Iklan Layanan Masyarakat).
// Content follows s2-pertemuan-X.html and src/data/syllabus.json. Brief tables are
// generated from the syllabus `assignment` object at build time (see build-s2-pdfs.mjs).
import * as D from './diagrams.mjs'
import * as E from './diagrams-sts.mjs'

const TAG = 'Pra-STS • Iklan Layanan Masyarakat'

// Shared cover geometry (Frame C): two Smythe words top, pill, art centre, script bottom-right.
const cover = (w1, w2, script, o = {}) => ({
  tag: TAG,
  words: [
    { text: w1, x: o.x1 ?? 360, y: 14, size: o.s1 ?? 240, max: 740 },
    { text: w2, x: o.x2 ?? 1130, y: 150, size: o.s2 ?? 220, max: 520 },
  ],
  pill: [400, 330],
  script: { text: script, right: 230, y: 850, size: 128, max: 660 },
  art: { x: 470, y: 380, w: 640, h: 498 },
  star1: [440, 650],
  star2: [1560, 610],
})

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

  // ───────────────────────────── S2-02 ─────────────────────────────
  {
    id: 's2-02',
    n: 2,
    cover: cover('b-roll', 'bukti', '^Suara ^Bersih'),
    slides: [
      { type: 'cover', label: 'Cover: B-Roll Bukti Isu & Suara Bersih (Pertemuan 2 • Semester 2)' },
      {
        type: 'concept',
        label: 'Apa itu B-Roll? (Bukti Visual dari Kalimat Narator)',
        title: '^Apa itu ^B-Roll?',
        bullets: [
          '**B-Roll** adalah gambar pendukung yang **bercerita tanpa kata**: tangan membuang sampah, ekspresi peduli, lingkungan bersih. Ia menjadi bukti visual dari kalimat narator.',
          'Masalah nyata: ILM hanya berisi **talent bicara ke kamera**, penonton bosan dalam 10 detik dan pesannya tidak terbukti.',
          'Minggu ini kelompokmu menuntaskan **pickup shot**, merekam **6–8 klip B-Roll ≥ 6 detik**, serta **VO + 30 detik Room Tone** agar M03 langsung masuk Lab.',
        ],
      },
      {
        type: 'cards',
        label: 'Dailies Audit 4 Poin: Fokus, Cahaya, Goyang, Audio',
        title: '^Dailies ^Audit 4 ^Poin',
        lead: 'Putar klip M01 bersama guru. Klip rusak masuk **daftar Pickup Shot** dan diambil ulang **hari ini**.',
        cards: [
          { icon: 'focus', title: 'Fokus', text: 'Wajah blur saat talent bergerak? Ulangi dengan **AE/AF Lock**.' },
          { icon: 'light', title: 'Cahaya', tone: 'blue', text: 'Backlight atau wajah gelap? Putar talent **45° ke jendela** + reflektor.' },
          { icon: 'hand', title: 'Goyang', text: 'Horizon miring atau shaky? Pakai **tripod / 3-point contact**.' },
          { icon: 'mic', title: 'Audio', tone: 'blue', text: 'Dialog tenggelam bising? Dekatkan mic **30–50 cm** lalu ulang take.' },
        ],
      },
      {
        type: 'versus',
        label: 'Kebiasaan Amatir vs Standar Produksi Lapangan',
        title: '^Amatir vs ^Standar ^Lapangan',
        left: {
          title: 'Kebiasaan Amatir',
          bullets: ['**Klip 2 detik** goyang, tidak bisa dipotong di editing.', '**VO direkam di kelas ramai** dengan kipas menyala.', '**Klip rusak dipaksa** masuk Lab tanpa diulang.'],
        },
        right: {
          title: 'Standar Produksi Iklan',
          bullets: ['**6–8 klip B-Roll ≥ 6 detik** stabil dengan variasi shot.', '**VO di ruang senyap**, mic 15–20 cm sudut 45°.', '**Pickup shot** dari hasil Dailies sebelum masuk Lab.'],
        },
      },
      {
        type: 'practice',
        label: 'Rumus 5-Shot B-Roll Sequence: ECU, CU, WS, OTS, Sudut Unik',
        title: '^Rumus 5-Shot B-Roll',
        subtitle: 'Lima variasi ukuran gambar untuk satu aksi • tahan stabil minimal 6 detik per klip',
        layout: 'cols',
        cards: [
          { title: 'ECU', code: 'Extreme Close-Up', text: 'Detail tangan membuang sampah ke tempatnya.', mini: E.shotMini('ECU') },
          { title: 'CU', code: 'Close-Up', text: 'Ekspresi wajah peduli dan reaksi teman.', mini: E.shotMini('CU', true) },
          { title: 'WS', code: 'Wide Shot', text: 'Lingkungan atau poster sekolah yang bersih.', mini: E.shotMini('WS') },
          { title: 'OTS', code: 'Over the Shoulder', text: 'Sudut pandang dari balik bahu talent.', mini: E.shotMini('OTS', true) },
          { title: 'Sudut Unik', code: 'Low / High Angle', text: 'Sudut rendah atau tinggi untuk menegaskan aksi.', mini: E.shotMini('UNIK') },
        ],
        footer: '**Aturan emas B-Roll:** 16:9 Landscape • tahan stabil **≥ 6 detik** per klip • 6–8 klip bukti masalah & aksi solusi.',
      },
      {
        type: 'practice',
        label: 'Continuity Antar-Take & Daftar Pickup Shot dari Dailies',
        title: '^Continuity & Pickup Shot',
        subtitle: 'Properti, tangan, dan posisi harus sama di setiap take agar sambungan tidak meloncat',
        layout: 'split',
        rows: '1fr 1.1fr',
        cards: [
          {
            title: 'Continuity Antar-Take',
            red: true,
            text: 'Properti, tangan, seragam, dan posisi harus **sama di setiap take**. Foto layar posisi akhir sebelum pindah ke shot berikutnya.',
          },
          {
            title: 'Daftar Pickup Shot',
            tone: 'blue',
            bullets: ['Tulis temuan Dailies **per klip**.', 'Ambil ulang **hari ini**, bukan saat editing.', 'Klip rusak **tidak boleh** masuk Lab M03.'],
          },
        ],
        visual: E.continuityCompare(),
      },
      {
        type: 'practice',
        label: 'Rekam Voice Over Anti-Pop: Jarak 15–20 cm & Sudut 45°',
        title: '^Rekam VO Anti-Pop',
        subtitle: 'Setup mic HP/clip-on di ruang paling senyap sekolah',
        layout: 'split-r',
        ratio: '640px 1fr',
        rows: '1fr 1fr',
        cards: [
          { title: 'Posisi Mic', red: true, bullets: ['Jarak **15–20 cm** dari bibir.', 'Mic menyamping **45°** dari arah mulut.', 'Letupan **P/B** lewat di samping mic.'] },
          { title: 'Ruang & Take', tone: 'blue', bullets: ['Ruang senyap: **kipas/AC OFF**.', 'Baca **2–3 take**, intonasi hangat & tegas.', 'Tutup dengan **30 detik Room Tone**.'] },
        ],
        visual: E.voMicSetup(),
      },
      {
        type: 'practice',
        label: 'Room Tone 30 Detik & Paket Audio untuk Lab M03',
        title: '^Room Tone 30 Detik',
        subtitle: 'Keheningan ruang yang menyelamatkan sambungan VO saat editing',
        layout: 'stack',
        cols: '1fr 1fr',
        cards: [
          {
            title: 'Kenapa Room Tone?',
            red: true,
            text: 'Saat VO dipotong, jeda hening digital terdengar **"putus"**. Room Tone menambal jeda itu agar suasana ruang tetap mengalir.',
          },
          {
            title: 'Bawa ke Lab M03',
            tone: 'blue',
            text: 'Semua file **M01 + M02**, VO terbaik, Room Tone, dan **1 lagu BGM bebas hak cipta** di Flashdisk / Google Drive.',
          },
        ],
        visual: E.roomToneStrip(),
      },
      { type: 'brief', label: 'Brief Tugas S2-02: Paket B-Roll 6–8 Klip, Pickup Shot & Audio VO/Room Tone', line2: 'Paket B-Roll • VO & Room Tone' },
      {
        type: 'closing',
        label: 'Penutup: Record it Like a Pro!',
        line1: '^Record it',
        quote: 'B-Roll yang kuat membuktikan pesan, VO yang bersih membuatnya dipercaya. Pulang dari lapangan dengan paket yang siap diedit.',
      },
    ],
  },

  // ───────────────────────────── S2-03 ─────────────────────────────
  {
    id: 's2-03',
    n: 3,
    cover: cover('rough', 'cut', '^Ultra ^Key'),
    slides: [
      { type: 'cover', label: 'Cover: Rough Cut ILM & Ultra Key (Pertemuan 3 • Semester 2)' },
      {
        type: 'concept',
        label: 'Apa itu Rough Cut? (Tulang Punggung Cerita 45–60 Detik)',
        title: '^Apa itu ^Rough ^Cut?',
        bullets: [
          '**Rough Cut** adalah rakitan kasar pertama: A-Roll + VO disusun sebagai **tulang punggung cerita 45–60 detik**, lalu B-Roll ditumpuk sebagai bukti visual.',
          'Masalah nyata: file diimpor dari **Downloads/Flashdisk**, lalu proyek dibuka di PC lain dan muncul layar merah **Media Offline**.',
          'Hari ini: **ingest 5 folder**, rakit rough cut dengan **I, O, Q, W**, tumpuk B-Roll di V2–V3, dan praktik **Ultra Key** green screen.',
        ],
      },
      {
        type: 'cards',
        label: 'Fondasi 5 Folder Ingest di Drive D:',
        title: '^Fondasi 5 ^Folder ^Ingest',
        lead: 'Satu proyek = satu folder induk di **Drive D:**. Semua file disalin dulu, **baru** diimpor (Ctrl + I).',
        cards: [
          { icon: 'film', title: '01_Footage', text: 'Video A-Roll & B-Roll hasil shooting M01–M02.' },
          { icon: 'music', title: '02_Audio', text: 'VO terbaik, Room Tone, SFX, dan BGM.' },
          { icon: 'layers', title: '03_Graphics', text: 'Logo, foto fakta, dan aset teks ILM.' },
          { icon: 'folder', title: '04_Project', text: 'File .prproj, simpan rutin dengan Ctrl + S.' },
          { icon: 'export', title: '05_Exports', text: 'Hasil render: preview draft & master .MP4.' },
        ],
      },
      {
        type: 'versus',
        label: 'Kebiasaan Amatir vs Standar Editor Iklan',
        title: '^Amatir vs ^Standar ^Editor',
        left: {
          title: 'Kebiasaan Amatir',
          bullets: ['**Impor langsung** dari Downloads/Flashdisk.', '**Black gap** berkedip di antara klip.', 'B-Roll ditumpuk **dengan audio aslinya** menyala.'],
        },
        right: {
          title: 'Standar Editor Iklan',
          bullets: ['**Ingest 5 folder** di Drive D: sebelum impor.', 'Rough cut **rapat 45–60 detik** dengan I/O/Q/W.', 'B-Roll **Drag Video Only** di V2–V3 setiap 3–5 detik.'],
        },
      },
      {
        type: 'practice',
        label: 'Ingest 5 Folder & Sequence 1920×1080 30 fps',
        title: '^Ingest & Sequence 1080p',
        subtitle: 'Fondasi anti Media Offline sebelum satu klip pun dipotong',
        layout: 'split',
        rows: '1fr 1fr',
        cards: [
          { title: 'Urutan Ingest', red: true, bullets: ['Salin footage ke **01_Footage**, audio ke **02_Audio**.', 'Simpan proyek di **04_Project**.', 'Impor (**Ctrl + I**) dari Drive D:, bukan Downloads.'] },
          { title: 'Sequence Baru (Ctrl + N)', tone: 'blue', bullets: ['**1920 × 1080**, 30 fps, Square Pixels.', 'VO terbaik di **A1** sebagai kompas ritme.', 'A-Roll utama di **V1**.'] },
        ],
        visual: E.folderTree(),
      },
      {
        type: 'practice',
        label: 'Rakit Rough Cut dengan Shortcut I, O, Q, W',
        title: '^Rakit dengan I, O, Q, W',
        subtitle: 'Empat tombol yang membuat rough cut rapat tanpa black gap',
        layout: 'stack',
        visualHeight: 356,
        cards: [
          { title: 'I • Mark In', red: true, text: 'Tandai awal bagian terbaik di Source Monitor.' },
          { title: 'O • Mark Out', tone: 'blue', text: 'Tandai akhir bagian terbaik, seret ke V1.' },
          { title: 'Q • Ripple Start', red: true, text: 'Buang awal klip s.d. playhead, otomatis rapat.' },
          { title: 'W • Ripple End', tone: 'blue', text: 'Buang playhead s.d. akhir klip, nol celah.' },
        ],
        visual: E.ioqwTimeline(),
      },
      {
        type: 'practice',
        label: 'Konsep Kue Lapis: A-Roll V1, B-Roll V2–V3, VO A1',
        title: '^Kue Lapis V1–V3',
        subtitle: 'Visual berganti setiap 3–5 detik mengikuti kata-kata narator',
        layout: 'stack',
        cards: [
          { title: 'V1 • Tulang Punggung', red: true, text: 'A-Roll talent + VO di A1 tersusun **rapat 45–60 detik**.' },
          { title: 'V2–V3 • B-Roll Bukti', tone: 'blue', text: 'Ganti visual **setiap 3–5 detik** (Drag Video Only).' },
          { title: 'Cek Nol Black Gap', red: true, text: 'Zoom In (**=**) dan periksa tiap sambungan klip.' },
        ],
        visual: E.layerCake(),
      },
      {
        type: 'practice',
        label: 'Green Screen Bersih dengan Ultra Key (Aggressive, Pedestal 80–95)',
        title: '^Ultra Key Green Screen',
        subtitle: 'Presenter/insert berlatar hijau di V2, latar pengganti di V1',
        layout: 'split-r',
        ratio: '640px 1fr',
        rows: '1fr 1fr',
        cards: [
          { title: 'Langkah Ultra Key', red: true, bullets: ['Seret **Ultra Key** ke klip hijau di V2.', '**Pipet Key Color**, klik kain dekat bahu.', 'Setting **Aggressive**, Pedestal **80–95**.'] },
          { title: 'Cek Alpha Channel', tone: 'blue', bullets: ['Output **Alpha**: latar hitam pekat.', 'Subjek **putih bersih** tanpa bolong.', 'Tepi hijau: **Spill Suppression**.'] },
        ],
        visual: E.ultraKey(),
      },
      { type: 'brief', label: 'Brief Tugas S2-03: Screenshot 5 Folder, Rough Cut ILM & Layering B-Roll / Ultra Key', line2: 'Rough Cut • B-Roll & Ultra Key' },
      {
        type: 'closing',
        label: 'Penutup: Cut it Like a Pro!',
        line1: '^Cut it',
        quote: 'Rough cut yang rapat adalah fondasi. Folder rapi, nol black gap, dan B-Roll ritmis membuat M04 tinggal memoles.',
      },
    ],
  },

  // ───────────────────────────── S2-04 ─────────────────────────────
  {
    id: 's2-04',
    n: 4,
    cover: cover('audio', 'mix', '^Slogan CTA'),
    slides: [
      { type: 'cover', label: 'Cover: Audio Mixing & Slogan CTA (Pertemuan 4 • Semester 2)' },
      {
        type: 'concept',
        label: 'Apa itu Audio Finishing? (Narasi Selalu Nomor Satu)',
        title: '^Apa itu ^Audio ^Finishing?',
        bullets: [
          '**Audio Finishing** adalah tahap memoles suara agar **narasi selalu nomor satu**: VO jernih, SFX menghidupkan suasana, dan musik menunduk saat narator bicara.',
          'Masalah nyata: BGM **menenggelamkan VO**, desis kipas terdengar, dan teks slogan **terpotong di tepi layar TV/proyektor**.',
          'Hari ini: pisahkan **A1 VO −6 dB, A2 SFX, A3 BGM ducking −24 dB**, lalu pasang **grafis fakta, Lower Third, dan Slogan CTA** di V4 dalam Title Safe 80%.',
        ],
      },
      {
        type: 'cards',
        label: 'Tiga Jalur Audio: A1 Voice Over, A2 SFX, A3 BGM',
        title: '^Tiga ^Track ^Audio',
        lead: 'Satu jenis suara = satu track. **Jangan campur** VO, SFX, dan musik di jalur yang sama.',
        cards: [
          { icon: 'mic', title: 'A1 • Voice Over', text: 'Normalize Max Peak **−6 dB** (G), DeNoise **20–35%**, tambal jeda dengan Room Tone.' },
          { icon: 'ambience', title: 'A2 • SFX', tone: 'blue', text: '2–4 efek suara relevan (bel, langkah, ketikan) di **−12 s.d. −18 dB**.' },
          { icon: 'music', title: 'A3 • BGM', text: 'Kurva ducking 4 titik ke **−24 dB** saat VO, naik **−10 dB** di slogan penutup.' },
        ],
      },
      {
        type: 'versus',
        label: 'Kebiasaan Amatir vs Standar Audio & Grafis ILM',
        title: '^Amatir vs ^Standar ^Mixing',
        left: {
          title: 'Kebiasaan Amatir',
          bullets: ['**Musik keras** menutupi suara narator.', '**Desis kipas** dibiarkan di VO.', 'Teks slogan **menempel di tepi** layar & typo.'],
        },
        right: {
          title: 'Standar Audio & Grafis ILM',
          bullets: ['VO **−6 dB** jernih, BGM **ducking −24 dB**.', '**DeNoise 20–35%** + Room Tone penambal jeda.', 'Grafis di **Title Safe 80%**, tampil ≥ 4 detik, zero typo.'],
        },
      },
      {
        type: 'practice',
        label: 'Target Level dB: A1 −6, A2 −12 s.d. −18, A3 −24',
        title: '^Target Level dB',
        subtitle: 'Baca Audio Meter: puncak VO di zona aman, nol lampu merah',
        layout: 'split-r',
        ratio: '640px 1fr',
        rows: '1fr 1fr',
        cards: [
          { title: 'Audio Meter A1', red: true, bullets: ['Puncak VO di **−6 s.d. −3 dB**.', 'Nol lampu merah **0 dB** (clipping).', 'G → **Normalize Max Peak −6 dB**.'] },
          { title: 'Bersihkan Desis', tone: 'blue', bullets: ['Effects › **DeNoise** 20–35%.', 'Jeda "putus" → tambal **Room Tone**.', '**Constant Power** di sambungan.'] },
        ],
        visual: E.levelMeter(),
      },
      {
        type: 'practice',
        label: 'Audio Ducking: Kurva Trapesium 4 Titik ke −24 dB (Pen Tool P)',
        title: '^Kurva Ducking 4 Titik',
        subtitle: 'Musik otomatis menunduk setiap narator bicara',
        layout: 'stack',
        cols: '1fr 1fr',
        cards: [
          { title: 'Pen Tool (P) di A3', red: true, text: 'Klik **4 keyframe** setiap VO masuk/berhenti, tarik sisi tengah ke **−24 dB** hingga membentuk trapesium.' },
          { title: 'Musik Naik di Penutup', tone: 'blue', text: 'Saat layar **Slogan/CTA**, musik boleh naik kembali ke **−10 dB** agar penutup terasa megah.' },
        ],
        visual: E.duckingCurve(),
      },
      {
        type: 'practice',
        label: 'Title Safe 80% & Aturan Teks ILM',
        title: '^Title Safe 80%',
        subtitle: 'Semua teks di dalam garis merah agar tidak terpotong di TV/proyektor',
        layout: 'split',
        rows: '1fr 1fr',
        cards: [
          { title: 'Aktifkan Safe Margins', red: true, bullets: ['Program Monitor › **Wrench**.', 'Kotak luar **90%** = Action Safe.', 'Kotak dalam **80%** = batas teks.'] },
          { title: 'Aturan Teks ILM', tone: 'blue', bullets: ['Font **Sans-Serif tegas** (Inter/Poppins).', 'Tampil minimal **4 detik**.', 'Cek ejaan **PUEBI**: zero typo!'] },
        ],
        visual: E.safeMargins(),
      },
      {
        type: 'practice',
        label: 'Tiga Grafis Wajib ILM: Teks Fakta, Lower Third, Slogan CTA',
        title: '^Tiga Grafis Wajib ILM',
        subtitle: 'Dibangun di Track V4 dengan Type Tool (T) & Essential Graphics',
        layout: 'cols',
        cards: [
          { title: 'Teks Fakta / Hook', code: 'Detik awal video', text: 'Angka atau fakta isu yang memancing perhatian penonton sejak awal.', mini: E.gfxMini('hook') },
          { title: 'Lower Third', code: 'Tampil 4–7 detik', text: 'Identitas narasumber/lokasi di sepertiga bawah, dalam Title Safe.', mini: E.gfxMini('lower', true) },
          { title: 'Slogan CTA + Credit', code: '5–7 detik terakhir', text: 'Ajakan bertindak yang tegas + logo/nama tim di layar penutup.', mini: E.gfxMini('cta') },
        ],
        footer: '**Track V4 • Title Safe 80%** • font Sans-Serif tegas • tampil minimal 4 detik • cek ejaan PUEBI: **zero typo**.',
      },
      { type: 'brief', label: 'Brief Tugas S2-04: Draft Video ILM Lengkap Audio Mixing & Grafis Pesan/CTA', line2: 'Audio Mixing & Grafis CTA' },
      {
        type: 'closing',
        label: 'Penutup: Mix it Like a Pro!',
        line1: '^Mix it',
        quote: 'Penonton memaafkan gambar yang biasa, tapi tidak memaafkan suara yang buruk. Jaga VO tetap nomor satu.',
      },
    ],
  },

  // ───────────────────────────── S2-05 ─────────────────────────────
  {
    id: 's2-05',
    n: 5,
    cover: cover('color', 'grade', '^Master ^Export'),
    slides: [
      { type: 'cover', label: 'Cover: Color Grading & Master Export Proyek STS (Pertemuan 5 • Semester 2)' },
      {
        type: 'concept',
        label: 'Apa itu Color Grading? (Correction Menormalkan, Grading Membangun Emosi)',
        title: '^Apa itu ^Color ^Grading?',
        bullets: [
          '**Color Correction** menormalkan terang & warna antar-klip; **Color Grading** membangun emosi. Keduanya dikerjakan di **Lumetri Color**.',
          'Masalah nyata: klip HP berbeda-beda (**kekuningan, kebiruan, terlalu gelap**) sehingga ILM terlihat seperti potongan video acak.',
          'Hari ini: samakan warna, bedakan **mood Masalah (dingin) vs Solusi (hangat)**, audit **QC 5 titik**, lalu **ekspor Master H.264** untuk penilaian STS.',
        ],
      },
      {
        type: 'cards',
        label: 'Tiga Tahap Warna: Correction, Adjustment Layer, Mood Grading',
        title: '^Tiga ^Tahap ^Warna',
        lead: 'Urutan wajib: **normalkan dulu, baru beri rasa.** Grading di atas klip yang belum dikoreksi memperparah perbedaan.',
        cards: [
          { icon: 'sliders', title: '1. Color Correction', text: 'Samakan **Exposure, Highlights/Shadows, White Balance** tiap klip di V1–V3.' },
          { icon: 'layers', title: '2. Adjustment Layer V5', tone: 'blue', text: 'Satu lapisan di atas semua video, dipotong (**C**) tepat di batas babak.' },
          { icon: 'palette', title: '3. Mood Grading', text: 'Masalah: **Temp −15, Sat 75%**. Solusi: **Temp +12, Sat 110%**.' },
        ],
      },
      {
        type: 'versus',
        label: 'Kebiasaan Amatir vs Standar Master ILM',
        title: '^Amatir vs ^Standar ^Master',
        left: {
          title: 'Kebiasaan Amatir',
          bullets: ['**Filter instan** per klip, warna loncat-loncat.', 'Langsung export **tanpa diputar ulang**.', 'Preset sembarang, file **buram / pecah**.'],
        },
        right: {
          title: 'Standar Master ILM',
          bullets: ['**Correction dulu**, lalu grading via Adjustment Layer.', 'Lolos **QC 5 titik** sebelum Ctrl + M.', '**H.264 • Match Source – High Bitrate • 1080p**.'],
        },
      },
      {
        type: 'practice',
        label: 'Adjustment Layer V5: Mood Babak Masalah (Dingin) vs Solusi (Hangat)',
        title: '^Adjustment Layer Mood',
        subtitle: 'Satu lapisan warna di atas seluruh video, dipotong tepat di peralihan babak',
        layout: 'stack',
        cols: '1fr 1fr',
        cards: [
          { title: 'Babak Masalah • Dingin', red: true, text: '**Temp −15, Contrast +20, Saturation 75%**: suasana pucat dan tidak nyaman saat isu ditampilkan.' },
          { title: 'Babak Solusi • Hangat', tone: 'blue', text: '**Temp +12, Exposure +0.2, Saturation 110%**: cerah dan optimis, sambungan **Cross Dissolve 1 detik**.' },
        ],
        visual: E.moodTimeline(),
      },
      {
        type: 'practice',
        label: 'Resep Lumetri Color: Basic Correction untuk Mood Masalah vs Solusi',
        title: '^Resep Lumetri Mood',
        subtitle: 'Window › Lumetri Color › Basic Correction',
        layout: 'split-r',
        ratio: '640px 1fr',
        rows: '1fr 1fr',
        cards: [
          { title: 'Langkah 1 • Correction', red: true, bullets: ['Buka **Lumetri Color**.', 'Samakan **Exposure & White Balance**.', 'Semua klip seperti dari **satu kamera**.'] },
          { title: 'Langkah 2 • Grading', tone: 'blue', bullets: ['New Item › **Adjustment Layer** di V5.', '**C** (Razor) di batas babak.', 'Atur slider sesuai mood.'] },
        ],
        visual: E.lumetriPanel(),
      },
      {
        type: 'practice',
        label: 'Audit Quality Control 5 Titik Sebelum Export',
        title: '^Audit QC 5 Titik',
        subtitle: 'Putar utuh dari 00:00 sampai akhir: temukan error sebelum export',
        layout: 'cols',
        cards: [
          { title: '1. Durasi', code: '45–60 detik', text: 'Putar utuh dari 00:00 sampai layar penutup.', mini: E.qcMini('durasi') },
          { title: '2. Black Frame', code: '0 celah hitam', text: 'Zoom In timeline, tidak ada kedipan hitam.', mini: E.qcMini('black', true) },
          { title: '3. Level Audio', code: 'VO −6 • BGM −24', text: 'Narasi jernih, musik menunduk saat VO.', mini: E.qcMini('audio') },
          { title: '4. Grafis', code: 'Safe 80% • no typo', text: 'Fakta, Lower Third & CTA aman di Title Safe.', mini: E.qcMini('safe', true) },
          { title: '5. Warna & Credit', code: 'Seragam • lengkap', text: 'Warna konsisten, nama seluruh kru tercantum.', mini: E.qcMini('credit') },
        ],
        footer: '**Temukan error sebelum export:** jangan kirim video yang belum diputar ulang dari 00:00 sampai layar penutup!',
      },
      {
        type: 'practice',
        label: 'Master Export H.264 (Ctrl + M, Match Source – High Bitrate)',
        title: '^Master Export H.264',
        subtitle: 'File final STS: 1920×1080 Full HD, siap diunggah ke portal',
        layout: 'split',
        rows: '1fr 1.1fr',
        cards: [
          { title: 'Kunci Rentang I–O', red: true, bullets: ['**I** di 00:00, **O** di akhir layar penutup.', 'Tekan **Ctrl + M** (Export Media).', 'Simpan ke folder **05_Exports**.'] },
          { title: 'Wajib Sebelum Upload', tone: 'blue', bullets: ['Putar **.MP4 sampai habis**.', 'Nama: **STS_ILM_Kelas_NamaKelompok.mp4**.', 'Kerjakan **Kuis Pra-STS** di quiz.smkbinabangsa.biz.id.'] },
        ],
        visual: E.exportDialog(),
      },
      { type: 'brief', label: 'Brief PROYEK STS (S2-05): Master Video ILM Proper 45–60 Detik', line2: 'Master ILM Proper 45–60 Detik' },
      {
        type: 'closing',
        label: 'Penutup: Export it Like a Pro!',
        line1: '^Export it',
        quote: 'Karya hebat baru selesai ketika file master-nya rapi, diputar ulang, dan siap tayang. Selamat menuntaskan STS!',
      },
    ],
  },
]
