// Pra-SAS decks: s2-06 … s2-11 (Short Movie 3 Menit).
// Content follows s2-pertemuan-X.html and src/data/syllabus.json. Brief tables are
// generated from the syllabus `assignment` object at build time (see build-s2-pdfs.mjs).
import * as D from './diagrams-sas.mjs'
import * as E from './diagrams-sts.mjs'

const TAG = 'Pra-SAS • Short Movie 3 Menit'

// Shared cover geometry (Frame C): two Smythe words top, pill, art centre, script bottom-right.
const cover = (w1, w2, script) => ({
  tag: TAG,
  words: [
    { text: w1, x: 360, y: 14, size: 240, max: 740 },
    { text: w2, x: 1130, y: 150, size: 220, max: 560 },
  ],
  pill: [400, 330],
  script: { text: script, right: 230, y: 850, size: 128, max: 660 },
  art: { x: 470, y: 380, w: 640, h: 498 },
  star1: [440, 650],
  star2: [1560, 610],
})

export default [
  // ───────────────────────────── S2-06 ─────────────────────────────
  {
    id: 's2-06',
    n: 6,
    cover: cover('short', 'movie', '^Tiga ^Babak'),
    slides: [
      { type: 'cover', label: 'Cover: Pra-Produksi Short Movie 3 Menit (Pertemuan 6 • Semester 2)' },
      {
        type: 'concept',
        label: 'Apa itu Struktur 3 Babak? (Setup 45d • Konflik 90d • Klimaks 45d)',
        title: '^Apa itu ^Struktur 3 ^Babak?',
        bullets: [
          '**Struktur 3 Babak** membagi film 3 menit menjadi **Setup (45 dtk) → Konflik (90 dtk) → Klimaks & Resolusi (45 dtk)** agar cerita punya awal, tegangan, dan pesan yang jelas.',
          'Masalah nyata: naskah terlalu ambisius (**banyak tokoh & lokasi**), dialog bertele-tele, dan kru **bingung posisi kamera** sehingga arah pandang aktor tertukar.',
          'Minggu ini: susun **Logline & naskah**, gambar **Floor Plan 180°**, tulis **Shot List Coverage**, lalu **Table Read** + rehearsal dan minta paraf ACC guru.',
        ],
      },
      {
        type: 'cards',
        label: 'Fondasi Pra-Produksi: Naskah, Floor Plan 180° & Shot List',
        title: '^Fondasi ^Pra-Produksi',
        lead: 'Batasi **maksimal 2–3 tokoh & 2 lokasi sekolah**: fokus pada kualitas, bukan jumlah adegan.',
        cards: [
          { icon: 'script', title: 'Logline & Naskah', text: 'Satu kalimat inti cerita + naskah **1 halaman ≈ 1 menit** film.' },
          { icon: 'plan', title: 'Floor Plan 180°', tone: 'blue', text: 'Denah tampak atas: aktor, cahaya, dan **semua kamera di satu sisi**.' },
          { icon: 'checklist', title: 'Shot List & Table Read', text: 'Master → OTS → CU → Insert, lalu latihan baca dengan **stopwatch HP**.' },
        ],
      },
      {
        type: 'versus',
        label: 'Kebiasaan Amatir vs Standar Pra-Produksi Film',
        title: '^Amatir vs ^Standar ^Film',
        left: {
          title: 'Kebiasaan Amatir',
          bullets: ['**Naskah 10 tokoh**, 5 lokasi, tidak selesai syuting.', '**Kamera pindah sisi** sembarangan, arah pandang tertukar.', 'Langsung syuting **tanpa latihan** dialog.'],
        },
        right: {
          title: 'Standar Pra-Produksi Film',
          bullets: ['**2–3 tokoh, 2 lokasi**, durasi terukur 3 menit.', '**Floor Plan 180°** dikunci sebelum turun lokasi.', '**Table Read + Rehearsal** + paraf ACC guru.'],
        },
      },
      {
        type: 'practice',
        label: 'Kurva 3 Babak: Setup 0:00–0:45, Konflik 0:45–2:15, Klimaks 2:15–3:00',
        title: '^Kurva 3 Babak',
        subtitle: 'Durasi ketat agar film pas 3 menit dan klimaks terasa',
        layout: 'stack',
        cols: '1fr 1fr',
        cards: [
          { title: 'Cerita Dekat Remaja SMK', red: true, text: 'Persahabatan, kejujuran, kerja keras, impian, atau **plot twist ringan** yang bisa dieksekusi di sekolah.' },
          { title: "Show, Don't Tell", tone: 'blue', text: 'Dialog **ringkas dan tajam**. Biarkan ekspresi, aksi, dan benda yang bercerita.' },
        ],
        visual: D.threeActCurve(),
      },
      {
        type: 'practice',
        label: 'Floor Plan Adegan Dialog & 180-Degree Rule (Line of Action)',
        title: '^Floor Plan & 180° Rule',
        subtitle: 'Garis aksi imajiner menjaga arah pandang aktor tidak tertukar',
        layout: 'split',
        rows: '1fr 1fr',
        cards: [
          { title: 'Garis Aksi Imajiner', red: true, bullets: ['Tarik garis **Aktor A ↔ Aktor B**.', 'K1, K2, K3 **di satu sisi** garis.', 'Gambar juga **jendela/cahaya**.'] },
          { title: 'Jika Menyeberang Garis', tone: 'blue', bullets: ['Aktor **tampak menghadap arah sama**.', 'Penonton bingung siapa bicara.', 'Kembalikan kamera ke **sisi aman**.'] },
        ],
        visual: D.floorPlan180(),
      },
      {
        type: 'practice',
        label: 'Coverage 5 Shot Adegan Dialog: Master, OTS A, OTS B, Close-Up, Insert',
        title: '^Coverage 5 Shot Dialog',
        subtitle: 'Bahan lengkap untuk editor: satu adegan, lima sudut',
        layout: 'cols',
        cards: [
          { title: 'Master', code: 'Wide / Medium Wide', text: 'Adegan utuh: peta blocking & continuity.', mini: D.coverMini('MASTER') },
          { title: 'OTS A', code: 'Over the Shoulder', text: 'Dari bahu B, menyorot wajah A.', mini: D.coverMini('OTSA', true) },
          { title: 'OTS B', code: 'Over the Shoulder', text: 'Dari bahu A, menyorot wajah B.', mini: D.coverMini('OTSB') },
          { title: 'Close-Up', code: 'CU / MCU', text: 'Emosi kunci & reaksi diam lawan bicara.', mini: D.coverMini('CU', true) },
          { title: 'Insert', code: 'Detail benda', text: 'Tangan, kertas, jam: jembatan ritme.', mini: D.coverMini('INSERT') },
        ],
        footer: 'Urutan rekam: **Master → OTS A → OTS B → CU → Insert** • semua dari sisi garis 180° yang sama.',
      },
      {
        type: 'practice',
        label: 'Shot List Coverage & Table Read + Rehearsal (Target 2:45–3:00)',
        title: '^Shot List & Table Read',
        subtitle: 'Wajib paraf ACC guru sebelum turun syuting Hari 1 (M07)',
        layout: 'split-r',
        ratio: '640px 1fr',
        rows: '1fr 1fr',
        cards: [
          { title: 'Kolom Wajib Shot List', red: true, bullets: ['**No, Scene, Shot Size**, Gerakan.', '**Deskripsi Aksi** & Lokasi/Properti.', 'Satu baris = **satu setup kamera**.'] },
          { title: 'Table Read & Rehearsal', tone: 'blue', bullets: ['Baca naskah bersama aktor.', 'Ukur durasi: **2:45 – 3:00**.', '**Paraf ACC Guru** sebelum M07.'] },
        ],
        visual: D.shotListSheet(),
      },
      { type: 'brief', label: 'Brief Tugas S2-06: Paket Pra-Produksi Short Movie 3 Menit (Naskah, Floor Plan 180° & Shot List)', line2: 'Paket Pra-Produksi Short Movie' },
      {
        type: 'closing',
        label: 'Penutup: Plan it Like a Pro!',
        line1: '^Plan it',
        quote: 'Film yang rapi di lapangan lahir dari kertas yang rapi. Naskah, floor plan, dan shot list adalah peta seluruh kru.',
      },
    ],
  },

  // ───────────────────────────── S2-07 ─────────────────────────────
  {
    id: 's2-07',
    n: 7,
    cover: cover('master', 'shot', '^Eyeline ^Match'),
    slides: [
      { type: 'cover', label: 'Cover: Shooting Short Movie Hari 1 (Pertemuan 7 • Semester 2)' },
      {
        type: 'concept',
        label: 'Apa itu Coverage? (Master Shot Dulu, Lalu OTS & MCU)',
        title: '^Apa itu ^Coverage?',
        bullets: [
          '**Coverage** adalah rangkaian shot yang merekam satu adegan dari beberapa sudut: **Master Shot utuh dulu**, lalu **OTS A, OTS B, dan Medium Close-Up**.',
          'Masalah nyata: hanya satu sudut direkam, **arah pandang aktor tertukar** saat kamera pindah, dan editor bingung memilih **30 klip tanpa catatan**.',
          'Hari ini: rekam **Adegan 1 & 2** sesuai Floor Plan M06 dengan disiplin **Eyeline Match, 180° Rule, Slate Clap**, dan catat **Circle Take**.',
        ],
      },
      {
        type: 'cards',
        label: 'Peran Kru Hari 1: Director, DOP, Sound, Script/Continuity, Aktor',
        title: '^Peran ^Kru ^Hari 1',
        lead: 'Setiap siswa punya tugas di **Call Sheet**: set film tidak punya penonton.',
        cards: [
          { icon: 'director', title: 'Director', text: 'Pegang Shot List, beri aba-aba, putuskan take terbaik.' },
          { icon: 'camera', title: 'DOP', text: 'Kunci framing eye-level & sisi garis 180°.' },
          { icon: 'mic', title: 'Sound Recordist', text: 'Mic/HP kedua 30–50 cm, tepat di luar frame.' },
          { icon: 'checklist', title: 'Script / Continuity', text: 'Catat Circle Take & foto posisi properti.' },
          { icon: 'talent', title: 'Aktor', text: 'Ulangi gerakan & arah pandang yang sama tiap take.' },
        ],
      },
      {
        type: 'versus',
        label: 'Kebiasaan Amatir vs Standar Coverage Film',
        title: '^Amatir vs ^Standar ^Coverage',
        left: {
          title: 'Kebiasaan Amatir',
          bullets: ['Langsung **close-up** tanpa Master Shot.', 'Kamera **menyeberang garis**, arah pandang tertukar.', 'File **tanpa catatan take**, editor menebak.'],
        },
        right: {
          title: 'Standar Set Film Pendek',
          bullets: ['**Master Shot utuh**, minimal 2 take bersih.', '**OTS & MCU** di sisi garis 180° yang sama.', '**Circle Take** + backup RAW_Film_Hari1.'],
        },
      },
      {
        type: 'practice',
        label: 'Alur Kerja Hari 1: Setup, Master, OTS A, OTS B, MCU, Circle & Backup',
        title: '^Alur Kerja Hari 1',
        subtitle: 'Master Shot dulu sebagai peta continuity, baru coverage',
        layout: 'stack',
        cols: '1fr 1fr',
        cards: [
          { title: 'Master Shot Dulu', red: true, text: 'Rekam adegan **dari awal sampai akhir**: semua gerakan duduk, berdiri, memegang benda jadi patokan.' },
          { title: 'Baru Coverage', tone: 'blue', text: 'Pindah ke **OTS A, OTS B, MCU** tanpa mengubah blocking. Setiap take diawali **Slate Clap**.' },
        ],
        visual: D.dayFlow(),
      },
      {
        type: 'practice',
        label: 'Eyeline Match: Arah Pandang Konsisten di Master, OTS A & OTS B',
        title: '^Eyeline Match',
        subtitle: 'Aktor tetap menghadap sisi layar yang sama di setiap shot',
        layout: 'stack',
        cols: '1fr 1fr',
        cards: [
          { title: 'Arah Pandang Konsisten', red: true, text: 'Di Master Aktor A menghadap **KANAN**: di OTS & Close-Up ia **tetap ke kanan**, B tetap ke kiri.' },
          { title: 'OTS = Bahu Lawan Bicara', tone: 'blue', text: 'Kamera di **belakang bahu lawan bicara**, setinggi mata aktor, di sisi garis yang sama.' },
        ],
        visual: D.eyelineFrames(),
      },
      {
        type: 'practice',
        label: 'Eye-Level Lens & Penempatan Mic Dialog di Luar Frame',
        title: '^Eye-Level & Mic Dialog',
        subtitle: 'Lensa sejajar mata, mic sedekat mungkin tanpa masuk frame',
        layout: 'split',
        rows: '1fr 1fr',
        cards: [
          { title: 'Eye-Level Lens', red: true, bullets: ['Lensa **sejajar mata** aktor.', 'Emosi tokoh terasa **setara**.', 'High/low angle hanya jika **disengaja**.'] },
          { title: 'Mic Dialog Dekat', tone: 'blue', bullets: ['Mic **30–50 cm** dari mulut.', 'Atas kepala / bawah dagu, **luar frame**.', 'Cek dengan headset sebelum REC.'] },
        ],
        visual: D.eyeLevelMic(),
      },
      {
        type: 'practice',
        label: 'Circle Take, Log Sheet & Backup RAW_Film_Hari1',
        title: '^Circle Take & Backup',
        subtitle: 'Catatan take terbaik membuat Lab M09 berjalan cepat',
        layout: 'split-r',
        ratio: '640px 1fr',
        rows: '1fr 1fr',
        cards: [
          { title: 'Log Sheet Script Keeper', red: true, bullets: ['Tulis **Scene, Shot, Take**, catatan.', '**Lingkari** nomor take terbaik.', 'Foto posisi properti tiap adegan.'] },
          { title: 'Backup Hari 1', tone: 'blue', bullets: ['Semua file ke **RAW_Film_Hari1**.', 'Sertakan audio **HP kedua**.', 'Backup **sebelum jam selesai**.'] },
        ],
        visual: D.circleTakeLog(),
      },
      { type: 'brief', label: 'Brief Tugas S2-07: Laporan Call Sheet Hari 1 & Cuplikan Master + OTS Shot', line2: 'Shooting Hari 1 • Master & OTS' },
      {
        type: 'closing',
        label: 'Penutup: Frame it Like a Pro!',
        line1: '^Frame it',
        quote: 'Master Shot menjaga cerita tetap utuh, coverage memberi editor pilihan. Disiplin di set hari ini menyelamatkan Lab M09.',
      },
    ],
  },

  // ───────────────────────────── S2-08 ─────────────────────────────
  {
    id: 's2-08',
    n: 8,
    cover: cover('insert', 'shot', '^Wild ^Foley'),
    slides: [
      { type: 'cover', label: 'Cover: Shooting Hari 2, Insert Shot & Wild Foley (Pertemuan 8 • Semester 2)' },
      {
        type: 'concept',
        label: 'Apa itu Insert Shot? (Jembatan Visual Penyelamat Editor)',
        title: '^Apa itu ^Insert ^Shot?',
        bullets: [
          '**Insert Shot** adalah shot detail benda/aksi (tangan, jam, pintu, langkah) yang menjadi **jembatan visual (cutaway)** dan penggerak cerita.',
          'Masalah nyata: dua take tidak bisa disambung karena **jump cut**, dan adegan terasa kosong tanpa **suara langkah, pintu, atau kertas**.',
          'Hari ini (**Picture Wrap!**): tuntaskan **klimaks**, rekam **Reaction Shot 5–8 detik**, minimal **5 Insert Shot**, serta **Wild Foley + Room Tone 30 detik**.',
        ],
      },
      {
        type: 'cards',
        label: 'Tiga Misi Picture Wrap: Klimaks + Reaction, 5 Insert, Wild Foley',
        title: '^Tiga ^Misi ^Picture ^Wrap',
        lead: 'Setelah **30 menit Dailies Review** Hari 1, seluruh bahan film harus **100% lengkap** hari ini.',
        cards: [
          { icon: 'focus', title: 'Klimaks + Reaction', text: 'Puncak konflik + **Close-Up reaksi diam 5–8 detik** dari lawan bicara.' },
          { icon: 'hand', title: '5+ Insert Shot', tone: 'blue', text: 'Tangan, jam, langkah, pintu, buku: **detail ECU/CU** penyelamat editor.' },
          { icon: 'mic', title: 'Wild Foley & Room Tone', text: 'Bunyi asli lokasi **tanpa dialog** + **30 detik Room Tone**.' },
        ],
      },
      {
        type: 'versus',
        label: 'Kebiasaan Amatir vs Standar Picture Wrap',
        title: '^Amatir vs ^Standar ^Wrap',
        left: {
          title: 'Kebiasaan Amatir',
          bullets: ['Hanya merekam **orang yang bicara**.', 'Lupa insert, editor terjebak **jump cut**.', 'Pulang **tanpa foley & room tone**.'],
        },
        right: {
          title: 'Standar Picture Wrap',
          bullets: ['**Reaction Shot 5–8 detik** di adegan kunci.', 'Minimal **5 Insert Shot** objek cerita.', '**Wild Foley + Room Tone** sebelum bubar.'],
        },
      },
      {
        type: 'practice',
        label: 'Dailies Review & Continuity Hari 1 vs Hari 2',
        title: '^Dailies & Continuity H2',
        subtitle: 'Cocokkan dengan foto continuity sebelum kamera menyala',
        layout: 'split',
        rows: '1fr 1fr',
        cards: [
          { title: 'Dailies Review 30 Menit', red: true, bullets: ['Putar hasil Hari 1 bersama guru.', 'Cocokkan **seragam & properti**.', 'Catat **Pickup Shot** wajib.'] },
          { title: 'Kunci Continuity', tone: 'blue', bullets: ['Rambut, seragam, tas **sama persis**.', 'Syuting di **jam yang mirip**.', 'Properti di **posisi awal**.'] },
        ],
        visual: D.continuityH2(),
      },
      {
        type: 'practice',
        label: 'Reaction Shot 5–8 Detik untuk Adegan Klimaks (Bahan L-Cut)',
        title: '^Reaction Shot 5–8 Detik',
        subtitle: 'Rekam juga wajah yang mendengarkan, bukan hanya yang berbicara',
        layout: 'stack',
        cols: '1fr 1fr',
        cards: [
          { title: 'Rekam yang Mendengarkan', red: true, text: '**Close-Up wajah pendengar** menahan emosi minimal **5–8 detik** di setiap adegan kunci.' },
          { title: 'Dipakai Lewat L-Cut', tone: 'blue', text: 'Di Lab M09, suara pembicara **berlanjut** di atas wajah pendengar: emosi berlipat.' },
        ],
        visual: D.reactionTimeline(),
      },
      {
        type: 'practice',
        label: '5 Insert Shot Wajib: Tangan, Jam, Langkah, Pintu, Buku',
        title: '^Lima Insert Shot Wajib',
        subtitle: 'Shot pendek detail objek cerita sebagai cutaway dan penggerak ritme',
        layout: 'cols',
        cards: [
          { title: 'Tangan', code: 'ECU', text: 'Menggenggam atau meremas kertas.', mini: D.insertMini('tangan') },
          { title: 'Jam Dinding', code: 'CU', text: 'Waktu berdetak, tensi naik.', mini: D.insertMini('jam', true) },
          { title: 'Langkah', code: 'Low / ECU', text: 'Kaki berjalan di koridor.', mini: D.insertMini('langkah') },
          { title: 'Pintu', code: 'CU', text: 'Gagang diputar, pintu terbuka.', mini: D.insertMini('pintu', true) },
          { title: 'Buku', code: 'CU', text: 'Buku atau catatan ditutup.', mini: D.insertMini('buku') },
        ],
        footer: '**Insert Shot menyelamatkan editor dari jump cut** • tahan stabil, rekam beberapa variasi sudut.',
      },
      {
        type: 'practice',
        label: 'Wild Foley & Room Tone Sebelum Picture Wrap',
        title: '^Wild Foley & Room Tone',
        subtitle: 'Bunyi asli lokasi untuk Sound Design Minggu 10',
        layout: 'split-r',
        ratio: '640px 1fr',
        rows: '1fr 1fr',
        cards: [
          { title: 'Rekam Tanpa Dialog', red: true, bullets: ['Mic **15–20 cm** dari sumber bunyi.', 'Langkah, pintu, kertas, kursi, bel.', 'Semua kru **diam** saat merekam.'] },
          { title: 'Wrap & Backup', tone: 'blue', bullets: ['Tutup dengan **Room Tone 30 detik**.', 'Gabung file **Hari 1 + Hari 2**.', 'Siap langsung **Lab M09**.'] },
        ],
        visual: D.wildFoleyBoard(),
      },
      { type: 'brief', label: 'Brief Tugas S2-08: Picture Wrap! Log Footage Hari 2, 5 Insert Shot & Wild Foley', line2: 'Picture Wrap • Insert & Foley' },
      {
        type: 'closing',
        label: 'Penutup: Wrap it Like a Pro!',
        line1: '^Wrap it',
        quote: 'Picture wrap bukan sekadar selesai syuting: pastikan setiap reaksi, detail, dan bunyi sudah ada di kartu memori.',
      },
    ],
  },

  // ───────────────────────────── S2-09 ─────────────────────────────
  {
    id: 's2-09',
    n: 9,
    cover: cover('sync', 'cut', '^J-Cut & ^L-Cut'),
    slides: [
      { type: 'cover', label: 'Cover: Lab Film 1, Sync Audio & J-Cut / L-Cut (Pertemuan 9 • Semester 2)' },
      {
        type: 'concept',
        label: 'Apa itu Fine Cut? (Pas 3 Menit, Rapat, Dialog Mengalir)',
        title: '^Apa itu ^Fine ^Cut?',
        bullets: [
          '**Fine Cut** adalah susunan film yang sudah **pas 3 menit (±15 detik)**, rapat, dengan audio bersih tersinkron dan percakapan mengalir alami.',
          'Masalah nyata: suara kamera jauh terdengar **bergema**, potongan terasa **meloncat**, dan dialog kaku seperti **ping-pong** antar-shot.',
          'Hari ini: **Synchronize Audio** lewat Slate Clap, rakit **Assembly → Fine Cut** dengan Cutting on Action, lalu haluskan dialog dengan **J-Cut & L-Cut**.',
        ],
      },
      {
        type: 'cards',
        label: 'Tiga Tahap Lab Film 1: Sync, Assembly → Fine Cut, J-Cut & L-Cut',
        title: '^Tiga ^Tahap ^Lab ^Film',
        lead: 'Ingest dulu ke **5 folder Drive D:**, lalu sortir **Circle Take** ke Bins per Scene.',
        cards: [
          { icon: 'sync', title: 'Synchronize Audio', text: 'Klik Kanan › **Synchronize › Audio**, atau sejajarkan puncak Clap.' },
          { icon: 'scissors', title: 'Assembly → Fine Cut', tone: 'blue', text: 'Rakit adegan dengan **Cutting on Action** hingga **2:45–3:15**.' },
          { icon: 'jcut', title: 'J-Cut & L-Cut', text: 'Tahan **Alt** + geser ujung klip agar dialog mengalir alami.' },
        ],
      },
      {
        type: 'versus',
        label: 'Kebiasaan Amatir vs Standar Editor Film',
        title: '^Amatir vs ^Standar ^Lab',
        left: {
          title: 'Kebiasaan Amatir',
          bullets: ['Memakai **audio kamera** yang jauh & bergema.', 'Potong **sebelum/sesudah** gerakan: loncat.', 'Audio & gambar **selalu pindah bersamaan**.'],
        },
        right: {
          title: 'Standar Editor Film',
          bullets: ['Audio **HP kedua tersinkron**, kamera di-mute.', '**Cutting on Action** di tengah gerakan.', '**J-Cut & L-Cut** di setiap percakapan.'],
        },
      },
      {
        type: 'practice',
        label: 'Synchronize Audio Memakai Puncak Slate Clap',
        title: '^Synchronize Audio Clap',
        subtitle: 'Ganti audio kamera yang jauh dengan rekaman HP kedua yang bersih',
        layout: 'stack',
        cols: '1fr 1fr',
        cards: [
          { title: 'Langkah Sinkron', red: true, text: 'Video di V1/A1, audio HP kedua di A2. Blok keduanya → **Klik Kanan › Synchronize › Audio** → OK.' },
          { title: 'Setelah Sinkron', tone: 'blue', text: '**Mute/hapus** audio kamera, lalu **Link (Ctrl + L)**. Simpan di bin **01_Synced_Scenes**.' },
        ],
        visual: D.syncClapTracks(),
      },
      {
        type: 'practice',
        label: 'Cutting on Action: Potong Tepat di Tengah Gerakan',
        title: '^Cutting on Action',
        subtitle: 'Pergantian shot tersembunyi di balik gerakan aktor',
        layout: 'split',
        rows: '1fr 1fr',
        cards: [
          { title: 'Potong di Tengah Gerakan', red: true, bullets: ['Saat tangan **mengangkat** buku.', 'Saat kepala **menoleh**.', 'Saat aktor **berdiri** dari kursi.'] },
          { title: 'Kenapa Berhasil?', tone: 'blue', bullets: ['Mata fokus pada **gerakan**.', 'Pergantian shot **tak terasa**.', 'Butuh **overlap action** saat syuting.'] },
        ],
        visual: D.cuttingOnAction(),
      },
      {
        type: 'practice',
        label: 'J-Cut (Audio Duluan) & L-Cut (Audio Berlanjut) dengan Alt + Drag',
        title: '^Teknik J-Cut & L-Cut',
        subtitle: 'Bentuk huruf J dan L di timeline membuat dialog mengalir alami',
        layout: 'stack',
        cols: '1fr 1fr',
        cards: [
          { title: 'J-Cut = Audio Duluan', red: true, text: 'Suara adegan berikutnya masuk **0,5–1 detik lebih dulu** sebelum gambarnya berpindah.' },
          { title: 'L-Cut = Audio Berlanjut', tone: 'blue', text: 'Gambar pindah ke **Reaction Shot**, suara pembicara **masih berlanjut**.' },
        ],
        visual: D.jlCut(),
      },
      {
        type: 'practice',
        label: 'Assembly → Fine Cut Pas 3 Menit (02:45–03:15)',
        title: '^Fine Cut Pas 3 Menit',
        subtitle: 'Dari rakitan kasar menuju durasi target film pendek',
        layout: 'split-r',
        ratio: '640px 1fr',
        rows: '1fr 1fr',
        cards: [
          { title: 'Assembly → Fine', red: true, bullets: ['Susun Master, OTS, CU, Insert.', 'Pangkas jeda & **take ganda**.', 'Pakai **I/O • Q/W**.'] },
          { title: 'Target Durasi', tone: 'blue', bullets: ['Fine Cut **02:45 – 03:15**.', 'Selipkan **Insert** penutup jump cut.', 'Simpan proyek (**Ctrl + S**).'] },
        ],
        visual: D.fineCutBar(),
      },
      { type: 'brief', label: 'Brief Tugas S2-09: Timeline Fine Cut Short Movie 3 Menit dengan J-Cut & L-Cut', line2: 'Fine Cut 3 Menit • J-Cut & L-Cut' },
      {
        type: 'closing',
        label: 'Penutup: Sync it Like a Pro!',
        line1: '^Sync it',
        quote: 'Editor yang baik membuat penonton lupa ada potongan. Audio yang mengalir adalah rahasia dialog yang terasa nyata.',
      },
    ],
  },

  // ───────────────────────────── S2-10 ─────────────────────────────
  {
    id: 's2-10',
    n: 10,
    cover: cover('sound', 'design', '^Film ^Scoring'),
    slides: [
      { type: 'cover', label: 'Cover: Sound Design Film Pendek (Pertemuan 10 • Semester 2)' },
      {
        type: 'concept',
        label: 'Apa itu Sound Design? (Film Terasa Hidup Seperti di Bioskop)',
        title: '^Apa itu ^Sound ^Design?',
        bullets: [
          '**Sound Design** adalah menyusun semua lapisan suara film (dialog, foley, ambience, musik) agar film pendek terasa **hidup seperti di bioskop**.',
          'Masalah nyata: satu lagu diputar **non-stop 3 menit**, dialog tenggelam, ada bunyi **"klik"** di potongan, dan adegan terasa hampa.',
          'Hari ini: bangun **5 lapisan audio**, poles dialog **−6 dB + crossfade**, sinkronkan **Wild Foley**, dan tata **scoring sesuai kurva emosi**.',
        ],
      },
      {
        type: 'cards',
        label: 'Lima Lapisan Audio Film: Dialog A, Dialog B, Foley, Ambience, Scoring',
        title: '^Lima ^Lapisan ^Audio',
        lead: 'Satu jenis suara = satu track: **dialog tetap nomor satu** di setiap detik film.',
        cards: [
          { icon: 'mic', title: 'A1 • Dialog A', text: 'Puncak −6 dB, DeNoise 20–30%.' },
          { icon: 'mic', title: 'A2 • Dialog B', text: 'Dipisah agar mudah disamakan.' },
          { icon: 'shoe', title: 'A3 • Wild Foley', text: 'Langkah, pintu, kertas: −14 dB.' },
          { icon: 'ambience', title: 'A4 • Ambience', text: 'Room Tone / suasana: −26 dB.' },
          { icon: 'music', title: 'A5 • Scoring', text: 'Ikuti emosi, ducking −24 dB.' },
        ],
      },
      {
        type: 'versus',
        label: 'Kebiasaan Amatir vs Standar Sound Design Film',
        title: '^Amatir vs ^Standar ^Bioskop',
        left: {
          title: 'Kebiasaan Amatir',
          bullets: ['**Satu lagu keras** dari 00:00 sampai 03:00.', 'Bunyi **"klik"** di setiap potongan dialog.', 'Adegan **hampa** tanpa foley & ambience.'],
        },
        right: {
          title: 'Standar Sound Design Film',
          bullets: ['**5 lapisan audio** terpisah rapi A1–A5.', '**Constant Power** 4–6 frame di sambungan.', 'Musik mengikuti **kurva emosi + hening**.'],
        },
      },
      {
        type: 'practice',
        label: '5 Lapisan Audio Film di Timeline (A1–A5) & Target Level',
        title: '^Peta 5 Lapisan Audio',
        subtitle: 'Tata suara bioskop tanpa menenggelamkan dialog',
        layout: 'stack',
        cols: '1fr 1fr',
        cards: [
          { title: 'Dialog Nomor Satu', red: true, text: 'A1–A2 dialog **−6 dB** harus tetap jelas walau musik diputar di speaker kelas.' },
          { title: 'Lapisan Pendukung', tone: 'blue', text: 'A3 Foley **−14 dB**, A4 Ambience **−26 dB** sepanjang adegan, A5 musik **−24 dB** di bawah dialog.' },
        ],
        visual: D.fiveLayers(),
      },
      {
        type: 'practice',
        label: 'Dialog Polish: −6 dB, DeNoise & Constant Power (Ctrl + Shift + D)',
        title: '^Dialog Polish & Crossfade',
        subtitle: 'Nol bunyi "tek/klik" di setiap sambungan potongan',
        layout: 'split',
        rows: '1fr 1fr',
        cards: [
          { title: 'Ratakan Dialog', red: true, bullets: ['Aktor A di **A1**, B di **A2**.', 'G → puncak **−6 dB**.', '**DeNoise 20–30%** untuk desis.'] },
          { title: 'Hapus Bunyi "Klik"', tone: 'blue', bullets: ['Blok sambungan klip audio.', 'Tekan **Ctrl + Shift + D**.', '**Constant Power 4–6 frame**.'] },
        ],
        visual: D.crossfadeFix(),
      },
      {
        type: 'practice',
        label: 'Sinkron Wild Foley ke Frame Aksi & Ambience Bed −26 dB',
        title: '^Foley Sync Frame Aksi',
        subtitle: 'Puncak gelombang bunyi tepat di frame gerakan',
        layout: 'split-r',
        ratio: '640px 1fr',
        rows: '1fr 1fr',
        cards: [
          { title: 'A3 • Wild Foley', red: true, bullets: ['Pakai rekaman **M08**.', 'Puncak bunyi **= frame aksi**.', 'Level sekitar **−14 dB**.'] },
          { title: 'A4 • Ambience Bed', tone: 'blue', bullets: ['Room Tone / suasana sekolah.', 'Bentang **sepanjang adegan**.', 'Level halus **−26 dB**.'] },
        ],
        visual: D.foleySync(),
      },
      {
        type: 'practice',
        label: 'Scoring Mengikuti Kurva Emosi 3 Babak + Silence Before Climax',
        title: '^Scoring Kurva Emosi',
        subtitle: 'Jangan putar satu lagu non-stop: musik ikut bernafas bersama cerita',
        layout: 'stack',
        cols: '1fr 1fr',
        cards: [
          { title: 'Silence Before Climax', red: true, text: 'Buat **hening ±2 detik** tepat sebelum klimaks: keheningan kadang lebih tegang dari musik keras.' },
          { title: 'Pen Tool (P) & Ducking', tone: 'blue', text: 'Musik masuk saat konflik (**−24 dB di bawah dialog**), lalu mengembang hangat di resolusi.' },
        ],
        visual: D.emotionScore(),
      },
      { type: 'brief', label: 'Brief Tugas S2-10: Draft Short Movie 3 Menit dengan Sound Design 5 Track & Scoring', line2: 'Sound Design 5 Track & Scoring' },
      {
        type: 'closing',
        label: 'Penutup: Score it Like a Pro!',
        line1: '^Score it',
        quote: 'Gambar membuat penonton melihat, suara membuat mereka merasakan. Beri ruang untuk hening sebelum klimaks.',
      },
    ],
  },

  // ───────────────────────────── S2-11 ─────────────────────────────
  {
    id: 's2-11',
    n: 11,
    cover: cover('film', 'look', '^Rolling ^Credits'),
    slides: [
      { type: 'cover', label: 'Cover: Proyek SAS, Cinematic Grading & Master Short Movie (Pertemuan 11 • Semester 2)' },
      {
        type: 'concept',
        label: 'Apa itu Shot Matching? (Lumetri Scopes Anti Belang)',
        title: '^Apa itu ^Shot ^Matching?',
        bullets: [
          '**Shot Matching** adalah menyamakan terang & warna kulit antar-shot (OTS A ↔ OTS B) memakai **Lumetri Scopes** agar potongan tidak terlihat belang.',
          'Masalah nyata: wajah aktor **berubah warna** tiap ganti sudut, kulit terlalu terang/pucat, dan film ditutup **tanpa kredit kru** yang layak.',
          'Hari ini (**PROYEK SAS**): matching dengan **Waveform & Vectorscope**, bangun **Film Look**, pasang **Rolling Credits**, lalu **Master Export** & **Screening**!',
        ],
      },
      {
        type: 'cards',
        label: 'Empat Langkah Final: Scopes, Film Look, Credits, Master & Screening',
        title: '^Empat ^Langkah ^Final',
        lead: 'Garis finis Semester 2: **warna rapi, kredit lengkap, master siap tayang**.',
        cards: [
          { icon: 'scope', title: 'Lumetri Scopes', text: 'Waveform & Vectorscope untuk **Shot Matching**.' },
          { icon: 'vignette', title: 'Film Look', tone: 'blue', text: 'S-Curve, Creative genre & **Vignette halus**.' },
          { icon: 'credits', title: 'Credits', text: 'Opening Title + **Rolling End Credits**.' },
          { icon: 'projector', title: 'Master & Screening', tone: 'blue', text: '**H.264 1080p**, tayang di kelas + Kuis Pra-SAS.' },
        ],
      },
      {
        type: 'versus',
        label: 'Kebiasaan Amatir vs Standar Master Film Pendek',
        title: '^Amatir vs ^Standar ^Sinema',
        left: {
          title: 'Kebiasaan Amatir',
          bullets: ['Warna kulit **belang** antar-shot.', '**Over-grading**: wajah oranye/hijau.', 'Film selesai **tanpa kredit kru**.'],
        },
        right: {
          title: 'Standar Master Film Pendek',
          bullets: ['**Shot Matching** dengan Waveform & Vectorscope.', '**Film Look tipis**, wajah tetap manusiawi.', '**Rolling Credits** lengkap + fade to black.'],
        },
      },
      {
        type: 'practice',
        label: 'Lumetri Scopes: Waveform IRE & Vectorscope Skin Tone Line',
        title: '^Lumetri Scopes',
        subtitle: 'Color Wheels & Match › Comparison View untuk dua shot berdampingan',
        layout: 'split-r',
        ratio: '640px 1fr',
        rows: '1fr 1fr',
        cards: [
          { title: 'Waveform (IRE)', red: true, bullets: ['Window › **Lumetri Scopes**.', 'Kulit **≤ 80 IRE**, hitam aman.', '**Comparison View** OTS A ↔ B.'] },
          { title: 'Vectorscope', tone: 'blue', bullets: ['Rona kulit di **Skin Tone Line**.', 'Samakan **posisi titik** antar-shot.', 'Potongan **tidak belang**.'] },
        ],
        visual: D.scopesPanel(),
      },
      {
        type: 'practice',
        label: 'Film Look: S-Curve, Creative Genre & Vignette di Adjustment Layer',
        title: '^Film Look S-Curve',
        subtitle: 'Sentuhan sinematik yang tipis, wajah tetap manusiawi',
        layout: 'split',
        rows: '1fr 1fr',
        cards: [
          { title: 'Adjustment Layer V4', red: true, bullets: ['Di atas **seluruh adegan** film.', 'Curves: **S-Curve tipis**.', 'Creative: rasa **genre**.'] },
          { title: 'Vignette Halus', tone: 'blue', bullets: ['Nilai **−0.5 s.d. −0.8**.', 'Fokus mata ke **tengah frame**.', 'Jangan **over-grading**!'] },
        ],
        visual: D.filmLook(),
      },
      {
        type: 'practice',
        label: 'Opening Title & Rolling End Credits di Essential Graphics (Roll)',
        title: '^Rolling End Credits',
        subtitle: 'Kredit bergulir otomatis seperti bioskop di 15–20 detik terakhir',
        layout: 'stack',
        cols: '1fr 1fr',
        cards: [
          { title: 'Isi Kredit Wajib', red: true, text: '**Sutradara, DOP, Sound, Editor, Pemeran**, dan ucapan terima kasih SMK Bina Bangsa.' },
          { title: 'Centang Roll', tone: 'blue', text: 'Essential Graphics → **Roll**, Pre/Post-Roll **1 detik** + **Fade to Black**.' },
        ],
        visual: D.rollingCredits(),
      },
      {
        type: 'practice',
        label: 'Master Export H.264 1080p & Class Screening SAS',
        title: '^Master Export & Screening',
        subtitle: 'Durasi master 2:45 – 3:30 termasuk credits',
        layout: 'split',
        rows: '1fr 1.1fr',
        cards: [
          { title: 'Export Master', red: true, bullets: ['**I–O** dari judul sampai kredit.', '**Ctrl + M** • H.264 • High Bitrate.', 'Simpan ke **05_Exports**.'] },
          { title: 'Screening SAS', tone: 'blue', bullets: ['Putar ulang utuh, unggah portal.', 'Tayang di **Screening kelas**.', 'Kerjakan **Kuis Pra-SAS**.'] },
        ],
        visual: E.exportDialog(761, 622, { name: 'SAS_ShortMovie_Kelas_NamaKelompok_Judul.mp4', range: 'rentang judul pembuka → akhir rolling credits', loc: 'D:\\Film_Kelas_Kelompok\\05_Exports' }),
      },
      { type: 'brief', label: 'Brief PROYEK SAS (S2-11): Master Short Movie 3 Menit (.MP4 Full HD 1080p)', line2: 'Master Short Movie 3 Menit' },
      {
        type: 'closing',
        label: 'Penutup: Screen it Like a Pro!',
        line1: '^Screen it',
        quote: 'Selamat! Dari naskah sampai layar kelas, kalian sudah menempuh alur produksi film yang sesungguhnya.',
      },
    ],
  },
]
