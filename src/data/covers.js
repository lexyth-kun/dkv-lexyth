// Short labels for the grid. The lesson viewer always shows the full original title.
export const titles = {
  'pr-01': 'Storyboard enam frame',
  'pr-02': 'Rough cut & folder proyek',
  'pr-03': 'DeNoise & ducking',
  'pr-04': 'Grafis siaran berita',
  's2-01': 'Syuting di area sekolah',
  's2-02': 'B-roll & kontinuitas',
  's2-03': 'Rough cut & green screen',
  's2-04': 'Tata suara & tipografi',
  's2-05': 'Warna dan master ILM',
  's2-06': 'Tiga babak film pendek',
  's2-07': 'Master shot & dialog',
  's2-08': 'Klimaks dalam close-up',
  's2-09': 'Ritme J-cut & L-cut',
  's2-10': 'Suara dalam film pendek',
  's2-11': 'Master film tiga menit',
}
// These two options also carry an STS or SAS marker in the native picker.
export const milestoneTitles = {
  's2-05': 'Master ILM',
  's2-11': 'Master film pendek',
}
// Cards show the first slide of their own deck. Semester 2 covers come from scripts/pdf-s2/build-s2-pdfs.mjs.
export const cover = (m) =>
  m.id.startsWith('s2-') ? `/thumbnails/cover-${m.id}.webp?v=${m.slideDeck.version}` : m.heroImage

// A single readable line on the grid. Full subtitles stay in each lesson.
export const summaries = {
  'pr-01': 'Tuangkan ide produk ke enam frame.',
  'pr-02': 'Susun lima folder dan potong klip.',
  'pr-03': 'Bersihkan dialog dan atur musik.',
  'pr-04': 'Atur nama narasumber dan teks berjalan.',
  's2-01': 'Rekam tiga klip utama untuk ILM.',
  's2-02': 'Lengkapi adegan dengan gambar detail.',
  's2-03': 'Susun potongan awal iklan layanan.',
  's2-04': 'Seimbangkan dialog, efek, dan musik.',
  's2-05': 'Periksa warna dan ekspor iklan.',
  's2-06': 'Petakan adegan dan posisi kamera.',
  's2-07': 'Jaga arah pandang dua pemeran.',
  's2-08': 'Tangkap emosi lewat detail wajah.',
  's2-09': 'Sambung adegan lewat suara.',
  's2-10': 'Bangun suasana dengan foley.',
  's2-11': 'Rapikan kredit dan ekspor film.',
}
