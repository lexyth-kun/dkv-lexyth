# Halaman Tentang (`/about/`)

Halaman tentang Adrian Ali Muthi di `dkv.smkbinabangsa.biz.id/about/`. Urutan bagian, tata letak, dan geraknya mengikuti `lusion.co/about`. Kode, bentuk 3D, ornamen kartu, dan teksnya dibuat sendiri.

## Urutan
Pembuka partikel dan nama, lembah, dua kalimat, garis kontur, empat peran, merek, tabel karya, kartu keahlian, ajakan, kaki halaman, lalu pindah ke `/#silabus`.

## Berkas
- `index.html`: seluruh isi. Ubah teks, karya, dan tautan langsung di sini. Angka 51 harus sama dengan jumlah baris tabel (dijaga tes).
- `src/main.js`: gulir, teks, kartu, menu, suara. Daftar merek ada di `BRANDS`.
- `src/stage.js`: seluruh gambar 3D dalam satu kanvas (three.js). Jalur kamera ada di `CAM`.
- `src/ui-controllers.js`: hitungan murni yang diuji. `src/card-back.js`: ornamen punggung kartu.
- `scripts/bake.py`: membuat ulang lembah, sosok, dan kepala di `assets/scene/` (butuh numpy dan Pillow).

## Perintah
```bash
npm install
npm test
npm run build
node tests/browser.mjs tenang   # tanpa gerak: 1440, 390, 360, aksesibilitas
node tests/browser.mjs gerak    # menu, peran, formulir, pindah halaman
```
Tes browser memakai `CHROME_PATH`. Setelah mengubah halaman, ganti semua `?v=` di `index.html` dan `src/` dengan nomor yang sama (dijaga tes), lalu naikkan `SW_VERSION` di `sw.js`. Tanpa itu, browser bisa memakai salinan lama sampai 4 jam.
