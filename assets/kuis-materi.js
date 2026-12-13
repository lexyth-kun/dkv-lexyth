/* ============================================================================
 * BINA BANGSA NEXUS — KUIS SINGKAT PER MATERI (12 PERTEMUAN PAV & AE)
 * 3 Pilihan Ganda + 2 Essay Singkat per pertemuan, lengkap dengan kunci jawaban
 * & pembahasan langsung setelah siswa mengirim jawaban.
 * ============================================================================ */
(function (global) {
  "use strict";

  const PROFILE_KEY = "BB_QUIZ_STUDENT_PROFILE_V1";
  const RESULTS_KEY = "BB_QUIZ_RESULTS_V1";
  const STYLE_ID = "bb-kuis-materi-style";

  const QUIZ_BANK = {
    "pr-01": {
      id: "pr-01",
      subject: "Premiere Pro • Minggu 01",
      title: "Pra-Produksi Iklan Produk TVC & Storyboard 6 Frame",
      mcq: [
        {
          id: "q1",
          question: "Urutan fondasi dan langkah pra-produksi iklan produk TVC yang tepat sebelum mulai syuting adalah...",
          options: [
            "Render video -> Color grading -> Membuat storyboard",
            "Menentukan Ide, Tema & Konsep -> Menyusun Storyline & Naskah Monolog -> Membuat Storyboard 6 Frame",
            "Menambahkan musik latar -> Merekam Voice Over -> Memilih produk",
            "Menghapus Green Screen -> Memotong klip -> Menulis naskah"
          ],
          answer: 1,
          explanation: "Pra-produksi (70% penentu kesuksesan iklan) dimulai dari fondasi Ide, Tema, dan Konsep, dilanjutkan Storyline & Naskah Monolog, lalu dituangkan ke dalam Storyboard 6 Frame sebelum syuting."
        },
        {
          id: "q2",
          question: "Ciri utama Konsep Eksekusi TVC Monolog (16:9) pada materi Pertemuan 1 adalah...",
          options: [
            "Selfie Talk langsung menyapa kamera dengan promosi hard-selling kaku",
            "Slice of Life, Voice Over Monolog (suara hati di balik gambar), dan Detail Produk Tajam (CU/ECU)",
            "Rekaman asal goyang tanpa merencanakan sudut kamera",
            "Video vertikal 9:16 tanpa suara narasi dan tanpa produk"
          ],
          answer: 1,
          explanation: "Konsep TVC Monolog 16:9 memadukan Slice of Life (potongan aktivitas keseharian sinematik), Voice Over Monolog, dan Detail Produk Tajam (CU/ECU)—bukan Selfie Talk, bukan Hard-Selling, dan bukan Asal Rekam."
        },
        {
          id: "q3",
          question: "Dari 5 ukuran shot kamera (WS, MS, MCU, CU, ECU), ukuran shot yang paling tepat untuk menyorot detail sangat dekat seperti tekstur atau tutup kemasan produk saat dibuka adalah...",
          options: [
            "WS (Wide Shot)",
            "MS (Medium Shot)",
            "MCU (Medium Close-Up)",
            "ECU (Extreme Close-Up)"
          ],
          answer: 3,
          explanation: "Extreme Close-Up (ECU) menyorot detail kecil dari jarak sangat dekat (mata, tekstur, atau tutup kemasan produk saat dibuka) sehingga visual produk terlihat tajam."
        }
      ],
      essay: [
        {
          id: "e1",
          question: "Jelaskan secara singkat perbedaan fungsi antara Wide Shot (WS) dan Close-Up / Extreme Close-Up (CU/ECU) pada Storyboard iklan produk!",
          placeholder: "Tulis jawaban singkatmu di sini...",
          keywords: ["lokasi", "suasana", "keseluruhan", "detail", "produk", "dekat", "ekspresi", "fokus", "kepala", "kaki"],
          sampleAnswer: "Wide Shot (WS) memperlihatkan subjek utuh dari kepala sampai kaki beserta lingkungan luas untuk membangun suasana lokasi, sedangkan Close-Up / Extreme Close-Up (CU/ECU) menyorot ekspresi wajah atau detail kecil produk dari jarak sangat dekat agar tegas dan tajam."
        },
        {
          id: "e2",
          question: "Mengapa pembuatan Storyboard (6 Frame) penting dilakukan sebelum memulai syuting di lapangan?",
          placeholder: "Tulis jawaban singkatmu di sini...",
          keywords: ["panduan", "visual", "urutan", "adegan", "shot", "visi", "terarah", "hemat", "waktu", "terlewat"],
          sampleAnswer: "Storyboard 6 Frame menjadi peta visual yang memandu urutan adegan serta sudut dan ukuran bidikan kamera saat syuting, menyamakan visi sutradara, kameramen, dan editor, serta menghemat waktu produksi agar syuting terarah dan tidak ada adegan yang terlewat."
        }
      ]
    },

    "pr-02": {
      id: "pr-02",
      subject: "Premiere Pro • Minggu 02",
      title: "Rough Cut & Foldering (Anti Media Offline)",
      mcq: [
        {
          id: "q1",
          question: "Tujuan utama menyiapkan 1 Folder Induk di Drive Data D: berisi 5 subfolder (01. Footage, 02. Audio, 03. Graphics, 04. Project, 05. Export / Render) sebelum membuka Premiere Pro adalah...",
          options: [
            "Mempercepat kecepatan internet saat upload",
            "Mencegah error layar merah 'MEDIA OFFLINE' dan menjaga seluruh file proyek tetap rapi terstruktur",
            "Mengubah warna video secara otomatis",
            "Menambah durasi video menjadi lebih panjang"
          ],
          answer: 1,
          explanation: "File proyek Premiere (.prproj) hanya mencatat alamat lokasi file, bukan menyimpan isi videonya. Mengumpulkan semua bahan di 5 subfolder tetap pada Drive D: mencegah error 'MEDIA OFFLINE'."
        },
        {
          id: "q2",
          question: "Tombol shortcut di Source Monitor untuk menandai titik awal (Mark In) dan titik akhir (Mark Out) potongan klip sebelum dimasukkan ke Timeline adalah...",
          options: [
            "P dan S",
            "I dan O",
            "C dan V",
            "B dan N"
          ],
          answer: 1,
          explanation: "Di Source Monitor, tombol I (Mark In) menandai titik awal bagian klip terbaik dan tombol O (Mark Out) menandai titik akhirnya."
        },
        {
          id: "q3",
          question: "Fungsi tombol Q dan W pada Timeline Premiere Pro berdasarkan posisi Playhead (garis vertikal biru) adalah...",
          options: [
            "Memperbesar dan memperkecil ukuran tampilan klip",
            "Q memotong sisi kiri Playhead + rapat otomatis; W memotong sisi kanan Playhead + rapat otomatis",
            "Menghapus seluruh audio pada track A1",
            "Menyimpan dan menutup proyek Premiere Pro"
          ],
          answer: 1,
          explanation: "Q (Buang Kiri + Rapat Otomatis) memangkas dari titik edit sebelumnya hingga Playhead dan langsung menutup celah, sedangkan W (Buang Kanan + Rapat Otomatis) memangkas dari Playhead hingga titik edit berikutnya dan langsung merapatkan celah."
        }
      ],
      essay: [
        {
          id: "e1",
          question: "Apa penyebab munculnya layar merah 'MEDIA OFFLINE' di Premiere Pro dan bagaimana cara mencegahnya?",
          placeholder: "Tulis jawaban singkatmu di sini...",
          keywords: ["alamat", "pindah", "dipindah", "flashdisk", "cabut", "hapus", "folder", "drive", "d:", "induk"],
          sampleAnswer: "File proyek (.prproj) tidak menyimpan isi video melainkan hanya mencatat alamat lokasi file. Jika video dipindahkan dari folder Downloads, diubah namanya, atau flashdisk dicabut, muncullah 'MEDIA OFFLINE'. Pencegahannya adalah mengumpulkan seluruh bahan ke 1 Folder Induk tetap (dengan 5 subfolder) di Drive Data D: sebelum membuka Premiere Pro."
        },
        {
          id: "e2",
          question: "Jelaskan perbedaan fungsi tombol Q, W, dan Shift + Delete saat merapikan potongan klip di Timeline!",
          placeholder: "Tulis jawaban singkatmu di sini...",
          keywords: ["kiri", "kanan", "playhead", "celah", "rapat", "black", "kosong", "ripple"],
          sampleAnswer: "Tombol Q memangkas bagian klip di kiri Playhead lalu otomatis merapatkan celah, tombol W memangkas bagian klip di kanan Playhead lalu otomatis merapatkan celah, sedangkan Shift + Delete (Ripple Delete) digunakan untuk menghapus celah kosong / black frame agar klip di belakangnya ikut merapat."
        }
      ]
    },

    "pr-03": {
      id: "pr-03",
      subject: "Premiere Pro • Minggu 03",
      title: "Tata Suara: Audio Denoise & Ducking",
      mcq: [
        {
          id: "q1",
          question: "Batas persentase Amount yang ideal saat memasang efek DeNoise pada Track A1 agar desis kipas/AC hilang namun suara manusia tetap alami adalah...",
          options: [
            "0% – 5%",
            "20% – 35%",
            "80% – 100%",
            "150% – 200%"
          ],
          answer: 1,
          explanation: "Nilai DeNoise 20%–35% menghilangkan suara kipas/AC sambil menjaga suara manusia tetap hangat & natural. Memasang 80%–100% memakan frekuensi vokal sehingga terdengar seperti suara robot di dalam air."
        },
        {
          id: "q2",
          question: "Apa yang dimaksud dengan teknik Audio Ducking menggunakan pola 4 titik keyframe (trapesium terbalik) di Track A3?",
          options: [
            "Menghapus seluruh musik latar agar video menjadi hening total",
            "Menaikkan volume musik latar ke 0 dB agar lebih keras dari narator",
            "Menurunkan volume musik latar secara melandai ke -24 dB saat narator bicara dan menaikkannya lagi ke -12 dB saat jeda",
            "Menggabungkan vokal, efek suara, dan musik ke dalam 1 track A1"
          ],
          answer: 2,
          explanation: "Pola 4 titik keyframe (memakai Pen Tool P atau Ctrl+Klik) membuat volume BGM turun perlahan 0,5 detik sebelum narator bicara menuju -24 dB, lalu naik halus kembali ke -12 dB saat jeda agar tidak kaget anjlok."
        },
        {
          id: "q3",
          question: "Susunan disiplin pemisahan 3 jalur audio (A1, A2, A3) dan target volumenya yang benar di Timeline Premiere Pro adalah...",
          options: [
            "A1 Vokal Utama (-6 dB s.d. -3 dB), A2 Efek Suara (-12 dB s.d. -18 dB), A3 Musik Latar (-24 dB bicara / -12 dB jeda)",
            "Semua suara digabung menumpuk di Track A1 pada 0 dB",
            "A1 Musik Latar penuh 0 dB, A2 Vokal Utama -24 dB, A3 kosong",
            "A1 Video Utama, A2 Teks Judul, A3 Gambar"
          ],
          answer: 0,
          explanation: "Track A1 khusus Vokal Utama (Lampu Kuning Ideal -6 s.d. -3 dB dengan Audio Gain tombol G), Track A2 Efek Suara (-12 s.d. -18 dB), dan Track A3 Musik Latar (-24 dB saat bicara, -12 dB saat jeda)."
        }
      ],
      essay: [
        {
          id: "e1",
          question: "Mengapa suara vokal (A1), efek suara (A2), dan musik latar (A3) wajib dipisahkan track-nya, dan apa arti lampu merah (0 dB) pada Audio Meter?",
          placeholder: "Tulis jawaban singkatmu di sini...",
          keywords: ["pisah", "volume", "denoise", "ducking", "merah", "clipping", "pecah", "sember", "turunkan", "kuning"],
          sampleAnswer: "Memisahkan A1–A2–A3 memudahkan pengaturan volume, Audio Gain (-6 dB), DeNoise pada vokal, dan Ducking pada musik tanpa saling mengganggu. Lampu merah (0 dB ke atas) pada Audio Meter menandakan CLIPPING (suara pecah/sember) sehingga volumenya wajib diturunkan ke zona kuning ideal (-6 s.d. -3 dB)."
        },
        {
          id: "e2",
          question: "Bagaimana langkah membuat kurva trapesium Audio Ducking di Track A3 dan mengapa harus memakai 4 titik keyframe (bukan 2 titik)?",
          placeholder: "Tulis jawaban singkatmu di sini...",
          keywords: ["pen", "ctrl", "4 titik", "trapesium", "garis", "a3", "-24", "halus", "perlahan", "kaget", "melandai"],
          sampleAnswer: "Lebarkan Track A3 hingga garis volume terlihat, pakai Pen Tool (P) atau Ctrl+Klik untuk membuat 4 titik keyframe (2 titik sebelum bicara mulai 0,5 detik sebelumnya dan 2 titik setelah selesai bicara), lalu tarik garis antara titik 2 dan 3 turun ke -24 dB. Empat titik dipakai agar penurunan dan kenaikan musik berjalan perlahan lembut, tidak kaget anjlok."
        }
      ]
    },

    "pr-04": {
      id: "pr-04",
      subject: "Premiere Pro • Minggu 04",
      title: "Grafis Siaran: Lower Third & Running Text",
      mcq: [
        {
          id: "q1",
          question: "Fungsi mengaktifkan Safe Margins (Action Safe 90% & Title Safe 80%) di Program Monitor sebelum menempatkan teks berita adalah...",
          options: [
            "Menambahkan garis bingkai permanen ke dalam file video hasil ekspor MP4",
            "Memandu penempatan teks, Lower Third, dan Running Text di area aman agar tidak terpotong di TV maupun HP",
            "Menghapus latar belakang hijau pada video",
            "Mengubah font teks menjadi font sambung secara otomatis"
          ],
          answer: 1,
          explanation: "Safe Margins memberi panduan Action Safe (90%) dan Title Safe (80%) agar teks berita tetap terbaca utuh di TV maupun HP, serta hanya tampil saat mengedit (bersih saat diekspor ke MP4)."
        },
        {
          id: "q2",
          question: "Apa 3 elemen grafis berita utama yang dipasang pada Track V4 melalui Essential Graphics / Type Tool (T) di Pertemuan 4?",
          options: [
            "Green Screen, Color Wheel, dan Waveform",
            "Teks Fakta Isu, Lower Third (Identitas), dan Running Text",
            "DeNoise, Audio Gain, dan Ripple Trim",
            "Watermark, Crop, dan Gaussian Blur"
          ],
          answer: 1,
          explanation: "Tiga elemen grafis berita yang dirancang pada Pertemuan 4 adalah: (1) Teks Fakta Isu, (2) Lower Third (Identitas narasumber/presenter), dan (3) Running Text di bagian terbawah layar."
        },
        {
          id: "q3",
          question: "Durasi ideal kemunculan Lower Third dan pilihan font yang tepat sesuai Do's & Don'ts grafis siaran adalah...",
          options: [
            "Tampil 1 detik memakai font Brush Script tipis warna putih polos",
            "Tampil 4–7 detik memakai font Sans-Serif tebal & tegas (Montserrat, Inter, Roboto, Arial Bold) dengan kontras tinggi",
            "Tampil 30 detik penuh menutupi wajah narasumber",
            "Tampil 2 detik mepet ke pinggir layar tanpa kotak latar"
          ],
          answer: 1,
          explanation: "Lower Third idealnya tampil 4–7 detik (cukup dibaca 2 kali) memakai font Sans-Serif tebal seperti Montserrat Bold / Inter / Arial Bold dengan kontras tinggi (kotak latar gelap/Drop Shadow) agar langsung terbaca jelas."
        }
      ],
      essay: [
        {
          id: "e1",
          question: "Sebutkan 2 cara memunculkan Safe Margins di Program Monitor Premiere Pro dan jelaskan bedanya Action Safe (90%) dengan Title Safe (80%)!",
          placeholder: "Tulis jawaban singkatmu di sini...",
          keywords: ["button editor", "+", "settings", "wrench", "kunci pas", "action safe", "title safe", "90", "80", "teks", "ekspor"],
          sampleAnswer: "Dua cara memunculkan Safe Margins: (1) Klik '+' (Button Editor) di pojok kanan bawah Program Monitor lalu tarik ikon Safe Margins dan klik hingga biru; (2) Klik ikon Settings (Wrench/kunci pas) lalu centang 'Safe Margins'. Action Safe (90%) adalah batas aman visual, sedangkan Title Safe (80%) adalah batas wajib teks dan grafis agar tidak terpotong (dan garis ini tidak ikut terekspor ke MP4)."
        },
        {
          id: "e2",
          question: "Jelaskan aturan letak, hierarki teks, dan perbedaan fungsi antara Lower Third dan Running Text pada siaran berita!",
          placeholder: "Tulis jawaban singkatmu di sini...",
          keywords: ["sepertiga", "bawah", "kiri", "nama", "besar", "tebal", "jabatan", "kecil", "berjalan", "kanan", "horizontal", "ringkasan"],
          sampleAnswer: "Lower Third diletakkan di sepertiga bawah kiri layar (dalam Safe Margins, tanpa menutupi wajah) selama 4–7 detik dengan Baris 1 lebih besar & tebal (NAMA LENGKAP KAPITAL 38–45 pt) dan Baris 2 lebih kecil (Jabatan/Lokasi 24–28 pt). Running Text diletakkan di baris terbawah layar bergerak horizontal dari kanan ke kiri untuk menampilkan ringkasan berita atau info tambahan."
        }
      ]
    },

    "pr-05": {
      id: "pr-05",
      subject: "Premiere Pro • Minggu 05",
      title: "Studio Green Screen (Ultra Key) & Visual B-Roll",
      mcq: [
        {
          id: "q1",
          question: "Pada susunan layer/track video di Timeline Premiere Pro (V1, V2, V3), aturan penumpukan gambar yang benar adalah...",
          options: [
            "Track paling bawah (V1) selalu menutupi track di atasnya",
            "Track yang posisinya lebih atas selalu menutupi track di bawahnya",
            "Semua track dicampur menjadi transparan 50%",
            "Urutan track tidak berpengaruh pada tampilan video"
          ],
          answer: 1,
          explanation: "Di Timeline Premiere Pro, layer/track video di atas (misal V2/V3) menimpa visual di bawahnya (V1), kecuali bagiannya transparan atau di-keying."
        },
        {
          id: "q2",
          question: "Efek di Premiere Pro yang digunakan untuk menghapus layar kain hijau (Green Screen) di belakang presenter adalah...",
          options: [
            "Ultra Key",
            "DeNoise",
            "Crop",
            "Twirl"
          ],
          answer: 0,
          explanation: "Efek Ultra Key (pada folder Keying) menghapus warna hijau/biru menggunakan Key Color Eyedropper dan dilengkapi pengaturan Matte Cleanup."
        },
        {
          id: "q3",
          question: "Fungsi utama menumpuk klip B-Roll di atas suara narator pada video ILM atau berita adalah...",
          options: [
            "Mematikan suara narator agar tidak terdengar",
            "Menampilkan visual bukti kejadian/isu agar tayangan terasa nyata, dinamis, dan tidak monoton",
            "Mengganti format file menjadi PNG",
            "Membuat video diputar terbalik"
          ],
          answer: 1,
          explanation: "B-Roll memberikan bukti visual yang memperkuat ucapan narator sekaligus menjaga ritme tontonan tetap menarik."
        }
      ],
      essay: [
        {
          id: "e1",
          question: "Pada komposisi Green Screen, track mana yang diisi gambar/video latar belakang dan track mana yang diisi video subjek berkain hijau? Jelaskan singkat alasannya!",
          placeholder: "Tulis jawaban singkatmu di sini...",
          keywords: ["v1", "v2", "latar", "background", "subjek", "presenter", "atas", "bawah", "menutupi"],
          sampleAnswer: "Latar belakang (background) diletakkan di Track V1 dan video subjek berkain hijau di Track V2. Karena V2 berada di atas V1, saat warna hijau dihapus dengan Ultra Key, gambar latar di V1 langsung terlihat di belakang subjek."
        },
        {
          id: "e2",
          question: "Alat apa di dalam panel Effect Controls pada efek Ultra Key yang digunakan untuk memilih warna hijau yang ingin dihapus?",
          placeholder: "Tulis jawaban singkatmu di sini...",
          keywords: ["pipet", "eyedropper", "key color", "warna", "hijau"],
          sampleAnswer: "Ikon Pipet (Eyedropper) pada parameter Key Color di panel Effect Controls, lalu klik pada area latar kain hijau di layar Program Monitor."
        }
      ]
    },

    "pr-06": {
      id: "pr-06",
      subject: "Premiere Pro • Minggu 06",
      title: "Color Grading & Master Export H.264",
      mcq: [
        {
          id: "q1",
          question: "Keuntungan menggunakan Adjustment Layer di atas semua potongan klip saat melakukan Color Grading adalah...",
          options: [
            "Menghapus suara desis secara otomatis",
            "Menerapkan warna/mood ke banyak klip sekaligus secara konsisten tanpa mengedit satu per satu",
            "Mengurangi ukuran resolusi video menjadi 240p",
            "Menambahkan subtitle otomatis"
          ],
          answer: 1,
          explanation: "Adjustment Layer bekerja seperti filter transparan di atas timeline sehingga satu setelan Lumetri Color berlaku seragam ke seluruh klip di bawahnya."
        },
        {
          id: "q2",
          question: "Shortcut keyboard di Premiere Pro untuk membuka jendela Export Media adalah...",
          options: [
            "Ctrl + Z",
            "Ctrl + N",
            "Ctrl + M",
            "Ctrl + T"
          ],
          answer: 2,
          explanation: "Menekan Ctrl + M membuka menu Export Media untuk mengatur format, preset, nama file, dan lokasi penyimpanan video akhir."
        },
        {
          id: "q3",
          question: "Format kompresi standar untuk mengekspor master video menjadi file .MP4 Full HD yang ringan dan bisa diputar di semua perangkat adalah...",
          options: [
            "H.264",
            "BMP Sequence",
            "WAV Only",
            "TIFF Uncompressed"
          ],
          answer: 0,
          explanation: "Format H.264 menghasilkan ekstensi .MP4 dengan kualitas tajam (1080p) namun ukuran file efisien untuk web, HP, dan proyektor."
        }
      ],
      essay: [
        {
          id: "e1",
          question: "Apa fungsi tahap Basic Correction di panel Lumetri Color sebelum membangun mood warna kreatif?",
          placeholder: "Tulis jawaban singkatmu di sini...",
          keywords: ["pencahayaan", "exposure", "kontras", "white balance", "menyamakan", "konsisten", "kamera"],
          sampleAnswer: "Basic Correction berfungsi menyamakan pencahayaan (Exposure), kontras, dan keseimbangan warna (White Balance) antar potongan kamera agar tampak konsisten sebelum diberi nuansa warna emosi."
        },
        {
          id: "e2",
          question: "Sebutkan minimal 2 hal yang wajib diperiksa saat melakukan Quality Control (QC) sebelum mengekspor video final!",
          placeholder: "Tulis jawaban singkatmu di sini...",
          keywords: ["durasi", "audio", "suara", "teks", "typo", "safe", "in", "out", "warna", "hitam", "kosong"],
          sampleAnswer: "Hal yang perlu dicek saat QC antara lain: (1) durasi total sesuai ketentuan dan batas In–Out tidak menyisakan layar hitam kosong, (2) keseimbangan volume suara narator & musik tidak pecah, serta (3) seluruh teks bebas typo dan berada dalam Safe Margins."
        }
      ]
    },

    "ae-01": {
      id: "ae-01",
      subject: "After Effects • Minggu 01",
      title: "Toolbar, Anchor Point & 5 Shortcut Dasar (P-S-R-T-A)",
      mcq: [
        {
          id: "q1",
          question: "Shortcut keyboard untuk membuat Composition (kanvas kerja) baru di Adobe After Effects adalah...",
          options: [
            "Ctrl + N",
            "Ctrl + M",
            "Ctrl + E",
            "Ctrl + P"
          ],
          answer: 0,
          explanation: "Ctrl + N membuka jendela Composition Settings untuk mengatur nama, resolusi (1920x1080), frame rate, dan durasi (misal 7 detik)."
        },
        {
          id: "q2",
          question: "Kombinasi tombol shortcut untuk memindahkan titik poros (Anchor Point) tepat ke tengah layer/objek adalah...",
          options: [
            "Ctrl + C",
            "Ctrl + Alt + Home",
            "Shift + Delete",
            "Alt + F4"
          ],
          answer: 1,
          explanation: "Ctrl + Alt + Home (Center Anchor Point in Layer Content) menempatkan Anchor Point tepat di pusat objek secara presisi."
        },
        {
          id: "q3",
          question: "Arti dari 5 shortcut transformasi dasar P, S, R, T, A pada Timeline After Effects secara berurutan adalah...",
          options: [
            "Play, Stop, Render, Trim, Audio",
            "Position, Scale, Rotation, Opacity, Anchor Point",
            "Path, Stroke, Radius, Tint, Alpha",
            "Project, Solid, Ramp, Text, Align"
          ],
          answer: 1,
          explanation: "P = Position, S = Scale, R = Rotation, T = Opacity (Transparency), dan A = Anchor Point."
        }
      ],
      essay: [
        {
          id: "e1",
          question: "Mengapa Anchor Point wajib diletakkan tepat di tengah logo sebelum membuat animasi Rotation atau Scale?",
          placeholder: "Tulis jawaban singkatmu di sini...",
          keywords: ["poros", "tengah", "pusat", "putar", "berputar", "simetris", "melenceng", "membesar"],
          sampleAnswer: "Karena Anchor Point adalah titik poros pergerakan; jika tidak berada di tengah, logo akan berputar melenceng atau membesar tidak simetris dari pusatnya."
        },
        {
          id: "e2",
          question: "Sebutkan perbedaan fungsi Selection Tool (V) dan Pan Behind / Anchor Point Tool (Y) di Toolbar After Effects!",
          placeholder: "Tulis jawaban singkatmu di sini...",
          keywords: ["memilih", "geser", "menggeser", "layer", "anchor", "poros", "tanpa"],
          sampleAnswer: "Selection Tool (V) digunakan untuk memilih dan menggeser posisi objek/layer, sedangkan Pan Behind Tool (Y) digunakan untuk memindahkan posisi titik poros (Anchor Point) tanpa menggeser letak visual objek."
        }
      ]
    },

    "ae-02": {
      id: "ae-02",
      subject: "After Effects • Minggu 02",
      title: "10 Teknik Teks Animasi Sinematik (Tugas 1 AE)",
      mcq: [
        {
          id: "q1",
          question: "Fitur bawaan pada layer teks After Effects untuk menganimasikan huruf demi huruf tanpa plugin adalah...",
          options: [
            "Menu 'Animate ▶' (Text Animator) pada layer teks",
            "Panel Info",
            "Effects > Audio Reverb",
            "Preferences > Media Cache"
          ],
          answer: 0,
          explanation: "Text Animator ('Animate ▶') memungkinkan animasi Position, Scale, Opacity, Blur, hingga 3D Rotation per karakter/kata dengan Range Selector."
        },
        {
          id: "q2",
          question: "Untuk membuat efek animasi teks 3D Flip per huruf, opsi apa yang wajib diaktifkan terlebih dahulu pada menu 'Animate ▶'?",
          options: [
            "Enable Audio Levels",
            "Enable Per-character 3D",
            "Flatten Layer",
            "Lock Layer"
          ],
          answer: 1,
          explanation: "Mengaktifkan 'Enable Per-character 3D' membuka sumbu rotasi 3D (X, Y, Z) pada setiap huruf secara individual."
        },
        {
          id: "q3",
          question: "Properti Text Animator utama yang dipakai untuk membentuk efek Flicker, Smooth Fade, maupun Typewriter adalah...",
          options: [
            "Opacity (diatur ke 0% lalu digerakkan lewat Range Selector)",
            "Stroke Width",
            "Audio Gain",
            "Time Stretch"
          ],
          answer: 0,
          explanation: "Ketiga gaya tersebut berbasis Animator Opacity 0% dengan variasi Range Selector (Smoothness/Offset/Wiggly Selector)."
        }
      ],
      essay: [
        {
          id: "e1",
          question: "Apa kelebihan memakai Text Animator ('Animate ▶') dibanding menganimasikan properti Transform utama pada layer teks?",
          placeholder: "Tulis jawaban singkatmu di sini...",
          keywords: ["huruf", "karakter", "kata", "berurutan", "range", "dinamis", "per"],
          sampleAnswer: "Text Animator memungkinkan setiap huruf atau kata bergerak secara berurutan dengan kendali Range Selector, sedangkan Transform utama hanya menggerakkan seluruh teks sebagai satu blok kaku."
        },
        {
          id: "e2",
          question: "Mengapa pada satu Bumper Opening Studio sebaiknya cukup memilih 2–3 gaya teks animasi yang serasi, bukan menumpuk semua 10 gaya sekaligus?",
          placeholder: "Tulis jawaban singkatmu di sini...",
          keywords: ["rapi", "bersih", "profesional", "terbaca", "fokus", "konsisten", "berlebihan", "berantakan"],
          sampleAnswer: "Agar tampilan bumper tetap bersih, profesional, konsisten dengan identitas studio, serta nama studio tetap fokus dan mudah terbaca tanpa terasa ramai atau berlebihan."
        }
      ]
    },

    "ae-03": {
      id: "ae-03",
      subject: "After Effects • Minggu 03",
      title: "3D Logo Animation Tanpa Plugin dari File .PNG (Tugas 2 AE)",
      mcq: [
        {
          id: "q1",
          question: "Format file gambar logo yang paling tepat digunakan agar latar belakang logo transparan saat diolah menjadi 3D di After Effects adalah...",
          options: [
            ".JPG latar putih solid",
            ".PNG transparan (atau file vektor)",
            ".MP3 audio",
            ".TXT teks"
          ],
          answer: 1,
          explanation: "File .PNG dengan saluran alpha (latar transparan) atau vektor memastikan hanya bentuk logo yang diekstrusi menjadi 3D tanpa kotak latar belakang."
        },
        {
          id: "q2",
          question: "Saklar/ikon pada baris layer Timeline yang wajib dicentang agar logo dapat bergerak pada sumbu X, Y, dan Z adalah...",
          options: [
            "Ikon Shy Layer",
            "Ikon 3D Layer (kubus 3D)",
            "Ikon Mute Audio",
            "Ikon Guide Layer"
          ],
          answer: 1,
          explanation: "Mencentang kolom 3D Layer (ikon kubus) mengaktifkan ruang 3 dimensi (sumbu Z) sehingga layer bisa memiliki kedalaman dan dilihat oleh Camera 3D."
        },
        {
          id: "q3",
          question: "Kombinasi layer yang dipakai untuk membuat gerakan kamera berputar (orbit) mengelilingi Logo 3D secara halus adalah...",
          options: [
            "Camera 3D yang di-parent (Pick Whip) ke sebuah Null Object 3D",
            "Adjustment Layer dan Audio Track",
            "Dua layer teks tanpa kamera",
            "Solid layer saja tanpa 3D Layer"
          ],
          answer: 0,
          explanation: "Mengikat Camera ke Null Object 3D membuat kita cukup menganimasikan rotasi Null Object agar kamera mengorbit logo dengan mulus."
        }
      ],
      essay: [
        {
          id: "e1",
          question: "Mengapa Camera 3D biasanya di-parent ke Null Object 3D saat membuat gerakan orbit mengelilingi logo?",
          placeholder: "Tulis jawaban singkatmu di sini...",
          keywords: ["pusat", "halus", "orbit", "putar", "rotation", "mudah", "kontrol", "terpusat"],
          sampleAnswer: "Karena memutar properti Rotation pada Null Object yang berada di pusat logo menghasilkan gerakan orbit kamera yang terpusat, sangat halus, dan jauh lebih mudah diatur keyframe-nya."
        },
        {
          id: "e2",
          question: "Bagaimana prinsip dasar membuat logo .PNG datar terlihat tebal 3D tanpa memakai plugin tambahan?",
          placeholder: "Tulis jawaban singkatmu di sini...",
          keywords: ["3d", "duplikat", "tumpuk", "sumbu z", "posisi z", "extrude", "bayangan", "shading"],
          sampleAnswer: "Aktifkan 3D Layer lalu tumpuk/duplikasi layer logo secara bertahap pada sumbu Z (atau manfaatkan 3D renderer) sambil membedakan warna/bayangan sisi samping dan wajah depan agar terlihat memiliki ketebalan 3D."
        }
      ]
    },

    "ae-04": {
      id: "ae-04",
      subject: "After Effects • Minggu 04",
      title: "Integrasi 3D Logo .PNG + Teks Animasi Studio (Tugas 3 AE)",
      mcq: [
        {
          id: "q1",
          question: "Timing kemunculan teks animasi nama studio yang paling ideal dalam sebuah Bumper 3D Logo adalah...",
          options: [
            "Muncul paling awal lalu menghilang sebelum logo terlihat",
            "Muncul tepat menjelang atau saat kamera 3D berhenti berputar menghadap wajah depan logo",
            "Muncul di detik terakhir selama 0,1 detik saja",
            "Muncul menumpuk menutupi seluruh bagian tengah logo"
          ],
          answer: 1,
          explanation: "Menyelaraskan masuknya teks saat gerakan kamera 3D mulai melambat/berhenti menciptakan alur visual yang rapi dan sinematik."
        },
        {
          id: "q2",
          question: "Shortcut cepat di After Effects untuk mengaktifkan Type Tool guna mengetik teks nama studio adalah...",
          options: [
            "Ctrl + T",
            "Ctrl + D",
            "Ctrl + W",
            "Ctrl + Q"
          ],
          answer: 0,
          explanation: "Ctrl + T langsung mengaktifkan Horizontal Type Tool agar siap mengetik teks di jendela Composition."
        },
        {
          id: "q3",
          question: "Tujuan membuat ukuran dan ketebalan huruf berbeda antara Nama Utama Studio dan sub-teks 'ANIMATION STUDIO' di bawahnya adalah...",
          options: [
            "Memperbesar ukuran file proyek",
            "Membangun hierarki visual agar nama utama langsung terbaca jelas dan sub-teks menjadi pendukung",
            "Menyembunyikan nama studio utama",
            "Memperlambat proses render"
          ],
          answer: 1,
          explanation: "Hierarki tipografi (utama tebal/besar, sub-teks lebih kecil & renggang) membantu mata penonton menangkap nama brand seketika."
        }
      ],
      essay: [
        {
          id: "e1",
          question: "Mengapa penyelarasan timing antara berhentinya gerakan Logo 3D dan masuknya Teks Animasi sangat penting pada bumper?",
          placeholder: "Tulis jawaban singkatmu di sini...",
          keywords: ["alur", "mengalir", "fokus", "sinematik", "transisi", "rapi", "perhatian", "enak"],
          sampleAnswer: "Timing yang selaras membuat transisi dari gerakan logo ke kemunculan teks terasa mengalir alami, menjaga fokus mata penonton, dan memberi kesan profesional/sinematik."
        },
        {
          id: "e2",
          question: "Hal apa saja yang perlu diperhatikan pada posisi dan warna teks nama studio saat digabungkan dengan Logo 3D?",
          placeholder: "Tulis jawaban singkatmu di sini...",
          keywords: ["tengah", "center", "seimbang", "jarak", "kontras", "terbaca", "warna", "latar"],
          sampleAnswer: "Posisi teks harus sejajar rapi (center) di bawah logo dengan jarak aman tanpa menabrak logo, serta warna teks harus kontras dengan latar belakang agar mudah terbaca."
        }
      ]
    },

    "ae-05": {
      id: "ae-05",
      subject: "After Effects • Minggu 05",
      title: "Pencahayaan Sinematik: CC Light Sweep, Glow & Depth of Field (Tugas 4 AE)",
      mcq: [
        {
          id: "q1",
          question: "Efek di After Effects yang digunakan untuk membuat kilatan sinar menyapu melintasi permukaan depan Logo 3D adalah...",
          options: [
            "CC Light Sweep",
            "Audio Bass & Treble",
            "Mosaic",
            "Warp Stabilizer"
          ],
          answer: 0,
          explanation: "CC Light Sweep menghasilkan garis kilatan cahaya metalik yang bisa dianimasikan menyapu wajah depan logo."
        },
        {
          id: "q2",
          question: "Pengaturan pada Camera Options di layer Camera 1 yang dinyalakan untuk menciptakan efek blur fokus lensa sinematik adalah...",
          options: [
            "Depth of Field",
            "Frame Blending",
            "Audio Waveform",
            "Time Remapping"
          ],
          answer: 0,
          explanation: "Menyalakan Depth of Field (lalu mengatur Focus Distance & Aperture) membuat objek di luar titik fokus tampak blur alami seperti kamera film."
        },
        {
          id: "q3",
          question: "Efek yang dipasang pada layer Background paling bawah untuk memberi gradasi cahaya studio lembut di tengah layar adalah...",
          options: [
            "Gradient Ramp (mode Radial Ramp)",
            "Ultra Key",
            "Invert",
            "Echo"
          ],
          answer: 0,
          explanation: "Gradient Ramp dengan pilihan Radial Ramp menciptakan latar gelap di tepi dan sedikit lebih terang di pusat belakang logo (efek spotlight studio)."
        }
      ],
      essay: [
        {
          id: "e1",
          question: "Di urutan layer mana efek CC Light Sweep sebaiknya dipasang pada susunan Logo 3D? Jelaskan singkat alasannya!",
          placeholder: "Tulis jawaban singkatmu di sini...",
          keywords: ["depan", "atas", "wajah", "terlihat", "menyapu", "jelas"],
          sampleAnswer: "Dipasang pada layer wajah depan/paling atas dari Logo 3D agar sapuan kilatan cahayanya terlihat jelas melintasi permukaan depan logo dan tidak tertutup layer lain."
        },
        {
          id: "e2",
          question: "Apa perbedaan fungsi efek Glow dan Depth of Field dalam memoles tampilan bumper 3D?",
          placeholder: "Tulis jawaban singkatmu di sini...",
          keywords: ["pendar", "cahaya", "terang", "blur", "fokus", "lensa", "jarak", "kamera"],
          sampleAnswer: "Efek Glow menambahkan pendaran cahaya lembut di sekitar area terang logo/teks, sedangkan Depth of Field membuat area di luar jarak fokus kamera menjadi blur seperti lensa kamera bioskop."
        }
      ]
    },

    "ae-06": {
      id: "ae-06",
      subject: "After Effects • Minggu 06",
      title: "Sound Design & Render Final Master Bumper (.MP4 Full HD)",
      mcq: [
        {
          id: "q1",
          question: "Shortcut pada layer audio di Timeline After Effects untuk menampilkan grafik gelombang suara (Waveform) adalah...",
          options: [
            "Tekan tombol U sekali",
            "Tekan tombol L dua kali cepat (LL)",
            "Tekan tombol R dua kali",
            "Tekan tombol Space"
          ],
          answer: 1,
          explanation: "Menekan L sekali memunculkan Audio Levels, dan menekan LL (L dua kali) langsung menampilkan grafik Waveform audio."
        },
        {
          id: "q2",
          question: "Shortcut untuk mengunci batas awal dan batas akhir Work Area agar durasi render terkunci pas 5–7 detik adalah...",
          options: [
            "B (awal) dan N (akhir)",
            "I (awal) dan O (akhir)",
            "Q (awal) dan W (akhir)",
            "P (awal) dan S (akhir)"
          ],
          answer: 0,
          explanation: "Di After Effects, tombol B mengatur awal Work Area (Begin) dan tombol N mengatur akhir Work Area (End)."
        },
        {
          id: "q3",
          question: "Shortcut untuk mengirim komposisi After Effects langsung ke Adobe Media Encoder agar diekspor menjadi file .MP4 H.264 adalah...",
          options: [
            "Ctrl + Alt + M",
            "Ctrl + Shift + D",
            "Ctrl + Y",
            "Ctrl + K"
          ],
          answer: 0,
          explanation: "Ctrl + Alt + M mengirim komposisi ke antrean Adobe Media Encoder sehingga mudah diekspor ke format H.264 (.mp4) yang ringan dan bersuara."
        }
      ],
      essay: [
        {
          id: "e1",
          question: "Mengapa menampilkan gelombang audio (LL) sangat membantu saat menyinkronkan SFX Whoosh, Impact Boom, dan Shimmer?",
          placeholder: "Tulis jawaban singkatmu di sini...",
          keywords: ["puncak", "gelombang", "visual", "tepat", "sinkron", "frame", "tumbukan", "cahaya"],
          sampleAnswer: "Karena puncak grafik gelombang suara terlihat jelas secara visual, sehingga puncak bunyi Impact atau Shimmer bisa disejajarkan tepat pada frame saat logo berhenti atau kilatan cahaya menyapu."
        },
        {
          id: "e2",
          question: "Bagaimana langkah singkat membuat efek penutup layar hitam halus (Fade Out) di akhir bumper 5–7 detik?",
          placeholder: "Tulis jawaban singkatmu di sini...",
          keywords: ["ctrl + y", "solid", "hitam", "atas", "opacity", "0%", "100%", "akhir"],
          sampleAnswer: "Buat Solid Hitam dengan Ctrl + Y lalu letakkan di baris layer paling atas, kemudian animasikan Opacity (T) dari 0% menjadi 100% pada sekitar 0,5–1 detik terakhir bumper."
        }
      ]
    },
    /* === SEM2_SEM3_QUIZ_BANK === */
    "s2-01": {
      "id": "s2-01",
      "subject": "Editing Audio & Video • Semester 2 M01",
      "title": "Shooting Profesional di Area Sekolah (Standar Set Iklan Komersial)",
      "mcq": [
            {
                  "id": "q1",
                  "question": "Mengapa DOP wajib mengaktifkan AE/AF Lock pada layar HP/kamera sebelum mulai merekam adegan ILM?",
                  "options": [
                        "Agar eksposur cahaya dan titik fokus tidak berubah-ubah sendiri saat talent bergerak",
                        "Supaya video otomatis berubah menjadi format vertikal 9:16",
                        "Untuk menghapus suara kipas angin secara otomatis",
                        "Agar durasi rekaman dibatasi maksimal 10 detik"
                  ],
                  "answer": 0,
                  "explanation": "AE/AF Lock mengunci kecerahan (Auto Exposure) dan fokus (Auto Focus) sehingga gambar tidak 'bernapas' terang-gelap saat talent atau latar bergerak."
            },
            {
                  "id": "q2",
                  "question": "Saat syuting di ruang kelas siang hari, penempatan talent yang menghasilkan pencahayaan lembut paling sinematik seperti iklan Fore/Scarlett adalah...",
                  "options": [
                        "Talent membelakangi jendela terang agar menjadi siluet",
                        "Talent tepat di bawah lampu neon tengah ruangan",
                        "Talent menghadap 45° ke arah jendela + karton putih sebagai reflektor di sisi gelap pipi",
                        "Talent berdiri di tengah lapangan terbuka tepat jam 12 siang"
                  ],
                  "answer": 2,
                  "explanation": "Cahaya jendela 45° (side-light) memberi dimensi lembut alami, dan reflektor karton putih mengisi bayangan di sisi pipi agar skin tone bersih."
            },
            {
                  "id": "q3",
                  "question": "Fungsi utama tepukan tangan (Slate Clap) dan jeda 2–3 detik sebelum 'Action!' serta sebelum 'Cut!' adalah...",
                  "options": [
                        "Sekadar gaya agar terlihat sibuk di depan teman kelas",
                        "Memudahkan sinkronisasi audio-video di Timeline dan memberi ruang potong/transisi aman bagi editor",
                        "Menghemat kapasitas baterai kamera hingga 50%",
                        "Menambahkan efek Color Grading secara langsung di kamera"
                  ],
                  "answer": 1,
                  "explanation": "Puncak gelombang suara tepukan (clap spike) memudahkan sinkronisasi audio eksternal, dan pre-roll/post-roll 2–3 detik mencegah kalimat terpotong saat diedit."
            }
      ],
      "essay": [
            {
                  "id": "e1",
                  "question": "Sebutkan minimal 4 peran kru set mini dalam 1 kelompok produksi di sekolah beserta tugas utamanya masing-masing!",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "director",
                        "sutradara",
                        "dop",
                        "kamera",
                        "sound",
                        "audio",
                        "lighting",
                        "reflektor",
                        "continuity",
                        "talent"
                  ],
                  "sampleAnswer": "1) Director: memegang Shot List & memberi aba-aba set serta mengarahkan akting; 2) DOP/Kamera: mengatur framing 16:9, AE/AF Lock & kestabilan kamera; 3) Sound Recordist: merekam dialog jernih dengan mic/HP kedua & Room Tone; 4) Lighting/Continuity: memegang reflektor, membersihkan background & menjaga kesinambungan properti."
            },
            {
                  "id": "e2",
                  "question": "Jelaskan teknik 'Overlap Action' yang biasa dipakai di produksi iklan seperti Tango agar potongan gambar dari Medium Shot ke Close-Up terlihat mulus di Premiere Pro!",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "ulang",
                        "gerakan",
                        "aksi",
                        "medium",
                        "close",
                        "sama",
                        "potong",
                        "mulus",
                        "action"
                  ],
                  "sampleAnswer": "Overlap Action adalah mengulang gerakan aksi yang sama secara penuh pada dua ukuran shot berbeda (misalnya tangan mengambil benda di Medium Shot lalu diulang persis di Close-Up), sehingga editor dapat memotong tepat di tengah gerakan (cutting on action) secara halus."
            }
      ]
},
    "s2-02": {
      "id": "s2-02",
      "subject": "Editing Audio & Video • Semester 2 M02",
      "title": "Lanjutan Shooting: B-Roll Bukti Isu, Continuity & Rekam VO / Room Tone",
      "mcq": [
            {
                  "id": "q1",
                  "question": "Apa tujuan utama sesi 'Dailies Audit' sebelum memulai syuting hari kedua?",
                  "options": [
                        "Menghapus semua video kemarin agar memori kosong",
                        "Mengevaluasi kualitas fokus, cahaya, framing, dan audio hasil hari pertama untuk menentukan daftar Pickup Shot",
                        "Langsung mengekspor video mentah ke YouTube",
                        "Mengganti judul ILM menjadi film horor"
                  ],
                  "answer": 1,
                  "explanation": "Dailies Audit memastikan kekurangan teknis hari pertama langsung diperbaiki lewat Pickup Shot sebelum masuk tahap editing."
            },
            {
                  "id": "q2",
                  "question": "Mengapa setiap klip B-Roll dianjurkan direkam stabil minimal 6 detik meski di editing nanti hanya dipakai 3 detik?",
                  "options": [
                        "Agar ukuran file menjadi sangat besar",
                        "Memberi ruang aman untuk memilih bagian paling stabil (handles) saat trimming & transisi",
                        "Karena Premiere Pro menolak video di bawah 6 detik",
                        "Supaya baterai cepat habis"
                  ],
                  "answer": 1,
                  "explanation": "Durasi 6 detik memberi margin awal/akhir (handles) sehingga editor bisa membuang goyangan saat tekan/lepas tombol REC."
            },
            {
                  "id": "q3",
                  "question": "Apa fungsi merekam 'Room Tone' (keheningan ruangan 30 detik) di lokasi syuting?",
                  "options": [
                        "Sebagai musik penutup credit title",
                        "Sebagai penambal alami celah potongan dialog agar suara ruangan tidak tiba-tiba mati sunyi yang aneh",
                        "Untuk menguji kecepatan internet lab",
                        "Untuk mengganti suara narator"
                  ],
                  "answer": 1,
                  "explanation": "Room Tone menambal lubang jeda antar-potongan audio sehingga transisi dialog tetap terdengar menyatu alami."
            }
      ],
      "essay": [
            {
                  "id": "e1",
                  "question": "Bagaimana posisi mikrofon dan kondisi ruangan yang benar saat merekam Voice Over (VO) di sekolah agar hasilnya bersih bebas desis & letupan huruf 'P/B'?",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "tenang",
                        "kipas",
                        "mati",
                        "15",
                        "20",
                        "45",
                        "samping",
                        "pop",
                        "ruang"
                  ],
                  "sampleAnswer": "Rekam di ruang tertutup/tenang (matikan kipas angin & AC), arahkan mikrofon dengan jarak sekitar 15–20 cm sedikit menyamping 45° dari mulut agar hembusan huruf P/B tidak meletup (plosive), dan lakukan minimal 2 take."
            },
            {
                  "id": "e2",
                  "question": "Sebutkan 3 contoh shot B-Roll (beserta ukuran shot-nya) yang cocok untuk memperkuat pesan sebuah ILM bertema peduli lingkungan sekolah!",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "ecu",
                        "cu",
                        "ws",
                        "ms",
                        "sampah",
                        "tangan",
                        "ekspresi",
                        "taman",
                        "tong"
                  ],
                  "sampleAnswer": "1) ECU tangan memasukkan botol plastik ke tempat sampah terpilah; 2) CU ekspresi lega siswa saat halaman sekolah bersih; 3) WS suasana taman sekolah yang asri disinari cahaya pagi."
            }
      ]
},
    "s2-03": {
      "id": "s2-03",
      "subject": "Editing Audio & Video • Semester 2 M03",
      "title": "Lab Editing 1: 5 Folder Ingest, Rough Cut ILM, B-Roll & Green Screen (Ultra Key)",
      "mcq": [
            {
                  "id": "q1",
                  "question": "Di Premiere Pro Timeline, jika ada klip di Track V2 diletakkan tepat di atas klip Track V1, maka yang tampil di layar Program Monitor adalah...",
                  "options": [
                        "Track V1 selalu menutupi Track V2",
                        "Track V2 menutupi Track V1 kecuali jika sebagian area V2 dibuat transparan (misal dengan Ultra Key atau crop/scale)",
                        "Keduanya otomatis terhapus",
                        "Hanya suaranya saja yang muncul"
                  ],
                  "answer": 1,
                  "explanation": "Timeline menganut sistem tumpukan dari bawah ke atas (kue lapis): track yang lebih tinggi (V2/V3) menutupi track di bawahnya."
            },
            {
                  "id": "q2",
                  "question": "Efek bawaan Adobe Premiere Pro yang digunakan untuk melubangi latar belakang hijau (Chroma Keying) secara presisi adalah...",
                  "options": [
                        "DeNoise",
                        "Ultra Key",
                        "Lumetri Color",
                        "Audio Gain"
                  ],
                  "answer": 1,
                  "explanation": "Ultra Key adalah efek Chroma Key standar Premiere Pro dengan pipet Key Color, Matte Generation, dan Spill Suppression."
            },
            {
                  "id": "q3",
                  "question": "Untuk mengecek apakah hasil penghapusan kain hijau pada efek Ultra Key sudah benar-benar bersih tanpa bercak abu-abu, tampilan Output diubah sementara ke mode...",
                  "options": [
                        "Composite",
                        "Alpha Channel",
                        "Audio Waveform",
                        "Safe Margins"
                  ],
                  "answer": 1,
                  "explanation": "Mode Alpha Channel menampilkan area transparan sebagai hitam pekat dan subjek sebagai putih solid sehingga bercak kotor langsung terlihat."
            }
      ],
      "essay": [
            {
                  "id": "e1",
                  "question": "Mengapa saat memasukkan B-Roll ke Track V2 di atas suara narator (A1), kita disarankan menarik ikon 'Drag Video Only' dari Source Monitor?",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "audio",
                        "bising",
                        "tidak",
                        "timpa",
                        "dialog",
                        "vokal",
                        "bersih",
                        "video"
                  ],
                  "sampleAnswer": "Agar suara bising bawaan rekaman B-Roll tidak ikut turun ke Timeline dan menimpa atau mengotori jalur suara narator utama di Track A1."
            },
            {
                  "id": "e2",
                  "question": "Sebutkan 3 parameter utama di dalam efek Ultra Key untuk membersihkan tepi hijau yang memantul di baju atau rambut subjek!",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "key color",
                        "pipet",
                        "aggressive",
                        "pedestal",
                        "matte",
                        "spill",
                        "choke"
                  ],
                  "sampleAnswer": "1) Key Color (pipet memilih warna hijau di dekat bahu subjek); 2) Matte Generation > Pedestal & Setting Aggressive untuk membersihkan latar; 3) Matte Cleanup (Choke/Soften) & Spill Suppression untuk membuang pantulan hijau di tepi rambut/baju."
            }
      ]
},
    "s2-04": {
      "id": "s2-04",
      "subject": "Editing Audio & Video • Semester 2 M04",
      "title": "Lab Editing 2: Audio Finishing ILM, SFX Ambience & Tipografi CTA (Safe Margins)",
      "mcq": [
            {
                  "id": "q1",
                  "question": "Berapa rentang puncak volume ideal untuk Track A1 (Vokal / Voice Over) pada Audio Meter Premiere Pro agar lantang namun tidak pecah (clipping)?",
                  "options": [
                        "0 dB sampai +6 dB (Merah)",
                        "-6 dB sampai -3 dB (Kuning Ideal)",
                        "-40 dB sampai -30 dB",
                        "-24 dB sejajar dengan musik latar"
                  ],
                  "answer": 1,
                  "explanation": "Rentang -6 dB hingga -3 dB membuat vokal manusia lantang jernih dengan headroom aman sebelum batas clipping 0 dB."
            },
            {
                  "id": "q2",
                  "question": "Apa akibatnya jika slider Amount efek DeNoise dinaikkan terlalu tinggi hingga 80%–100%?",
                  "options": [
                        "Suara narator menjadi semakin merdu seperti studio radio",
                        "Suara manusia menjadi terdistorsi tipis dan terdengar seperti suara robot/di dalam air",
                        "Musik latar otomatis ikut terhapus",
                        "Ukuran file video menjadi setengahnya"
                  ],
                  "answer": 1,
                  "explanation": "DeNoise berlebihan memotong frekuensi alami suara manusia sehingga terdengar artifisial/robotik; batas aman adalah 20%–35%."
            },
            {
                  "id": "q3",
                  "question": "Di dalam panduan Safe Margins Premiere Pro, batas kotak bagian dalam yang wajib menjadi area aman bagi seluruh teks Slogan CTA dan Lower Third disebut...",
                  "options": [
                        "Action Safe (90%)",
                        "Title Safe (80%)",
                        "Crop Safe (50%)",
                        "Bleed Margin (100%)"
                  ],
                  "answer": 1,
                  "explanation": "Title Safe (80% kotak dalam) memastikan teks tidak terpotong oleh bezel TV atau antarmuka tombol di layar HP."
            }
      ],
      "essay": [
            {
                  "id": "e1",
                  "question": "Jelaskan peran masing-masing 3 jalur audio (A1, A2, A3) dalam proyek ILM yang proper beserta target level dB-nya!",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "a1",
                        "vokal",
                        "-6",
                        "a2",
                        "sfx",
                        "-14",
                        "a3",
                        "musik",
                        "bgm",
                        "-24",
                        "ducking"
                  ],
                  "sampleAnswer": "A1 untuk Vokal/VO utama (-6 s.d. -3 dB), A2 untuk Efek Suara/SFX & Ambience pendukung (-12 s.d. -18 dB), dan A3 untuk Musik Latar/BGM yang diturunkan (-24 dB) lewat Audio Ducking saat narator berbicara."
            },
            {
                  "id": "e2",
                  "question": "Mengapa layar penutup Slogan Ajakan (CTA) pada ILM sebaiknya ditampilkan minimal 4–5 detik dengan tipografi Sans-Serif kontras tinggi?",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "baca",
                        "dua",
                        "kontras",
                        "jelas",
                        "ingat",
                        "pesan",
                        "slogan"
                  ],
                  "sampleAnswer": "Agar penonton memiliki waktu cukup membaca kalimat ajakan secara utuh (minimal 2 kali baca), mudah terbaca meski dari layar HP kecil, dan pesan sosialnya melekat setelah video selesai."
            }
      ]
},
    "s2-05": {
      "id": "s2-05",
      "subject": "Editing Audio & Video • Semester 2 M05",
      "title": "PROYEK STS: Color Grading Mood (Lumetri), QC 5 Titik & Master Export ILM Proper",
      "mcq": [
            {
                  "id": "q1",
                  "question": "Perbedaan mendasar antara Color Correction dan Color Grading pada tahap pascaproduksi adalah...",
                  "options": [
                        "Color Correction menormalkan/menyamakan eksposur dan warna antar-klip; Color Grading membentuk suasana emosi visual",
                        "Color Correction hanya untuk audio; Color Grading hanya untuk teks",
                        "Color Correction dilakukan saat ekspor; Color Grading dilakukan sebelum syuting",
                        "Tidak ada perbedaan sama sekali"
                  ],
                  "answer": 0,
                  "explanation": "Color Correction menormalkan gambar agar seragam dan natural, sedangkan Color Grading memberi gaya/mood warna artistik sesuai cerita."
            },
            {
                  "id": "q2",
                  "question": "Keuntungan utama memasang Lumetri Color pada Adjustment Layer di Track V5 dibanding memasangnya satu per satu di 15 klip berbeda adalah...",
                  "options": [
                        "Satu filter warna langsung mewarnai seluruh klip di bawahnya secara seragam dan jauh lebih mudah diedit ulang",
                        "Membuat komputer melambat",
                        "Menghapus semua teks di Track V4 secara otomatis",
                        "Menambah durasi video dua kali lipat"
                  ],
                  "answer": 0,
                  "explanation": "Adjustment Layer bekerja seperti kaca filter transparan yang menerapkan efek warna seragam ke seluruh lapisan video di bawahnya."
            },
            {
                  "id": "q3",
                  "question": "Pengaturan format dan shortcut standar ekspor Master Video Full HD siap tayang YouTube/Portal Tugas di Adobe Premiere Pro adalah...",
                  "options": [
                        "Ctrl + S • Format WAV",
                        "Ctrl + M • Format H.264 • Preset Match Source - High Bitrate (.mp4)",
                        "Ctrl + N • Format AVI Uncompressed",
                        "Ctrl + Z • Format PNG Sequence"
                  ],
                  "answer": 1,
                  "explanation": "Ctrl + M membuka jendela Export Media; Format H.264 menghasilkan file .MP4 tajam dengan ukuran efisien untuk pemutaran digital."
            }
      ],
      "essay": [
            {
                  "id": "e1",
                  "question": "Tuliskan 5 poin wajib dalam Audit Quality Control (QC) sebelum mengekspor Master Video ILM untuk penilaian STS!",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "durasi",
                        "hitam",
                        "black",
                        "audio",
                        "suara",
                        "ducking",
                        "typo",
                        "safe",
                        "warna",
                        "credit"
                  ],
                  "sampleAnswer": "1) Durasi pas 45–60 detik; 2) Bebas celah layar hitam (Black Frame); 3) Vokal VO -6 dB jernih dan musik sudah Audio Ducking (-24 dB); 4) Teks fakta, Lower Third & CTA aman dalam Safe Margins & bebas typo; 5) Warna seragam sesuai mood & nama kru lengkap di credit akhir."
            },
            {
                  "id": "e2",
                  "question": "Bagaimana pengaturan parameter Lumetri Basic Correction untuk membedakan mood Babak Masalah dan Babak Solusi pada ILM?",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "dingin",
                        "biru",
                        "pucat",
                        "saturation",
                        "temperature",
                        "hangat",
                        "cerah",
                        "masalah",
                        "solusi"
                  ],
                  "sampleAnswer": "Babak Masalah dibuat agak dingin dan pucat (Temperature negatif sekitar -15, Saturation diturunkan ke 75–80%, Contrast tegas), sedangkan Babak Solusi dibuat hangat dan optimistis (Temperature positif sekitar +10 s.d. +15, Saturation dinaikkan ke 105–110%, Exposure sedikit cerah)."
            }
      ]
},
    "s2-06": {
      "id": "s2-06",
      "subject": "Editing Audio & Video • Semester 2 M06",
      "title": "Pra-Produksi Short Movie 3 Menit: Struktur 3 Babak, Floor Plan & 180-Degree Rule",
      "mcq": [
            {
                  "id": "q1",
                  "question": "Apa akibat visual yang terjadi di layar jika kameramen melanggar aturan '180-Degree Rule' saat merekam dialog dua orang?",
                  "options": [
                        "Gambar menjadi hitam putih",
                        "Arah pandang kedua tokoh terlihat tertukar/menghadap arah yang sama sehingga membingungkan penonton",
                        "Suara dialog menjadi lebih pelan",
                        "Durasi film menjadi lebih cepat"
                  ],
                  "answer": 1,
                  "explanation": "Menyeberangi garis imajiner 180° membalik posisi kiri-kanan aktor di layar sehingga seolah keduanya tidak saling bertatapan."
            },
            {
                  "id": "q2",
                  "question": "Dalam strategi 'Coverage' syuting film pendek, urutan pengambilan shot yang paling efisien di satu lokasi adalah...",
                  "options": [
                        "Close-Up dulu baru bingung mencari lokasi Wide",
                        "Master Shot (Wide keseluruhan adegan) → Medium / Over-the-Shoulder (OTS) A & B → Close-Up & Insert Shot",
                        "Hanya memakai 1 sudut statis dari awal sampai akhir film",
                        "Langsung merekam Credit Title terlebih dahulu"
                  ],
                  "answer": 1,
                  "explanation": "Master Shot mengunci kontinuitas ruang dan blocking seluruh adegan terlebih dahulu, baru diperdalam dengan OTS, Close-Up, dan Insert Shot."
            },
            {
                  "id": "q3",
                  "question": "Dalam patokan standar naskah film pendek, proporsi durasi ideal Struktur 3 Babak untuk Short Movie 3 menit (180 detik) adalah...",
                  "options": [
                        "Setup 150 detik – Konflik 20 detik – Resolusi 10 detik",
                        "Setup ±45 detik – Konflik/Eskalasi ±90 detik – Klimaks & Resolusi ±45 detik",
                        "Intro Credit 90 detik – Cerita 30 detik – Bloopers 60 detik",
                        "Seluruh 3 menit hanya berisi pembukaan tanpa konflik"
                  ],
                  "answer": 1,
                  "explanation": "Pembagian 25% Setup, 50% Konflik, dan 25% Klimaks/Resolusi menjaga cerita 3 menit terasa padat dan utuh."
            }
      ],
      "essay": [
            {
                  "id": "e1",
                  "question": "Mengapa kelompok film pendek SMK disarankan membatasi cerita ke maksimal 2–3 tokoh dan 2 lokasi di area sekolah saja?",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "fokus",
                        "kualitas",
                        "waktu",
                        "cahaya",
                        "akting",
                        "editing",
                        "realistis",
                        "3 menit"
                  ],
                  "sampleAnswer": "Karena durasi film hanya 3 menit dan waktu syuting 2 pertemuan; membatasi tokoh dan lokasi memungkinkan kru fokus pada kualitas sinematografi, pencahayaan, akting natural, dan audio jernih alih-alih habis waktu berpindah lokasi."
            },
            {
                  "id": "e2",
                  "question": "Apa fungsi kegiatan 'Table Read' (latihan baca naskah dengan stopwatch) sebelum hari syuting tiba?",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "durasi",
                        "dialog",
                        "kaku",
                        "natural",
                        "revisi",
                        "tempo",
                        "akting"
                  ],
                  "sampleAnswer": "Table Read membantu mengecek apakah dialog terasa natural diucapkan (tidak kaku seperti buku), mengukur estimasi durasi agar pas 3 menit, dan menyamakan emosi antar-pemain sebelum kamera menyala."
            }
      ]
},
    "s2-07": {
      "id": "s2-07",
      "subject": "Editing Audio & Video • Semester 2 M07",
      "title": "Shooting Short Movie Hari 1: Master Shot, Dialog OTS & 180-Degree Rule",
      "mcq": [
            {
                  "id": "q1",
                  "question": "Apa yang dimaksud dengan 'Circle Take' dalam catatan produksi film di lapangan?",
                  "options": [
                        "Kamera berputar 360 derajat mengelilingi aktor",
                        "Nomor take terbaik yang dilingkari oleh Script/Continuity Keeper untuk diprioritaskan oleh editor",
                        "Take yang gagal karena salah dialog",
                        "Adegan yang diambil di lapangan berbentuk lingkaran"
                  ],
                  "answer": 1,
                  "explanation": "Circle Take menandai rekaman terbaik langsung di set sehingga editor hemat waktu saat proses selects/assembly di Premiere Pro."
            },
            {
                  "id": "q2",
                  "question": "Mengapa tinggi kamera saat mengambil shot dialog OTS/MCU sebaiknya sejajar dengan ketinggian mata aktor (Eye-Level)?",
                  "options": [
                        "Agar aktor terlihat netral, setara, dan penonton merasa ikut berada di dalam percakapan",
                        "Supaya langit-langit kelas memenuhi separuh layar",
                        "Karena tripod tidak bisa dinaikkan",
                        "Agar latar belakang menjadi buram hitam"
                  ],
                  "answer": 0,
                  "explanation": "Eye-Level menciptakan kesan setara dan emosional natural (berbeda dengan low-angle untuk dominasi atau high-angle untuk kesan lemah)."
            },
            {
                  "id": "q3",
                  "question": "Jika dalam Master Shot Aktor A berdiri di sisi KIRI menghadap ke KANAN, maka saat kamera pindah ke Close-Up Aktor A ia harus tetap...",
                  "options": [
                        "Menghadap lurus ke lensa kamera",
                        "Menghadap ke arah KANAN layar dengan ruang pandang (Looking Room) di sebelah kanan",
                        "Menghadap ke arah KIRI layar",
                        "Membelakangi kamera"
                  ],
                  "answer": 1,
                  "explanation": "Menjaga konsistensi arah pandang (Eyeline Match) memastikan saat disambung dengan Close-Up Aktor B (menghadap kiri), keduanya tampak saling bertatapan."
            }
      ],
      "essay": [
            {
                  "id": "e1",
                  "question": "Mengapa Master Shot selalu direkam terlebih dahulu sebelum mengambil OTS dan Close-Up pada adegan dialog?",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "blocking",
                        "ruang",
                        "patokan",
                        "continuity",
                        "posisi",
                        "gerakan",
                        "utuh"
                  ],
                  "sampleAnswer": "Karena Master Shot menetapkan posisi ruang, arah pandang, dan seluruh gerakan aktor (blocking) dari awal sampai akhir adegan sehingga menjadi patokan Continuity bagi seluruh shot OTS dan Close-Up sesudahnya."
            },
            {
                  "id": "e2",
                  "question": "Bagaimana cara praktis Sound Recordist merekam dialog yang jelas di area sekolah bila hanya memiliki 2 HP (tanpa mic boom mahal)?",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "hp",
                        "kedua",
                        "dekat",
                        "luar frame",
                        "30",
                        "50",
                        "clap",
                        "sinkron"
                  ],
                  "sampleAnswer": "Gunakan HP kedua dalam mode Airplane/DND sebagai perekam suara eksternal yang dipegang atau diletakkan sedekat mungkin (30–50 cm) di luar frame kamera, lalu gunakan Slate Clap di awal take untuk disinkronkan dengan video di Premiere Pro."
            }
      ]
},
    "s2-08": {
      "id": "s2-08",
      "subject": "Editing Audio & Video • Semester 2 M08",
      "title": "Shooting Short Movie Hari 2: Klimaks, Close-Up Emosi, Insert Shot & Wild Foley",
      "mcq": [
            {
                  "id": "q1",
                  "question": "Apa fungsi paling berharga dari 'Insert Shot' (detail tangan, benda, jam) saat editor merakit film pendek di Premiere Pro?",
                  "options": [
                        "Sekadar memanjangkan durasi film yang terlalu pendek",
                        "Menjelaskan detail penting cerita sekaligus menutup potongan lompat (jump cut) antar-dialog secara halus",
                        "Menggantikan seluruh dialog aktor",
                        "Menghapus kebutuhan akan Color Grading"
                  ],
                  "answer": 1,
                  "explanation": "Insert Shot memperkaya visual storytelling sekaligus menjadi penyelamat editor untuk menutupi jump cut atau memadatkan pacing."
            },
            {
                  "id": "q2",
                  "question": "Rekaman efek suara langsung di lokasi syuting tanpa dialog (seperti langkah sepatu, pintu ditutup, kertas diremas) untuk melengkapi tata suara film disebut...",
                  "options": [
                        "Wild Foley / Wild Sound",
                        "Voice Over",
                        "Audio Ducking",
                        "Lower Third"
                  ],
                  "answer": 0,
                  "explanation": "Wild Foley / Wild Sound direkam bersih terpisah dari dialog agar editor mudah menumpuk dan mengatur volumenya di Track A3."
            },
            {
                  "id": "q3",
                  "question": "Mengapa sutradara film profesional selalu mengambil 'Reaction Shot' (Close-Up wajah tokoh yang sedang mendengarkan tanpa berbicara)?",
                  "options": [
                        "Agar aktor kedua ikut masuk kamera saja",
                        "Untuk memperlihatkan dampak emosional dialog pada pendengar dan memungkinkan teknik L-Cut yang kuat di editing",
                        "Supaya tidak perlu merekam suara",
                        "Untuk menghemat ruang memori"
                  ],
                  "answer": 1,
                  "explanation": "Menampilkan wajah pendengar saat tokoh lain masih berbicara (L-Cut) adalah kunci membuat adegan film terasa sinematik dan emosional."
            }
      ],
      "essay": [
            {
                  "id": "e1",
                  "question": "Berikan 4 contoh rekaman Wild Foley sederhana di lingkungan sekolah yang bisa meningkatkan realisme Short Movie kelompokmu!",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "langkah",
                        "pintu",
                        "kursi",
                        "kertas",
                        "tas",
                        "bel",
                        "ketukan",
                        "ritsleting",
                        "meja"
                  ],
                  "sampleAnswer": "1) Langkah sepatu di lantai koridor; 2) Suara gagang & daun pintu kelas dibuka/ditutup; 3) Bunyi kursi digeser atau tas dibuka; 4) Suara halaman buku dibalik atau pena mengetuk meja."
            },
            {
                  "id": "e2",
                  "question": "Apa yang dimaksud dengan 'Picture Wrap' dan 2 hal apa yang wajib diperiksa kru sebelum membubarkan lokasi syuting Hari 2?",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "selesai",
                        "shot list",
                        "pickup",
                        "room tone",
                        "backup",
                        "file",
                        "foley"
                  ],
                  "sampleAnswer": "Picture Wrap adalah tanda seluruh pengambilan gambar selesai. Sebelum membubarkan set, kru wajib mengecek: (1) seluruh baris Shot List & Insert Shot/Pickup sudah tercentang plus Room Tone/Foley sudah terekam, dan (2) semua file sudah di-backup aman ke folder koordinator."
            }
      ]
},
    "s2-09": {
      "id": "s2-09",
      "subject": "Editing Audio & Video • Semester 2 M09",
      "title": "Lab Film 1: Sync Audio Clap, Assembly Cut 3 Menit & Teknik J-Cut / L-Cut",
      "mcq": [
            {
                  "id": "q1",
                  "question": "Apa ciri khas teknik penyuntingan 'J-Cut' pada Timeline Premiere Pro?",
                  "options": [
                        "Audio adegan berikutnya masuk lebih dulu sebelum gambarnya berpindah (berbentuk seperti huruf J)",
                        "Gambar berpindah lebih dulu sementara suara sebelumnya berhenti total",
                        "Video diputar terbalik ke belakang",
                        "Menambahkan huruf J di tengah layar"
                  ],
                  "answer": 0,
                  "explanation": "J-Cut (audio pre-lap) menarik penonton masuk ke adegan berikutnya secara halus sebelum mata melihat pergantian gambar."
            },
            {
                  "id": "q2",
                  "question": "Saat ingin menampilkan ekspresi wajah tokoh yang sedang mendengarkan (Reaction Shot) sementara suara tokoh pertama masih terus berbicara, teknik yang tepat adalah...",
                  "options": [
                        "L-Cut",
                        "Jump Cut",
                        "Freeze Frame",
                        "Ultra Key"
                  ],
                  "answer": 0,
                  "explanation": "L-Cut membiarkan audio klip sebelumnya memanjang ke bawah klip gambar berikutnya (membentuk huruf L di Timeline)."
            },
            {
                  "id": "q3",
                  "question": "Shortcut keyboard di Premiere Pro untuk menggeser tepi klip audio SAJA tanpa ikut menggeser klip videonya yang ter-link (untuk membuat J/L-Cut) adalah...",
                  "options": [
                        "Tahan tombol Alt sambil klik-geser ujung klip audio",
                        "Tekan Ctrl + M",
                        "Tekan tombol Q dua kali",
                        "Tekan Delete"
                  ],
                  "answer": 0,
                  "explanation": "Menahan tombol Alt (Option di Mac) memilih/menggeser bagian audio atau video secara independen tanpa perlu memutus Link."
            }
      ],
      "essay": [
            {
                  "id": "e1",
                  "question": "Jelaskan mengapa prinsip 'Cutting on Action' (memotong tepat di tengah gerakan) membuat perpindahan kamera terasa mulus bagi penonton!",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "mata",
                        "fokus",
                        "gerakan",
                        "aksi",
                        "halus",
                        "tidak terasa",
                        "kaku"
                  ],
                  "sampleAnswer": "Karena perhatian mata penonton sedang mengikuti arah gerakan subjek (misal tangan membuka pintu atau kepala menoleh), sehingga perpindahan dari Wide/Medium ke Close-Up di tengah gerakan terasa alami dan tidak mengagetkan."
            },
            {
                  "id": "e2",
                  "question": "Tuliskan langkah menyinkronkan rekaman audio HP kedua dengan video kamera utama di Premiere Pro!",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "v1",
                        "a2",
                        "blok",
                        "klik kanan",
                        "synchronize",
                        "audio",
                        "clap",
                        "mute",
                        "link"
                  ],
                  "sampleAnswer": "Taruh video di V1/A1 dan audio eksternal di A2, blok kedua klip lalu klik kanan > Synchronize > Audio (atau sejajarkan puncak gelombang Clap), kemudian matikan/hapus audio bawaan kamera dan gabungkan (Ctrl+L) video dengan audio bersihnya."
            }
      ]
},
    "s2-10": {
      "id": "s2-10",
      "subject": "Editing Audio & Video • Semester 2 M10",
      "title": "Lab Film 2: Sound Design Film Pendek (Dialog, Foley, Ambience & Emotional Scoring)",
      "mcq": [
            {
                  "id": "q1",
                  "question": "Apa fungsi memasang transisi audio 'Constant Power' (Ctrl + Shift + D) berdurasi pendek di sambungan antar-klip dialog?",
                  "options": [
                        "Mempercepat kecepatan bicara aktor",
                        "Menghilangkan bunyi 'klik/pop' kasar dan menghaluskan perpindahan potongan audio",
                        "Mengubah suara menjadi stereo 3D",
                        "Menghapus suara musik di Track A5"
                  ],
                  "answer": 1,
                  "explanation": "Constant Power menciptakan crossfade lembut di antara dua potongan audio sehingga perubahan suara ruangan tidak terasa menyentak."
            },
            {
                  "id": "q2",
                  "question": "Mengapa musik latar (Scoring) dalam Short Movie 3 menit TIDAK disarankan diputar penuh dengan volume sama dari detik 00:00 sampai 03:00?",
                  "options": [
                        "Karena Premiere Pro membatasi durasi musik 1 menit",
                        "Musik non-stop yang datar membuat emosi penonton mati rasa; dinamika masuk-keluar musik dan momen hening justru mempertajam ketegangan cerita",
                        "Karena ukuran file MP3 terlalu besar",
                        "Supaya dialog tidak perlu direkam"
                  ],
                  "answer": 1,
                  "explanation": "Scoring film bertugas mengarahkan emosi: jeda tanpa musik (hanya ambience/foley) membuat momen saat musik masuk terasa jauh lebih kuat."
            },
            {
                  "id": "q3",
                  "question": "Mengapa dialog Aktor A dan Aktor B sering dipisah ke dua track berbeda (A1 dan A2) pada editing film pendek?",
                  "options": [
                        "Supaya memudahkan penyesuaian volume (Gain), EQ, dan DeNoise masing-masing aktor secara terpisah serta memudahkan tumpang-tindih J/L-Cut",
                        "Agar Timeline terlihat lebih ramai",
                        "Karena Track A1 hanya muat 10 klip",
                        "Untuk mematikan suara Aktor B"
                  ],
                  "answer": 0,
                  "explanation": "Setiap aktor punya karakter suara dan jarak mic berbeda; memisah A1 dan A2 membuat mixing dan crossfade J/L-Cut jauh lebih rapi."
            }
      ],
      "essay": [
            {
                  "id": "e1",
                  "question": "Sebutkan susunan 5 lapisan audio standar film pendek (A1 sampai A5) beserta fungsi utamanya!",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "a1",
                        "a2",
                        "dialog",
                        "a3",
                        "foley",
                        "a4",
                        "ambience",
                        "room tone",
                        "a5",
                        "musik",
                        "scoring"
                  ],
                  "sampleAnswer": "A1–A2: Dialog Aktor (utama, -6 dB); A3: Foley & SFX aksi (langkah, pintu, -14 dB); A4: Room Tone & Ambience suasana ruangan (-26 dB); A5: Musik Scoring pengatur kurva emosi (-24 dB saat dialog)."
            },
            {
                  "id": "e2",
                  "question": "Kapan momen paling tepat menggunakan 'Silence Moment' (keheningan tanpa musik) dalam sebuah Short Movie 3 menit?",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "klimaks",
                        "konflik",
                        "tegang",
                        "kejutan",
                        "sebelum",
                        "dialog",
                        "penting"
                  ],
                  "sampleAnswer": "Tepat sebelum atau saat momen konflik/klimaks paling menegangkan atau kalimat kunci diucapkan — mematikan musik secara tiba-tiba membuat seluruh fokus penonton tertuju pada ekspresi dan dialog tokoh."
            }
      ]
},
    "s2-11": {
      "id": "s2-11",
      "subject": "Editing Audio & Video • Semester 2 M11",
      "title": "PROYEK SAS: Cinematic Color Grading (Lumetri Scopes), Credits & Master Short Movie 3 Menit",
      "mcq": [
            {
                  "id": "q1",
                  "question": "Panel grafik di Adobe Premiere Pro yang digunakan editor untuk mengukur kecerahan (0–100 IRE) dan keseimbangan warna kulit secara objektif (tidak hanya menebak lewat layar monitor) adalah...",
                  "options": [
                        "Lumetri Scopes (Waveform & Vectorscope)",
                        "Project Panel",
                        "Marker Panel",
                        "History Panel"
                  ],
                  "answer": 0,
                  "explanation": "Layar monitor lab berbeda-beda kecerahannya; Lumetri Scopes memberi data matematis pasti untuk kecerahan (Waveform) dan warna kulit (Vectorscope)."
            },
            {
                  "id": "q2",
                  "question": "Fitur pada panel Lumetri Color yang memungkinkan editor melihat dua klip dari adegan yang sama secara berdampingan untuk melakukan Shot Matching adalah...",
                  "options": [
                        "Comparison View",
                        "Razor View",
                        "Safe Margins",
                        "Audio Gain"
                  ],
                  "answer": 0,
                  "explanation": "Comparison View membelah layar Program Monitor menjadi Reference Shot (kiri) dan Current Shot (kanan) agar pencocokan warna presisi."
            },
            {
                  "id": "q3",
                  "question": "Cara tercepat membuat daftar nama kru (End Credits) bergulir halus dari bawah ke atas layar di Essential Graphics Premiere Pro adalah...",
                  "options": [
                        "Membuat 50 keyframe Position satu per satu secara manual",
                        "Mengetik seluruh kredit dalam 1 teks box lalu mencentang opsi 'Roll' di pengaturan Responsive Design / Essential Graphics",
                        "Memasang efek Ultra Key pada teks",
                        "Mengubah Frame Rate menjadi 5 fps"
                  ],
                  "answer": 1,
                  "explanation": "Opsi 'Roll' di Essential Graphics secara otomatis menggulir teks kredit dari bawah ke atas sesuai durasi klip grafis di Timeline."
            }
      ],
      "essay": [
            {
                  "id": "e1",
                  "question": "Mengapa seorang editor film tidak boleh hanya mengandalkan mata telanjang pada layar monitor saat melakukan Shot Matching dan Color Grading?",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "monitor",
                        "beda",
                        "kalibrasi",
                        "scopes",
                        "waveform",
                        "vectorscope",
                        "objektif",
                        "terang"
                  ],
                  "sampleAnswer": "Karena setiap layar monitor/HP memiliki tingkat kecerahan dan kontras berbeda; menggunakan Lumetri Scopes (Waveform & Vectorscope) memastikan eksposur tidak over-exposed dan warna kulit akurat secara objektif di semua layar."
            },
            {
                  "id": "e2",
                  "question": "Sebutkan 4 elemen penting yang wajib muncul pada Opening Title & Rolling End Credits sebuah Short Movie SMK!",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "judul",
                        "sutradara",
                        "dop",
                        "sound",
                        "editor",
                        "pemeran",
                        "cast",
                        "smk",
                        "terima kasih"
                  ],
                  "sampleAnswer": "1) Judul Film & Nama Produksi Kelas di Opening; 2) Daftar Pemeran (Cast); 3) Daftar Kru Inti (Sutradara, DOP, Sound Recordist, Continuity, Editor); 4) Ucapan Terima Kasih (SMK Bina Bangsa & pihak yang membantu)."
            }
      ]
},
    "s3-01": {
      "id": "s3-01",
      "subject": "Editing Audio & Video • Semester 3 M01",
      "title": "Bedah TVC Komersial (Mitsubishi–Susu Kido) & Shooting Hero Product Tabletop/Outdoor",
      "mcq": [
            {
                  "id": "q1",
                  "question": "Mengapa adegan tuang minuman, buka kemasan, atau gerakan produk pada TVC komersial direkam dengan Frame Rate 60 fps (bukan 24/30 fps)?",
                  "options": [
                        "Agar video bisa diperlambat menjadi slow motion mulus di sequence 24/30 fps tanpa patah-patah",
                        "Supaya ukuran file menjadi lebih kecil",
                        "Agar kamera otomatis menambahkan teks harga",
                        "Karena 60 fps membuat gambar menjadi hitam putih"
                  ],
                  "answer": 0,
                  "explanation": "60 fps menangkap dua kali lipat jumlah gambar per detik sehingga saat diperlambat 40–50% di timeline 24/30 fps gerakannya tetap halus."
            },
            {
                  "id": "q2",
                  "question": "Fungsi meletakkan papan karton putih (Bounce Card) di dekat sisi depan kemasan produk saat cahaya datang dari jendela samping adalah...",
                  "options": [
                        "Menghalangi seluruh cahaya",
                        "Memantulkan cahaya lembut agar label merek dan sisi bayangan kemasan terlihat terang & bersih",
                        "Mengganti warna latar menjadi merah",
                        "Sebagai penyangga tripod"
                  ],
                  "answer": 1,
                  "explanation": "Bounce Card bertindak sebagai fill light gratis yang mengisi bayangan gelap di sisi kemasan produk."
            },
            {
                  "id": "q3",
                  "question": "Dalam iklan digital/TVC modern berdurasi 30 detik, bagian terpenting untuk mencegah penonton menekan tombol skip adalah...",
                  "options": [
                        "End Credit 10 detik",
                        "Hook 3 detik pertama yang langsung mencuri perhatian visual atau masalah nyata",
                        "Logo pembuka diam 8 detik",
                        "Daftar nama kameramen di awal"
                  ],
                  "answer": 1,
                  "explanation": "Hook 3 detik pertama menentukan apakah audiens bertahan menonton pesan produk hingga Packshot penutup."
            }
      ],
      "essay": [
            {
                  "id": "e1",
                  "question": "Jelaskan 2 prinsip pencahayaan produk agar kemasan terlihat mewah meski hanya syuting di dekat jendela kelas!",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "jendela",
                        "samping",
                        "belakang",
                        "rim",
                        "karton",
                        "bounce",
                        "reflektor",
                        "label",
                        "bokeh"
                  ],
                  "sampleAnswer": "1) Arahkan cahaya jendela dari samping/agak belakang (side/back light) untuk menciptakan tepi kilau/dimensi, lalu pantulkan cahaya ke label depan pakai karton putih (bounce card); 2) Jauhkan produk dari dinding belakang agar latar terlihat bersih dan lembut (bokeh)."
            },
            {
                  "id": "e2",
                  "question": "Apa itu USP (Unique Selling Point) dalam sebuah Creative Brief iklan komersial?",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "keunggulan",
                        "utama",
                        "beda",
                        "produk",
                        "satu",
                        "pesan",
                        "alasan"
                  ],
                  "sampleAnswer": "USP adalah satu keunggulan utama yang membedakan produk dari pesaing dan menjadi fokus pesan utama seluruh visual TVC."
            }
      ]
},
    "s3-02": {
      "id": "s3-02",
      "subject": "Editing Audio & Video • Semester 3 M02",
      "title": "Shooting TVC Hari 2: Lifestyle Talent (60fps), Match-Action & Packshot Penutup",
      "mcq": [
            {
                  "id": "q1",
                  "question": "Apa arti aturan 'Label Out' saat mengarahkan talent memegang produk pada syuting iklan komersial?",
                  "options": [
                        "Melepas stiker label dari kemasan",
                        "Memastikan logo/label merek selalu menghadap jelas ke kamera dan tidak tertutup jari talent",
                        "Membuang kemasan ke luar frame",
                        "Memperbesar teks di layar"
                  ],
                  "answer": 1,
                  "explanation": "Dalam iklan komersial, klien membayar agar mereknya mudah dikenali; Label Out memastikan identitas produk selalu jelas di setiap shot."
            },
            {
                  "id": "q2",
                  "question": "Mengapa Packshot akhir TVC sebaiknya menyisakan ruang kosong (negative space) dan menempatkan produk di area tengah (Center-Safe)?",
                  "options": [
                        "Agar video mudah diletakkan tagline/logo dan tetap utuh saat di-reframe ke format vertikal 9:16 (Reels/TikTok)",
                        "Supaya produk terlihat kecil sekali",
                        "Karena lensa tidak bisa zoom",
                        "Agar background kosong semua"
                  ],
                  "answer": 0,
                  "explanation": "Center-Safe memastikan produk tidak terpotong di kiri-kanan ketika video 16:9 dikonversi ke 9:16 vertikal."
            },
            {
                  "id": "q3",
                  "question": "Mengapa arah gerakan kamera pada dua klip yang ingin disambung cepat (Match Motion) harus seragam?",
                  "options": [
                        "Agar transisi Speed Ramp terasa menyatu seperti satu gerakan berkelanjutan tanpa terasa menabrak",
                        "Agar ukuran file sama",
                        "Supaya kamera tidak panas",
                        "Untuk menghilangkan suara"
                  ],
                  "answer": 0,
                  "explanation": "Keselarasan arah gerak (kiri→kanan atau push-in→push-in) membuat mata mengalir mulus melintasi sambungan cut."
            }
      ],
      "essay": [
            {
                  "id": "e1",
                  "question": "Sebutkan 2 cara merencanakan In-Camera Transition saat syuting agar memudahkan editor di Premiere Pro!",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "arah",
                        "gerak",
                        "swipe",
                        "push",
                        "match",
                        "aksi",
                        "object",
                        "wipe"
                  ],
                  "sampleAnswer": "1) Direction Match: mengakhiri klip A dengan gerak push-in/pan ke kanan lalu membuka klip B dengan gerak arah yang sama; 2) Object Wipe: melewatkan benda gelap/tangan menutupi penuh lensa di akhir klip A dan membukanya di awal klip B."
            },
            {
                  "id": "e2",
                  "question": "Apa bedanya peran Packshot akhir pada TVC Komersial dengan layar Slogan CTA pada ILM?",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "produk",
                        "merek",
                        "tagline",
                        "beli",
                        "komersial",
                        "sosial",
                        "edukasi"
                  ],
                  "sampleAnswer": "Packshot pada TVC menampilkan bentuk fisik produk dan merek secara visual bersih/menggugah bersama tagline komersial, sedangkan layar CTA pada ILM berfokus pada ajakan perubahan sikap/perilaku sosial."
            }
      ]
},
    "s3-03": {
      "id": "s3-03",
      "subject": "Editing Audio & Video • Semester 3 M03",
      "title": "Lab TVC 1: Commercial Pacing, Speed Ramping (Time Remapping) & Beat-Sync",
      "mcq": [
            {
                  "id": "q1",
                  "question": "Shortcut keyboard untuk menambahkan penanda ketukan musik (Marker) secara cepat saat lagu sedang diputar di Timeline Premiere Pro adalah...",
                  "options": [
                        "Tombol M",
                        "Tombol Q",
                        "Tombol G",
                        "Tombol T"
                  ],
                  "answer": 0,
                  "explanation": "Menekan tombol M saat Playhead berjalan menaruh Marker langsung pada Timeline untuk menandai hentakan beat."
            },
            {
                  "id": "q2",
                  "question": "Bagaimana cara mengubah perubahan kecepatan Time Remapping yang awalnya patah kaku (sudut 90°) menjadi Speed Ramp yang halus?",
                  "options": [
                        "Memisahkan/menarik kedua sisi titik keyframe putih menjadi lereng melengkung (Bezier handle)",
                        "Menghapus audionya",
                        "Menambahkan efek DeNoise",
                        "Mengganti warna track menjadi merah"
                  ],
                  "answer": 0,
                  "explanation": "Membelah handle keyframe Time Remapping menciptakan kurva akselerasi/deselerasi mulus antara kecepatan tinggi dan slow motion."
            },
            {
                  "id": "q3",
                  "question": "Mode Time Interpolation yang menghasilkan gerakan slow motion paling halus dengan menghitung interpolasi piksel antar-frame di Premiere Pro adalah...",
                  "options": [
                        "Frame Sampling",
                        "Optical Flow",
                        "Ultra Key",
                        "Constant Power"
                  ],
                  "answer": 1,
                  "explanation": "Optical Flow menganalisis pergerakan piksel untuk menyisipkan frame baru saat video diperlambat ekstrem."
            }
      ],
      "essay": [
            {
                  "id": "e1",
                  "question": "Jelaskan alur membuat Speed Ramp (cepat 300% lalu melambat 50%) pada klip 60fps di Premiere Pro!",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "fx",
                        "time remapping",
                        "speed",
                        "ctrl",
                        "keyframe",
                        "tarik",
                        "kurva",
                        "ramp"
                  ],
                  "sampleAnswer": "Klik kanan lencana fx pada klip > Time Remapping > Speed, tahan Ctrl dan klik garis putih untuk menaruh titik batas, naikkan segmen transisi ke 300% dan turunkan segmen hero ke 50%, lalu tarik belahan titik keyframe agar menjadi lereng kurva mulus."
            },
            {
                  "id": "e2",
                  "question": "Mengapa pacing potongan gambar iklan komersial (TVC) jauh lebih cepat dibanding film pendek drama?",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "durasi",
                        "singkat",
                        "perhatian",
                        "energi",
                        "30",
                        "45",
                        "beat"
                  ],
                  "sampleAnswer": "Karena durasi TVC sangat singkat (30–45 detik) sehingga perlu energi tinggi, ritme cepat sinkron beat, dan visual padat untuk menjaga perhatian audiens hingga pesan produk tersampaikan."
            }
      ]
},
    "s3-04": {
      "id": "s3-04",
      "subject": "Editing Audio & Video • Semester 3 M04",
      "title": "Lab TVC 2: Commercial Sound Design (Sensory Foley, Whoosh) & Motion Packshot",
      "mcq": [
            {
                  "id": "q1",
                  "question": "Di titik manakah puncak gelombang (peak) efek suara 'Whoosh' harus ditempatkan saat menyertai efek Speed Ramp?",
                  "options": [
                        "Di tengah gerakan paling lambat",
                        "Tepat di puncak kecepatan tertinggi / titik sambungan perpindahan klip",
                        "Di 5 detik setelah video selesai",
                        "Di awal logo sebelum klip bergerak"
                  ],
                  "answer": 1,
                  "explanation": "Menyelaraskan puncak Whoosh pada puncak kecepatan/potongan memperkuat ilusi energi gerak di mata penonton."
            },
            {
                  "id": "q2",
                  "question": "Suara es berdenting, desis botol dibuka, atau kerenyahan gigitan pada iklan F&B disebut...",
                  "options": [
                        "Sensory Foley / SFX",
                        "Room Tone",
                        "Running Text",
                        "White Balance"
                  ],
                  "answer": 0,
                  "explanation": "Sensory Foley merangsang indra perasa/penciuman audiens melalui detail suara produk."
            },
            {
                  "id": "q3",
                  "question": "Prinsip penulisan Tagline yang efektif pada layar Packshot akhir TVC adalah...",
                  "options": [
                        "Satu paragraf panjang berisi 50 kata",
                        "Singkat, tajam (maksimal 5–7 kata), kontras tinggi, dan mudah diingat dalam 4 detik",
                        "Ditulis miring kecil di sudut layar",
                        "Menggunakan 5 jenis font berbeda"
                  ],
                  "answer": 1,
                  "explanation": "Packshot hanya tampil 4–6 detik sehingga tagline harus bisa ditangkap seketika dalam sekali pandang."
            }
      ],
      "essay": [
            {
                  "id": "e1",
                  "question": "Mengapa efek suara 'Riser' (bunyi menanjak) sangat efektif diletakkan 2 detik sebelum Packshot penutup muncul?",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "antisipasi",
                        "klimaks",
                        "perhatian",
                        "merek",
                        "puncak",
                        "transisi"
                  ],
                  "sampleAnswer": "Riser membangun antisipasi dan ketegangan naik sehingga saat layar berubah ke Packshot akhir yang tegas, kemunculan merek dan tagline terasa klimaks dan berkesan."
            },
            {
                  "id": "e2",
                  "question": "Berikan 3 contoh Sensory Foley yang relevan untuk iklan minuman dingin atau makanan ringan!",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "es",
                        "tuang",
                        "desis",
                        "buka",
                        "renyah",
                        "crunch",
                        "tutup",
                        "sedot"
                  ],
                  "sampleAnswer": "1) Bunyi tutup botol/kaleng dibuka ('psshh'); 2) Suara cairan dituang mengenai es batu; 3) Suara renyah ('crunch') saat produk digigit."
            }
      ]
},
    "s3-05": {
      "id": "s3-05",
      "subject": "Editing Audio & Video • Semester 3 M05",
      "title": "PROYEK STS SEM 3: Commercial Color Pop (HSL Secondary) & Multi-Aspect Delivery (16:9 + 9:16)",
      "mcq": [
            {
                  "id": "q1",
                  "question": "Tab pada Lumetri Color yang memungkinkan editor memilih dan meningkatkan saturasi HANYA pada warna kemasan produk tertentu tanpa mengubah warna kulit talent adalah...",
                  "options": [
                        "HSL Secondary",
                        "Vignette",
                        "Basic Exposure",
                        "Safe Margins"
                  ],
                  "answer": 0,
                  "explanation": "HSL Secondary mengisolasi rentang Hue, Saturation, dan Luminance tertentu untuk koreksi selektif."
            },
            {
                  "id": "q2",
                  "question": "Fitur cerdas bawaan Premiere Pro yang mengubah Sequence 16:9 menjadi format vertikal 9:16 (Reels/TikTok) sambil melacak posisi subjek secara otomatis adalah...",
                  "options": [
                        "Auto Reframe Sequence",
                        "Ultra Key",
                        "Audio Gain",
                        "Ripple Delete"
                  ],
                  "answer": 0,
                  "explanation": "Auto Reframe Sequence menganalisis gerakan subjek dan menempatkan keyframe posisi otomatis pada rasio aspek baru."
            },
            {
                  "id": "q3",
                  "question": "Berapakah resolusi Full HD standar untuk versi vertikal 9:16 (Reels/TikTok/Shorts)?",
                  "options": [
                        "1920 × 1080 px",
                        "1080 × 1920 px",
                        "1080 × 1080 px",
                        "720 × 480 px"
                  ],
                  "answer": 1,
                  "explanation": "Format vertikal 9:16 memiliki lebar 1080 piksel dan tinggi 1920 piksel."
            }
      ],
      "essay": [
            {
                  "id": "e1",
                  "question": "Mengapa setelah menjalankan Auto Reframe Sequence ke 9:16, editor tetap wajib mengecek ulang posisi teks & Packshot secara manual?",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "potong",
                        "teks",
                        "packshot",
                        "posisi",
                        "skala",
                        "aman",
                        "kiri",
                        "kanan"
                  ],
                  "sampleAnswer": "Karena Auto Reframe melacak gerakan video utama, sementara ukuran teks/logo yang semula pas di lebar 16:9 sering menjadi terlalu lebar dan berisiko terpotong di sisi kiri-kanan layar 9:16."
            },
            {
                  "id": "e2",
                  "question": "Apa nilai jual utama bagi seorang editor DKV yang mampu menyerahkan paket Multi-Aspect Delivery (16:9 + 9:16) kepada klien?",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "efisien",
                        "siap",
                        "youtube",
                        "reels",
                        "tiktok",
                        "klien",
                        "profesional"
                  ],
                  "sampleAnswer": "Klien langsung mendapat materi siap tayang di semua platform sekaligus (YouTube/TV layar lebar 16:9 dan Instagram Reels/TikTok/Shorts 9:16) dari satu kali produksi."
            }
      ]
},
    "s3-06": {
      "id": "s3-06",
      "subject": "Editing Audio & Video • Semester 3 M06",
      "title": "Konsep Mini Dokumenter, Teknik Wawancara 2 Kamera & Riset Narasumber",
      "mcq": [
            {
                  "id": "q1",
                  "question": "Mengapa wawancara dokumenter modern sering direkam memakai 2 kamera sekaligus (Cam A Medium Shot & Cam B Close-Up bersudut ±30°)?",
                  "options": [
                        "Agar saat editor memotong bagian kalimat yang bertele-tele, perpindahan dari Cam A ke Cam B menutup Jump Cut secara mulus",
                        "Supaya narasumber harus bicara dua kali",
                        "Agar ukuran file dua kali lipat lebih kecil",
                        "Untuk mengganti suara narasumber"
                  ],
                  "answer": 0,
                  "explanation": "Perbedaan ukuran shot dan sudut minimal 30° memungkinkan editor memadatkan wawancara secara tak terlihat tanpa Jump Cut."
            },
            {
                  "id": "q2",
                  "question": "Di manakah posisi duduk pewawancara yang benar saat syuting wawancara dokumenter gaya sinematik?",
                  "options": [
                        "Di belakang punggung narasumber",
                        "Tepat di samping lensa Cam A sehingga narasumber berbicara santai menghadap ke arah Looking Room (bukan menatap lurus ke lensa)",
                        "Di luar ruangan sambil berteriak",
                        "Duduk di samping narasumber di dalam frame"
                  ],
                  "answer": 1,
                  "explanation": "Menempatkan pewawancara di dekat lensa menciptakan sudut pandang alami (off-axis eye-line) yang terasa intim dan nyaman."
            },
            {
                  "id": "q3",
                  "question": "Contoh pertanyaan terbuka (open-ended) yang tepat untuk memancing cerita emosional narasumber dokumenter adalah...",
                  "options": [
                        "'Apakah Bapak suka bekerja di sini?'",
                        "'Bagaimana kisah perjuangan terberat yang pernah Ibu lalui saat pertama merintis usaha ini?'",
                        "'Sudah 5 tahun jualan ya Pak?'",
                        "'Ini buka jam 8 kan Bu?'"
                  ],
                  "answer": 1,
                  "explanation": "Pertanyaan 'Bagaimana' dan 'Mengapa' memancing narasi mendalam, sedangkan 'Apakah' hanya menghasilkan jawaban 'Ya/Tidak'."
            }
      ],
      "essay": [
            {
                  "id": "e1",
                  "question": "Mengapa sebelum wawancara dimulai kita meminta narasumber mengulang konteks pertanyaan di dalam jawabannya?",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "pewawancara",
                        "hilang",
                        "utuh",
                        "paham",
                        "tanpa",
                        "radio cut",
                        "konteks"
                  ],
                  "sampleAnswer": "Agar suara pewawancara bisa dipotong/dihilangkan di meja editing namun penonton tetap memahami konteks ceritanya dari kalimat utuh yang diucapkan narasumber."
            },
            {
                  "id": "e2",
                  "question": "Sebutkan 3 contoh B-Roll observasional yang wajib direkam untuk mendampingi wawancara seorang pemilik UMKM/pengrajin!",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "proses",
                        "tangan",
                        "kerja",
                        "persiapan",
                        "pelanggan",
                        "interaksi",
                        "lokasi",
                        "pagi"
                  ],
                  "sampleAnswer": "1) Detail tangan saat meracik/mengerjakan produk (ECU); 2) Suasana persiapan membuka usaha di pagi hari (WS); 3) Momen interaksi hangat narasumber melayani pelanggan atau tersenyum bekerja (CU)."
            }
      ]
},
    "s3-07": {
      "id": "s3-07",
      "subject": "Editing Audio & Video • Semester 3 M07",
      "title": "Shooting Dokumenter Hari 1: Wawancara 2 Kamera (A-Roll) & Audio Lav/Mic Bersih",
      "mcq": [
            {
                  "id": "q1",
                  "question": "Apa yang dimaksud dengan teknik 'Silent Nod' yang wajib dilakukan pewawancara dokumenter saat narasumber sedang menjawab?",
                  "options": [
                        "Menutup mata sambil tidur",
                        "Memberi respon ramah lewat senyuman & anggukan diam tanpa mengeluarkan gumaman suara yang bisa bocor ke rekaman",
                        "Menggelengkan kepala setiap kalimat",
                        "Menekan tombol pause saat narasumber berpikir"
                  ],
                  "answer": 1,
                  "explanation": "Gumaman pewawancara ('he-eh / iya') menempel di audio narasumber dan sulit dihapus saat editing."
            },
            {
                  "id": "q2",
                  "question": "Mengapa Cam A dan Cam B wajib diatur pada Frame Rate yang sama (misal sama-sama 30 fps) saat syuting wawancara Multicam?",
                  "options": [
                        "Agar sinkronisasi audio-video di Premiere Pro tidak bergeser/melenceng (audio drift) sepanjang durasi wawancara",
                        "Agar warna bajunya berubah",
                        "Supaya salah satu kamera mati otomatis",
                        "Karena 60 fps tidak bisa merekam suara"
                  ],
                  "answer": 0,
                  "explanation": "Frame rate seragam memastikan kedua angle kamera terkunci sinkron presisi dengan satu sumber audio master."
            },
            {
                  "id": "q3",
                  "question": "Catatan menit kutipan paling kuat dan emosional yang ditulis kru selama wawancara berlangsung disebut...",
                  "options": [
                        "Soundbite Log",
                        "Lower Third",
                        "Running Text",
                        "Color LUT"
                  ],
                  "answer": 0,
                  "explanation": "Soundbite Log mempercepat proses Paper Edit & Radio Cut di meja editing."
            }
      ],
      "essay": [
            {
                  "id": "e1",
                  "question": "Mengapa pewawancara dianjurkan memberi jeda 2 detik hening setelah narasumber selesai menjawab sebelum masuk ke pertanyaan berikutnya?",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "potong",
                        "napas",
                        "ekspresi",
                        "bersih",
                        "tumpang tindih",
                        "editor",
                        "jeda"
                  ],
                  "sampleAnswer": "Jeda 2 detik mencegah suara pertanyaan menabrak akhir kalimat narasumber, memberi ruang editor memotong bersih, dan sering memancing narasumber menambahkan cerita paling jujur dari hatinya."
            },
            {
                  "id": "e2",
                  "question": "Apa 3 hal wajib yang harus dicek pada Cam A dan Cam B sebelum memulai wawancara 2 kamera?",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "fps",
                        "30",
                        "16:9",
                        "ae/af",
                        "dnd",
                        "pesawat",
                        "clap",
                        "audio",
                        "baterai"
                  ],
                  "sampleAnswer": "1) Resolusi & Frame Rate seragam (1080p 30fps, 16:9); 2) AE/AF Lock + Mode Pesawat (DND) aktif di kedua perangkat; 3) Mic/audio perekam aktif + 1× Slate Clap terlihat di kedua kamera."
            }
      ]
},
    "s3-08": {
      "id": "s3-08",
      "subject": "Editing Audio & Video • Semester 3 M08",
      "title": "Shooting Dokumenter Hari 2: B-Roll Observasional, Detail Kerja & Establishing Shot",
      "mcq": [
            {
                  "id": "q1",
                  "question": "Apa yang dimaksud dengan pendekatan 'Fly on the Wall' saat mengambil B-Roll Mini Dokumenter?",
                  "options": [
                        "Menempelkan kamera di plafon tinggi",
                        "Mengamati dan merekam aktivitas nyata narasumber secara alami tanpa mengatur/menyuruh mereka berpose kaku ke kamera",
                        "Merekam serangga di taman sekolah",
                        "Hanya merekam dinding kosong"
                  ],
                  "answer": 1,
                  "explanation": "Pendekatan observasional 'lalat di dinding' menangkap momen autentik dan tulus yang menjadi jiwa utama film dokumenter."
            },
            {
                  "id": "q2",
                  "question": "Apa fungsi 'Natural Sound (Nat Sound)' seperti bunyi alat kerja, obrolan pasar, atau suasana pagi di pembuka Mini Dokumenter?",
                  "options": [
                        "Menarik penonton langsung masuk ke suasana nyata dunia narasumber sebelum wawancara dimulai",
                        "Menghapus suara narasumber",
                        "Menggantikan kebutuhan musik selamanya",
                        "Mempercepat waktu ekspor"
                  ],
                  "answer": 0,
                  "explanation": "Nat Sound menciptakan imersi dan keaslian ruang (authenticity) yang tidak bisa digantikan musik semata."
            },
            {
                  "id": "q3",
                  "question": "Cara terbaik memilih adegan B-Roll yang akan direkam pada Hari 2 dokumenter adalah...",
                  "options": [
                        "Merekam apa saja secara acak tanpa rencana",
                        "Menyesuaikan daftar B-Roll langsung dengan topik dan momen yang diceritakan narasumber di wawancara Hari 1",
                        "Meniru adegan film aksi",
                        "Menggunakan foto dari internet saja"
                  ],
                  "answer": 1,
                  "explanation": "B-Roll yang terikat pada cerita wawancara ('show what they say') membuat narasi dokumenter kohesif dan kuat."
            }
      ],
      "essay": [
            {
                  "id": "e1",
                  "question": "Mengapa seorang videografer dokumenter sebaiknya membiarkan subjek masuk dan keluar frame secara utuh saat merekam B-Roll?",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "aksi",
                        "utuh",
                        "potong",
                        "editor",
                        "natural",
                        "awal",
                        "akhir"
                  ],
                  "sampleAnswer": "Karena klip dengan awal-tengah-akhir aksi yang utuh memberi editor fleksibilitas penuh menentukan titik masuk dan keluar potongan secara natural."
            },
            {
                  "id": "e2",
                  "question": "Sebutkan 4 kategori shot B-Roll yang wajib ada dalam paket 10 klip Mini Dokumenter!",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "establishing",
                        "wide",
                        "proses",
                        "tangan",
                        "ecu",
                        "interaksi",
                        "ekspresi",
                        "detail"
                  ],
                  "sampleAnswer": "1) Establishing Shot lokasi (Wide); 2) Detail proses kerja tangan/alat (ECU); 3) Ekspresi fokus/senyum narasumber saat bekerja (CU); 4) Interaksi narasumber dengan pelanggan/lingkungan sekitar (MS)."
            }
      ]
},
    "s3-09": {
      "id": "s3-09",
      "subject": "Editing Audio & Video • Semester 3 M09",
      "title": "Lab Dokumenter 1: Paper Edit, Radio Cut Wawancara & Struktur Narasi 3–4 Menit",
      "mcq": [
            {
                  "id": "q1",
                  "question": "Apa yang dimaksud dengan 'Radio Cut' dalam alur kerja editing film dokumenter?",
                  "options": [
                        "Menambahkan suara siaran radio lama",
                        "Menyusun tulang punggung cerita dari potongan wawancara audio terlebih dahulu hingga ceritanya utuh kuat sebelum memoles visual B-Roll",
                        "Menghapus seluruh trek audio",
                        "Mengekspor file ke format MP3 saja"
                  ],
                  "answer": 1,
                  "explanation": "Jika cerita sudah menyentuh ketika hanya didengar seperti radio/podcast, maka fondasi dokumenter sudah kuat."
            },
            {
                  "id": "q2",
                  "question": "Mengapa editor dokumenter menyisipkan 'Breathing Room' (jeda 3–4 detik berisi B-Roll + Nat Sound tanpa suara wawancara)?",
                  "options": [
                        "Agar penonton punya ruang bernapas mencerna emosi cerita dan video tidak terasa seperti ceramah non-stop",
                        "Karena narasumber lupa bicara",
                        "Untuk menghemat daya monitor",
                        "Supaya durasi menjadi 10 menit"
                  ],
                  "answer": 0,
                  "explanation": "Breathing Room menciptakan tempo sinematik yang membuat momen wawancara berikutnya terasa lebih berbobot."
            },
            {
                  "id": "q3",
                  "question": "Cara utama menyembunyikan Jump Cut saat memangkas bagian tengah jawaban narasumber pada wawancara 1–2 kamera adalah...",
                  "options": [
                        "Menutup titik potongan dengan klip B-Roll observasional di Track V2 atau berpindah ke angle Cam B (Close-Up)",
                        "Membiarkan celah layar hitam 1 detik",
                        "Memasang efek Ultra Key",
                        "Mempercepat video 500%"
                  ],
                  "answer": 0,
                  "explanation": "Menutup potongan dengan B-Roll atau berpindah ke angle kamera kedua (30° berbeda) menghilangkan lompatan visual yang mengganggu."
            }
      ],
      "essay": [
            {
                  "id": "e1",
                  "question": "Apa fungsi 'Cold Open' (10–15 detik pembuka sebelum judul muncul) dalam sebuah Mini Dokumenter 3–4 menit?",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "penasaran",
                        "hook",
                        "kutipan",
                        "terkuat",
                        "perhatian",
                        "awal",
                        "judul"
                  ],
                  "sampleAnswer": "Cold Open mengambil 1 kutipan paling kuat/menggugah dipadu cuplikan visual terbaik di 10–15 detik pertama untuk langsung mengait rasa ingin tahu penonton sebelum judul dokumenter muncul."
            },
            {
                  "id": "e2",
                  "question": "Bagaimana cara menyaring wawancara mentah 15 menit menjadi Mini Dokumenter padat 3–4 menit secara efektif?",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "soundbite",
                        "paper edit",
                        "3 babak",
                        "pengulangan",
                        "buang",
                        "radio cut"
                  ],
                  "sampleAnswer": "Gunakan Soundbite Log untuk memilih 8–12 kutipan inti (Paper Edit), susun menjadi alur Hook–Perjuangan–Makna (Radio Cut), lalu pangkas pengulangan kalimat, jeda ragu, dan topik yang tidak mendukung pesan utama."
            }
      ]
},
    "s3-10": {
      "id": "s3-10",
      "subject": "Editing Audio & Video • Semester 3 M10",
      "title": "Lab Dokumenter 2: Multicam Angle Switch, Captions/Subtitle & Loudness -14 LUFS",
      "mcq": [
            {
                  "id": "q1",
                  "question": "Berapakah standar tingkat kekerasan audio rata-rata (Integrated Loudness) yang direkomendasikan untuk penayangan digital seperti YouTube & media sosial modern?",
                  "options": [
                        "-14 LUFS (dengan True Peak maksimal -1 dBTP)",
                        "0 LUFS",
                        "-45 LUFS",
                        "+12 LUFS"
                  ],
                  "answer": 0,
                  "explanation": "YouTube, Spotify, dan platform streaming modern menormalkan volume di kisaran -14 LUFS agar nyaman didengar di semua perangkat."
            },
            {
                  "id": "q2",
                  "question": "Dalam kaidah penulisan Subtitle / Captions profesional pada layar video, batas maksimal jumlah baris teks yang tampil bersamaan agar mudah dibaca adalah...",
                  "options": [
                        "1 sampai 2 baris per tampilan",
                        "5 sampai 6 baris memenuhi setengah layar",
                        "1 paragraf utuh tanpa jeda",
                        "Hanya 1 kata per 10 detik"
                  ],
                  "answer": 0,
                  "explanation": "Maksimal 2 baris (sekitar ≤42 karakter per baris) menjaga keterbacaan cepat tanpa menutupi wajah narasumber."
            },
            {
                  "id": "q3",
                  "question": "Pada mode Multi-Camera Monitor Premiere Pro, tombol keyboard angka yang dipakai untuk mengganti sudut Cam A dan Cam B secara langsung saat video diputar adalah...",
                  "options": [
                        "Tombol angka 1 dan 2",
                        "Tombol Q dan W",
                        "Tombol Ctrl + M",
                        "Tombol F9"
                  ],
                  "answer": 0,
                  "explanation": "Menekan angka 1, 2, 3, dst. saat playback pada mode Multicam langsung memotong dan memilih angle kamera secara real-time."
            }
      ],
      "essay": [
            {
                  "id": "e1",
                  "question": "Apa perbedaan antara 'Burn-in Captions' (tertanam permanen di gambar video) dengan file subtitle terpisah (.SRT)?",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "permanen",
                        "gambar",
                        "tidak bisa mati",
                        "srt",
                        "terpisah",
                        "youtube",
                        "nyala",
                        "mati"
                  ],
                  "sampleAnswer": "Burn-in Captions menyatu permanen ke dalam piksel video (selalu tampil di semua pemutar seperti Reels/TikTok), sedangkan .SRT adalah file teks terpisah yang bisa dinyalakan/dimatikan penonton (seperti tombol CC di YouTube)."
            },
            {
                  "id": "e2",
                  "question": "Mengapa memasang efek Hard Limiter (-1 dB) pada Master Audio Track berguna sebelum mengekspor Mini Dokumenter?",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "clipping",
                        "pecah",
                        "batas",
                        "0 db",
                        "aman",
                        "puncak",
                        "distorsi"
                  ],
                  "sampleAnswer": "Hard Limiter bertindak sebagai 'pagar pengaman' yang menahan seluruh lonjakan puncak suara agar tidak pernah menembus 0 dB sehingga mencegah suara pecah/distorsi."
            }
      ]
},
    "s3-11": {
      "id": "s3-11",
      "subject": "Editing Audio & Video • Semester 3 M11",
      "title": "PROYEK SAS SEM 3: Finishing Mini Dokumenter & Personal Editor Showreel (Portofolio UKK)",
      "mcq": [
            {
                  "id": "q1",
                  "question": "Aturan terpenting saat memilih urutan cuplikan karya pada sebuah Personal Editor Showreel berdurasi 30–45 detik adalah...",
                  "options": [
                        "Menaruh karya terjelek dulu baru yang bagus di akhir",
                        "Menaruh 3–5 detik cuplikan TERBAIK tepat di bagian pembuka dan hanya memasukkan shot berkualitas tinggi",
                        "Memasukkan seluruh video mentah 10 menit tanpa dipotong",
                        "Menghilangkan nama dan kontak pembuatnya"
                  ],
                  "answer": 1,
                  "explanation": "Rekruter atau klien sering menilai dalam 5 detik pertama; buka Showreel dengan visual terbaik dan jaga durasi padat 30–45 detik."
            },
            {
                  "id": "q2",
                  "question": "Mengapa penting menampilkan teks kecil label peran (misal 'Editor & Colorist' atau 'DOP') di sudut cuplikan karya kelompok pada Personal Showreel?",
                  "options": [
                        "Agar klien/rekruter mengetahui secara jujur kontribusi spesifik kita di dalam proyek tim tersebut",
                        "Agar layar penuh tulisan",
                        "Untuk menutupi gambar yang buram",
                        "Karena wajib menulis 100 kata per klip"
                  ],
                  "answer": 0,
                  "explanation": "Transparansi peran adalah etika profesional industri kreatif — rekruter ingin tahu bagian mana yang benar-benar kamu kerjakan."
            },
            {
                  "id": "q3",
                  "question": "Karakter Color Grading yang paling tepat untuk Mini Dokumenter profil UMKM/komunitas adalah...",
                  "options": [
                        "Warna natural, bersih, skin tone sehat dan autentik sehingga narasumber terasa dekat & jujur",
                        "Efek neon ungu-hijau ekstrem",
                        "Hitam putih berkedip strobo",
                        "Saturasi diturunkan ke 0% semua"
                  ],
                  "answer": 0,
                  "explanation": "Dokumenter menonjolkan kejujuran dan kedekatan manusia sehingga warna natural berimbang selalu menjadi pilihan paling kuat."
            }
      ],
      "essay": [
            {
                  "id": "e1",
                  "question": "Sebutkan 4 elemen wajib yang harus ada pada kartu penutup (Outro Card) sebuah Personal Editor Showreel siswa SMK DKV!",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "nama",
                        "peran",
                        "editor",
                        "email",
                        "instagram",
                        "kontak",
                        "portofolio",
                        "smk"
                  ],
                  "sampleAnswer": "1) Nama Lengkap; 2) Spesialisasi/Peran (misal Video Editor & Videographer — DKV SMK Bina Bangsa); 3) Email profesional / WhatsApp bisnis; 4) Link portofolio / akun Instagram / YouTube karya."
            },
            {
                  "id": "e2",
                  "question": "Bagaimana cara merangkum 4 proyek besar (ILM, Short Movie, TVC, Mini Dokumenter) ke dalam 1 Showreel 40 detik agar tetap terasa mengalir padu?",
                  "placeholder": "Tulis jawaban singkatmu di sini...",
                  "keywords": [
                        "beat",
                        "musik",
                        "terbaik",
                        "2",
                        "3 detik",
                        "warna",
                        "pacing",
                        "peran",
                        "kontras"
                  ],
                  "sampleAnswer": "Pilih hanya 2–3 detik momen visual paling kuat dari tiap proyek, susun mengikuti ritme satu musik energik (Beat-Sync), perhatikan kesinambungan arah gerak/energi antar-potongan, beri label peran rapi, dan tutup dengan kartu kontak bersih."
            }
      ]
}
    /* === END_SEM2_SEM3_QUIZ_BANK === */
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function readJson(key, fallback) {
    try {
      const raw = global.localStorage && global.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeJson(key, val) {
    try {
      global.localStorage && global.localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
  }

  function getSavedProfile() {
    return readJson(PROFILE_KEY, { name: "", className: "" });
  }

  function saveProfile(name, className) {
    writeJson(PROFILE_KEY, {
      name: String(name || "").trim().slice(0, 80),
      className: String(className || "").trim().slice(0, 40)
    });
  }

  function getSavedResults() {
    return readJson(RESULTS_KEY, {});
  }

  function getSavedScore(weekId) {
    const all = getSavedResults();
    return all && all[weekId] ? all[weekId] : null;
  }

  function saveResult(weekId, resultObj) {
    const all = getSavedResults();
    all[weekId] = resultObj;
    writeJson(RESULTS_KEY, all);
  }

  function evaluateEssay(text, keywords) {
    const clean = String(text || "").toLowerCase().trim();
    if (clean.length < 8) return { matched: false, hitCount: 0 };
    const list = Array.isArray(keywords) ? keywords : [];
    let hits = 0;
    list.forEach(kw => {
      if (clean.includes(String(kw).toLowerCase())) hits++;
    });
    return { matched: hits >= 1, hitCount: hits };
  }

  function gradeSubmission(weekId, mcqAnswers, essayAnswers, studentName, studentClass) {
    const quiz = QUIZ_BANK[weekId];
    if (!quiz) return null;

    let mcqCorrect = 0;
    const mcqDetail = quiz.mcq.map(q => {
      const picked = typeof mcqAnswers[q.id] === "number" ? mcqAnswers[q.id] : -1;
      const isCorrect = picked === q.answer;
      if (isCorrect) mcqCorrect++;
      return { id: q.id, picked, answer: q.answer, isCorrect };
    });

    let essayMatched = 0;
    const essayDetail = quiz.essay.map(q => {
      const text = String(essayAnswers[q.id] || "").trim();
      const ev = evaluateEssay(text, q.keywords);
      if (ev.matched) essayMatched++;
      return { id: q.id, text, matched: ev.matched };
    });

    // Bobot: 3 PG = 60 poin (20/soal), 2 Essay = 40 poin (20/soal jika relevan, 10 jika sudah diisi singkat)
    let score = mcqCorrect * 20;
    essayDetail.forEach(ed => {
      if (ed.matched) score += 20;
      else if (ed.text.length >= 6) score += 10;
    });

    return {
      weekId,
      studentName: String(studentName || "").trim(),
      studentClass: String(studentClass || "").trim(),
      mcqCorrect,
      mcqTotal: quiz.mcq.length,
      essayMatched,
      essayTotal: quiz.essay.length,
      score: Math.min(100, score),
      mcqDetail,
      essayDetail,
      submittedAt: new Date().toISOString()
    };
  }

  function injectStyles() {
    if (typeof document === "undefined" || document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      .bb-quiz-root {
        font-family: "Inter", "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif;
        background: linear-gradient(155deg, #ffffff 0%, #f8fafc 100%);
        border: 1.5px solid rgba(37, 99, 235, 0.22);
        border-radius: 22px;
        padding: 22px 22px 20px;
        color: #0f172a;
        box-shadow: 0 16px 42px rgba(15, 23, 42, 0.08);
        display: flex;
        flex-direction: column;
        gap: 14px;
        box-sizing: border-box;
        width: 100%;
      }
      .bb-quiz-root * { box-sizing: border-box; }
      .bb-quiz-head {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 12px;
        flex-wrap: wrap;
        border-bottom: 1px solid rgba(15, 23, 42, 0.08);
        padding-bottom: 12px;
      }
      .bb-quiz-eyebrow {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 0.68rem;
        font-weight: 800;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: #1d4ed8;
        background: #eff6ff;
        border: 1px solid rgba(37, 99, 235, 0.2);
        border-radius: 999px;
        padding: 4px 10px;
        margin-bottom: 6px;
      }
      .bb-quiz-title {
        margin: 0;
        font-size: 1.08rem;
        font-weight: 800;
        color: #0a0f1d;
        line-height: 1.3;
      }
      .bb-quiz-sub {
        margin: 4px 0 0;
        font-size: 0.78rem;
        color: #475569;
        line-height: 1.45;
      }
      .bb-quiz-scroll {
        display: flex;
        flex-direction: column;
        gap: 14px;
        max-height: calc(100dvh - 295px);
        overflow-y: auto;
        padding-right: 4px;
        overscroll-behavior-y: contain;
        -webkit-overflow-scrolling: touch;
      }
      .bb-quiz-identity {
        display: grid;
        grid-template-columns: 1.4fr 1fr;
        gap: 10px;
      }
      .bb-quiz-input,
      .bb-quiz-textarea {
        width: 100%;
        border: 1.25px solid #cbd5e1;
        border-radius: 12px;
        padding: 9px 12px;
        font-family: inherit;
        font-size: 0.82rem;
        color: #0f172a;
        background: #ffffff;
        transition: border-color 0.15s ease, box-shadow 0.15s ease;
      }
      .bb-quiz-input:focus,
      .bb-quiz-textarea:focus {
        outline: none;
        border-color: #2563eb;
        box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.14);
      }
      .bb-quiz-textarea {
        min-height: 64px;
        resize: vertical;
        line-height: 1.45;
      }
      .bb-quiz-section-tag {
        font-size: 0.7rem;
        font-weight: 800;
        letter-spacing: 0.05em;
        text-transform: uppercase;
        color: #334155;
        margin: 2px 0 -4px;
      }
      .bb-quiz-qcard {
        background: #ffffff;
        border: 1.25px solid #e2e8f0;
        border-radius: 15px;
        padding: 13px 14px;
        display: flex;
        flex-direction: column;
        gap: 9px;
      }
      .bb-quiz-qcard.is-missing {
        border-color: #ef4444;
        box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.12);
      }
      .bb-quiz-qtext {
        font-size: 0.84rem;
        font-weight: 700;
        color: #0f172a;
        line-height: 1.45;
      }
      .bb-quiz-qnum {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 22px;
        height: 22px;
        padding: 0 6px;
        border-radius: 7px;
        background: #0a0f1d;
        color: #ffffff;
        font-size: 0.7rem;
        font-weight: 800;
        margin-right: 6px;
        vertical-align: 1px;
      }
      .bb-quiz-options {
        display: flex;
        flex-direction: column;
        gap: 7px;
      }
      .bb-quiz-opt {
        display: flex;
        align-items: flex-start;
        gap: 9px;
        padding: 9px 11px;
        border-radius: 11px;
        border: 1.2px solid #e2e8f0;
        background: #f8fafc;
        cursor: pointer;
        font-size: 0.8rem;
        color: #1e293b;
        line-height: 1.4;
        transition: border-color 0.14s ease, background 0.14s ease;
      }
      .bb-quiz-opt:hover {
        border-color: #93c5fd;
        background: #eff6ff;
      }
      .bb-quiz-opt input[type="radio"] {
        margin-top: 2px;
        accent-color: #2563eb;
        flex-shrink: 0;
        width: 15px;
        height: 15px;
      }
      .bb-quiz-opt.is-correct {
        border-color: #10b981;
        background: #ecfdf5;
        color: #065f46;
        font-weight: 700;
      }
      .bb-quiz-opt.is-wrong {
        border-color: #ef4444;
        background: #fef2f2;
        color: #991b1b;
      }
      .bb-quiz-answer-box {
        margin-top: 2px;
        padding: 10px 12px;
        border-radius: 11px;
        border-left: 3.5px solid #059669;
        background: #ecfdf5;
        font-size: 0.78rem;
        color: #064e3b;
        line-height: 1.48;
      }
      .bb-quiz-answer-box.is-warn {
        border-left-color: #d97706;
        background: #fffbeb;
        color: #78350f;
      }
      .bb-quiz-answer-label {
        display: block;
        font-size: 0.7rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        margin-bottom: 3px;
      }
      .bb-quiz-summary {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        flex-wrap: wrap;
        padding: 13px 15px;
        border-radius: 14px;
        background: linear-gradient(135deg, #0a0f1d, #1e3a8a);
        color: #ffffff;
      }
      .bb-quiz-score-big {
        font-size: 1.35rem;
        font-weight: 800;
        font-variant-numeric: tabular-nums;
      }
      .bb-quiz-error {
        font-size: 0.78rem;
        font-weight: 600;
        color: #b91c1c;
        background: #fef2f2;
        border: 1px solid #fecaca;
        border-radius: 11px;
        padding: 9px 12px;
      }
      .bb-quiz-actions {
        display: flex;
        align-items: center;
        gap: 10px;
        flex-wrap: wrap;
        padding-top: 4px;
      }
      .bb-quiz-btn {
        appearance: none;
        border: 1.25px solid transparent;
        border-radius: 999px;
        padding: 10px 18px;
        font-family: inherit;
        font-size: 0.8rem;
        font-weight: 700;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        transition: transform 0.12s ease, opacity 0.14s ease, background 0.14s ease;
      }
      .bb-quiz-btn:active { transform: scale(0.98); }
      .bb-quiz-btn-primary {
        background: #2563eb;
        color: #ffffff;
        box-shadow: 0 8px 20px rgba(37, 99, 235, 0.28);
      }
      .bb-quiz-btn-primary:hover { background: #1d4ed8; }
      .bb-quiz-btn-ghost {
        background: #ffffff;
        color: #0f172a;
        border-color: #cbd5e1;
      }
      .bb-quiz-btn-ghost:hover { border-color: #64748b; background: #f8fafc; }

      /* Dark theme variant for materi-siswa.html modal */
      .bb-quiz-root.theme-dark {
        background: linear-gradient(155deg, #0f172a 0%, #111c33 100%);
        border-color: rgba(56, 189, 248, 0.3);
        color: #f8fafc;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
      }
      .bb-quiz-root.theme-dark .bb-quiz-head { border-bottom-color: rgba(148, 163, 184, 0.18); }
      .bb-quiz-root.theme-dark .bb-quiz-eyebrow {
        color: #7dd3fc;
        background: rgba(2, 132, 199, 0.22);
        border-color: rgba(56, 189, 248, 0.35);
      }
      .bb-quiz-root.theme-dark .bb-quiz-title { color: #ffffff; }
      .bb-quiz-root.theme-dark .bb-quiz-sub,
      .bb-quiz-root.theme-dark .bb-quiz-section-tag { color: #94a3b8; }
      .bb-quiz-root.theme-dark .bb-quiz-input,
      .bb-quiz-root.theme-dark .bb-quiz-textarea {
        background: #0b1222;
        border-color: rgba(148, 163, 184, 0.28);
        color: #f8fafc;
      }
      .bb-quiz-root.theme-dark .bb-quiz-qcard {
        background: #16223a;
        border-color: rgba(148, 163, 184, 0.2);
      }
      .bb-quiz-root.theme-dark .bb-quiz-qtext { color: #f8fafc; }
      .bb-quiz-root.theme-dark .bb-quiz-qnum { background: #0284c7; }
      .bb-quiz-root.theme-dark .bb-quiz-opt {
        background: #0f172a;
        border-color: rgba(148, 163, 184, 0.24);
        color: #e2e8f0;
      }
      .bb-quiz-root.theme-dark .bb-quiz-opt:hover {
        border-color: #38bdf8;
        background: rgba(2, 132, 199, 0.18);
      }
      .bb-quiz-root.theme-dark .bb-quiz-opt.is-correct {
        background: rgba(16, 185, 129, 0.2);
        border-color: #34d399;
        color: #a7f3d0;
      }
      .bb-quiz-root.theme-dark .bb-quiz-opt.is-wrong {
        background: rgba(239, 68, 68, 0.2);
        border-color: #f87171;
        color: #fecaca;
      }
      .bb-quiz-root.theme-dark .bb-quiz-answer-box {
        background: rgba(6, 78, 59, 0.42);
        border-left-color: #34d399;
        color: #d1fae5;
      }
      .bb-quiz-root.theme-dark .bb-quiz-answer-box.is-warn {
        background: rgba(120, 53, 15, 0.42);
        border-left-color: #fbbf24;
        color: #fef3c7;
      }
      .bb-quiz-root.theme-dark .bb-quiz-btn-ghost {
        background: #1e293b;
        color: #f8fafc;
        border-color: rgba(148, 163, 184, 0.35);
      }

      /* Modal Shell */
      .bb-quiz-modal-backdrop {
        position: fixed;
        inset: 0;
        z-index: 9999;
        background: rgba(7, 12, 22, 0.78);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
        overflow-y: auto;
        overscroll-behavior: contain;
        -webkit-overflow-scrolling: touch;
      }
      .bb-quiz-modal-dialog {
        width: 100%;
        max-width: 720px;
        max-height: calc(100dvh - 32px);
        overflow-y: auto;
        border-radius: 22px;
        position: relative;
      }
      .bb-quiz-modal-close {
        appearance: none;
        border: 1px solid rgba(148, 163, 184, 0.32);
        background: rgba(15, 23, 42, 0.1);
        color: inherit;
        border-radius: 999px;
        width: 34px;
        height: 34px;
        font-size: 1.15rem;
        line-height: 1;
        cursor: pointer;
        flex-shrink: 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      .bb-quiz-modal-close:hover { background: rgba(239, 68, 68, 0.16); border-color: #ef4444; }
      .bb-quiz-badge-done {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        font-size: 0.7rem;
        font-weight: 800;
        padding: 3px 8px;
        border-radius: 999px;
        background: rgba(16, 185, 129, 0.16);
        color: #10b981;
        border: 1px solid rgba(16, 185, 129, 0.35);
      }

      @media (max-width: 850px), (max-width: 1080px) and (orientation: portrait) {
        .bb-quiz-root { padding: 16px 14px; border-radius: 18px; }
        .bb-quiz-scroll { max-height: none !important; overflow: visible !important; padding-right: 0; }
        .bb-quiz-identity { grid-template-columns: 1fr; }
        .bb-quiz-btn { width: 100%; }
        .bb-quiz-modal-backdrop { padding: 10px; align-items: flex-start; }
        .bb-quiz-modal-dialog { max-height: calc(100dvh - 20px); }
      }
    `;
    document.head.appendChild(style);
  }

  function renderQuizInto(container, weekId, opts) {
    if (!container) return;
    injectStyles();

    const quiz = QUIZ_BANK[weekId];
    if (!quiz) {
      container.innerHTML = "";
      return;
    }

    const options = opts || {};
    const isDark = options.theme === "dark";
    const onClose = typeof options.onClose === "function" ? options.onClose : null;
    const onUpdate = typeof options.onUpdate === "function" ? options.onUpdate : null;
    const profile = getSavedProfile();
    let saved = getSavedScore(weekId);
    let viewState = saved ? "result" : "form";

    function draw(errorMsg, missingIds) {
      const missingSet = new Set(missingIds || []);
      const letters = ["A", "B", "C", "D"];

      let summaryHtml = "";
      if (viewState === "result" && saved) {
        const who = [saved.studentName, saved.studentClass].filter(Boolean).join(" • ");
        summaryHtml = `
          <div class="bb-quiz-summary">
            <div>
              <div style="font-size:0.7rem; opacity:0.82; text-transform:uppercase; letter-spacing:0.05em; font-weight:700;">
                Hasil Kuis Singkat${who ? " • " + escapeHtml(who) : ""}
              </div>
              <div style="font-size:0.84rem; margin-top:3px;">
                Pilihan Ganda: <strong>${saved.mcqCorrect}/${saved.mcqTotal} Benar</strong> &nbsp;•&nbsp;
                Essay Singkat: <strong>${saved.essayMatched}/${saved.essayTotal} Sesuai Konsep</strong>
              </div>
            </div>
            <div class="bb-quiz-score-big">${saved.score}/100</div>
          </div>
        `;
      }

      const mcqHtml = quiz.mcq.map((q, idx) => {
        const resItem = viewState === "result" && saved
          ? (saved.mcqDetail || []).find(d => d.id === q.id)
          : null;
        const optsHtml = q.options.map((optText, oIdx) => {
          let cls = "bb-quiz-opt";
          let checked = "";
          if (resItem) {
            if (resItem.picked === oIdx) checked = "checked";
            if (oIdx === q.answer) cls += " is-correct";
            else if (resItem.picked === oIdx && !resItem.isCorrect) cls += " is-wrong";
          }
          const disabled = viewState === "result" ? "disabled" : "";
          return `
            <label class="${cls}">
              <input type="radio" name="bbq_${escapeHtml(weekId)}_${escapeHtml(q.id)}" value="${oIdx}" ${checked} ${disabled} />
              <span><strong>${letters[oIdx]}.</strong> ${escapeHtml(optText)}</span>
            </label>
          `;
        }).join("");

        let feedbackHtml = "";
        if (resItem) {
          feedbackHtml = `
            <div class="bb-quiz-answer-box ${resItem.isCorrect ? "" : "is-warn"}">
              <span class="bb-quiz-answer-label">
                ${resItem.isCorrect ? "Jawaban Kamu Benar" : "Jawaban yang Benar: " + letters[q.answer] + ". " + escapeHtml(q.options[q.answer])}
              </span>
              ${escapeHtml(q.explanation)}
            </div>
          `;
        }

        return `
          <div class="bb-quiz-qcard ${missingSet.has(q.id) ? "is-missing" : ""}" data-qid="${escapeHtml(q.id)}">
            <div class="bb-quiz-qtext"><span class="bb-quiz-qnum">${idx + 1}</span>${escapeHtml(q.question)}</div>
            <div class="bb-quiz-options">${optsHtml}</div>
            ${feedbackHtml}
          </div>
        `;
      }).join("");

      const essayHtml = quiz.essay.map((q, idx) => {
        const resItem = viewState === "result" && saved
          ? (saved.essayDetail || []).find(d => d.id === q.id)
          : null;
        const num = quiz.mcq.length + idx + 1;
        const val = resItem ? resItem.text : "";
        let feedbackHtml = "";
        if (resItem) {
          feedbackHtml = `
            <div class="bb-quiz-answer-box ${resItem.matched ? "" : "is-warn"}">
              <span class="bb-quiz-answer-label">
                ${resItem.matched ? "Sesuai Konsep — " : "Perlu Dilengkapi — "}Jawaban yang Benar:
              </span>
              ${escapeHtml(q.sampleAnswer)}
            </div>
          `;
        }
        return `
          <div class="bb-quiz-qcard ${missingSet.has(q.id) ? "is-missing" : ""}" data-qid="${escapeHtml(q.id)}">
            <div class="bb-quiz-qtext"><span class="bb-quiz-qnum">${num}</span>${escapeHtml(q.question)}</div>
            <textarea
              class="bb-quiz-textarea"
              data-essay-id="${escapeHtml(q.id)}"
              rows="2"
              placeholder="${escapeHtml(q.placeholder)}"
              ${viewState === "result" ? "readonly" : ""}
            >${escapeHtml(val)}</textarea>
            ${feedbackHtml}
          </div>
        `;
      }).join("");

      container.innerHTML = `
        <div class="bb-quiz-root ${isDark ? "theme-dark" : ""}" data-lenis-prevent data-lenis-prevent-touch data-lenis-prevent-wheel>
          <div class="bb-quiz-head">
            <div>
              <span class="bb-quiz-eyebrow">KUIS SINGKAT • ${escapeHtml(quiz.subject)}</span>
              <h3 class="bb-quiz-title">${escapeHtml(quiz.title)}</h3>
              <p class="bb-quiz-sub">Jawab 3 soal pilihan ganda dan 2 essay singkat di bawah, lalu klik <strong>Periksa Jawaban</strong> untuk melihat nilai dan kunci jawaban yang benar.</p>
            </div>
            ${onClose ? `<button type="button" class="bb-quiz-modal-close" data-action="close-modal" aria-label="Tutup kuis">&times;</button>` : ""}
          </div>

          ${summaryHtml}

          <div class="bb-quiz-scroll" data-scrollable="true">
            ${viewState === "form" ? (() => { const curProf = getSavedProfile(); return `
              <div class="bb-quiz-identity">
                <input type="text" class="bb-quiz-input" data-field="name" placeholder="Nama Siswa (opsional)" value="${escapeHtml(curProf.name)}" />
                <input type="text" class="bb-quiz-input" data-field="class" placeholder="Kelas (misal: XI DKV 1)" value="${escapeHtml(curProf.className)}" />
              </div>
            `; })() : ""}

            <div class="bb-quiz-section-tag">Bagian A — Pilihan Ganda (${quiz.mcq.length} Soal)</div>
            ${mcqHtml}

            <div class="bb-quiz-section-tag">Bagian B — Essay Singkat (${quiz.essay.length} Soal)</div>
            ${essayHtml}
          </div>

          ${errorMsg ? `<div class="bb-quiz-error">${escapeHtml(errorMsg)}</div>` : ""}

          <div class="bb-quiz-actions">
            ${viewState === "form" ? `
              <button type="button" class="bb-quiz-btn bb-quiz-btn-primary" data-action="submit-quiz">
                Periksa &amp; Lihat Jawaban Benar
              </button>
            ` : `
              <button type="button" class="bb-quiz-btn bb-quiz-btn-ghost" data-action="retry-quiz">
                Kerjakan Ulang Kuis
              </button>
            `}
            ${onClose ? `<button type="button" class="bb-quiz-btn bb-quiz-btn-ghost" data-action="close-modal">Tutup</button>` : ""}
          </div>
        </div>
      `;

      container.querySelectorAll('[data-action="close-modal"]').forEach(btn => {
        btn.addEventListener("click", () => onClose && onClose());
      });

      const submitBtn = container.querySelector('[data-action="submit-quiz"]');
      if (submitBtn) {
        submitBtn.addEventListener("click", () => {
          const nameInput = container.querySelector('[data-field="name"]');
          const classInput = container.querySelector('[data-field="class"]');
          const stuName = nameInput ? nameInput.value.trim() : profile.name;
          const stuClass = classInput ? classInput.value.trim() : profile.className;
          saveProfile(stuName, stuClass);

          const mcqAnswers = {};
          const essayAnswers = {};
          const missing = [];

          quiz.mcq.forEach(q => {
            const checked = container.querySelector(`input[name="bbq_${weekId}_${q.id}"]:checked`);
            if (checked) mcqAnswers[q.id] = parseInt(checked.value, 10);
            else missing.push(q.id);
          });

          quiz.essay.forEach(q => {
            const ta = container.querySelector(`textarea[data-essay-id="${q.id}"]`);
            const val = ta ? ta.value.trim() : "";
            essayAnswers[q.id] = val;
            if (val.length < 3) missing.push(q.id);
          });

          if (missing.length > 0) {
            // Preserve current inputs in DOM without wiping them
            container.querySelectorAll(".bb-quiz-qcard").forEach(el => {
              el.classList.toggle("is-missing", missing.includes(el.getAttribute("data-qid")));
            });
            let errEl = container.querySelector(".bb-quiz-error");
            if (!errEl) {
              errEl = document.createElement("div");
              errEl.className = "bb-quiz-error";
              const actEl = container.querySelector(".bb-quiz-actions");
              if (actEl && actEl.parentNode) actEl.parentNode.insertBefore(errEl, actEl);
            }
            errEl.textContent = `Masih ada ${missing.length} soal yang belum diisi. Lengkapi semua pilihan ganda dan essay singkat terlebih dahulu.`;
            const firstMiss = container.querySelector(`.bb-quiz-qcard[data-qid="${missing[0]}"]`);
            if (firstMiss && firstMiss.scrollIntoView) {
              firstMiss.scrollIntoView({ behavior: "smooth", block: "nearest" });
            }
            if (onUpdate) onUpdate();
            return;
          }

          saved = gradeSubmission(weekId, mcqAnswers, essayAnswers, stuName, stuClass);
          saveResult(weekId, saved);
          viewState = "result";
          draw("", []);
          if (typeof options.onSubmitted === "function") options.onSubmitted(saved);
          if (onUpdate) onUpdate();
        });
      }

      const retryBtn = container.querySelector('[data-action="retry-quiz"]');
      if (retryBtn) {
        retryBtn.addEventListener("click", () => {
          viewState = "form";
          draw("", []);
          if (onUpdate) onUpdate();
        });
      }

      if (onUpdate) setTimeout(onUpdate, 40);
    }

    draw("", []);
  }

  function openModal(weekId, theme) {
    if (typeof document === "undefined" || !QUIZ_BANK[weekId]) return;
    injectStyles();

    const existing = document.getElementById("bbQuizModalOverlay");
    if (existing) existing.remove();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const backdrop = document.createElement("div");
    backdrop.id = "bbQuizModalOverlay";
    backdrop.className = "bb-quiz-modal-backdrop";
    backdrop.setAttribute("data-lenis-prevent", "");
    backdrop.setAttribute("data-lenis-prevent-touch", "");
    backdrop.setAttribute("data-lenis-prevent-wheel", "");

    const dialog = document.createElement("div");
    dialog.className = "bb-quiz-modal-dialog";
    backdrop.appendChild(dialog);
    document.body.appendChild(backdrop);

    function close() {
      document.removeEventListener("keydown", onEsc);
      document.body.style.overflow = prevOverflow;
      backdrop.remove();
      refreshCatalogBadges();
    }

    function onEsc(e) {
      if (e.key === "Escape") close();
    }

    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) close();
    });
    document.addEventListener("keydown", onEsc);

    renderQuizInto(dialog, weekId, {
      theme: theme || "dark",
      onClose: close,
      onSubmitted: refreshCatalogBadges
    });
  }

  function refreshCatalogBadges() {
    if (typeof document === "undefined") return;
    document.querySelectorAll("[data-quiz-trigger]").forEach(btn => {
      const wid = btn.getAttribute("data-quiz-trigger");
      const res = getSavedScore(wid);
      if (res) {
        btn.innerHTML = `Kuis Singkat <span class="bb-quiz-badge-done">Skor ${res.score}</span>`;
      } else {
        btn.textContent = "Kuis Singkat (5 Soal)";
      }
    });
  }

  global.BinaBangsaQuiz = {
    QUIZ_BANK,
    getQuiz: (weekId) => QUIZ_BANK[weekId] || null,
    getSavedScore,
    gradeSubmission,
    renderInline: renderQuizInto,
    openModal,
    refreshCatalogBadges
  };

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", refreshCatalogBadges);
    } else {
      refreshCatalogBadges();
    }
  }
})(typeof window !== "undefined" ? window : globalThis);
