# DKV LEXYTH

Sumber beranda, katalog materi, form pengumpulan, dan galeri berada di `src/`. Hasil build disajikan langsung dari akar repositori sesuai `wrangler.toml`. Jalankan perintah berikut dengan Node.js 22.12 atau lebih baru.

```sh
npm ci
npm run build
npm test
npm run dev
```

Server lokal memakai `http://127.0.0.1:4173` dan membangun ulang perubahan di `src/`. Server ini hanya menyajikan berkas statis. Cloudflare tetap menangani fungsi, subdomain kuis, serta aturan alias produksi.

## Pemeliharaan

- `src/data/syllabus.json` menyimpan 15 pertemuan kelas XI DKV (Semester 1: 4 pertemuan, Semester 2: 11 pertemuan). `assignments.json` mempertahankan 23 ID tugas kelas XI DKV (termasuk PAV dan After Effects). `library.json` memuat materi PAV dan After Effects. `covers.js` berisi judul pendek dan ringkasan untuk kartu.
- `src/pages/` menghasilkan HTML. `src/components/` mengelola interaksi. Slide PAV memakai gambar asli. Semester 2 membaca isi slide dari halaman pertemuan lokal saat dibuka.
- `src/webgl/` merender lensa dan film dalam satu Web Worker. Gambar di `thumbnails/studio/` menjadi tampilan awal dan pengganti pada perangkat dengan gerak terbatas. Setelah model berubah, jalankan `node tests/browser.mjs --stills` untuk merender ulang.
- `src/services/` menangani tugas, pengiriman, rekaman dasbor, dan ekspor. Konfigurasi berasal dari `drive-config.json` dan pengaturan manual pengampu. Berkas sampai 200 MB dapat disimpan secara lokal. Kontrak lama mengirim isi berkas sampai 45 MB. Untuk berkas lebih besar, gunakan tautan Drive. Salinan lokal tanpa konfirmasi Drive tidak mendapat bukti pengiriman WhatsApp.
- `build.mjs` menghasilkan bundle bernama hash dan daftar aset untuk `sw.js`. Sertakan `assets/app/`, `thumbnails/studio/`, keempat HTML, tiga salinan `index.html`, serta `sw.js` bersama saat menerbitkan. Ubah sumber sebelum menjalankan build agar salinan tetap sama.
- `assets/index-D0mw0hQR.js` dipertahankan sebagai pembanding ekstraksi dalam pengujian. Keempat halaman sudah menggunakan entry point baru. Bila silabus resmi berubah, perbarui juga uji kesetaraan ekstraksi sesuai perubahan yang disetujui.

## Verifikasi Chrome

Playwright menggunakan Chrome yang terpasang. Pemeriksaan alur dan gambar memakai respons simulasi untuk layanan luar. Tidak ada tugas kelas yang dikirim atau dihapus.

```sh
npm run qa
npm run qa -- --screens
npm run qa -- --offline --measure
```

Bukti disimpan di `.qa/` dan dikecualikan dari Git. Pengujian mencakup tiga lebar layar, keyboard, gerak terbatas, axe, kuis, pengiriman, galeri, ekspor, dan navigasi luring. `npm run qa -- --reference` membuka situs rujukan secara terpisah.
