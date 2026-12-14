/* ============================================================================
 * BINA BANGSA NEXUS — SERVICE WORKER (PWA OFFLINE SHELL & SMART CACHE)
 * ============================================================================ */
importScripts('/assets/app/shell.js')
const SW_VERSION = 'bb-nexus-pwa-v46'
const STATIC_CACHE = `bb-static-${SW_VERSION}`
const RUNTIME_CACHE = `bb-runtime-${SW_VERSION}`

const APP_SHELL_URLS = [
  ...self.PORTAL_ASSETS,
  '/assets/fonts/Inter-400.woff2',
  '/assets/fonts/Inter-700.woff2',
  '/thumbnails/studio/lens.webp',
  '/thumbnails/showreel-poster.jpg',
  '/thumbnails/studio/film.webp',
  '/thumbnails/studio/studio.webp',
  '/about/assets/logo.webp',
  '/kumpul-tugas',
  '/materi-siswa',
  '/database-tugas',
  '/',
  '/index.html',
  '/about/',
  '/about/index.html',
  '/dashboard-guru.html',
  '/dashboard/',
  '/kumpul-tugas.html',
  '/kumpul-tugas/',
  '/materi-siswa.html',
  '/materi-siswa/',
  '/database-tugas.html',
  '/database-tugas/',
  '/absensi.html',
  '/absensi/',
  '/nilai.html',
  '/nilai/',
  '/quiz.html',
  '/quiz/',
  '/quiz/quiz.css',
  '/quiz/quiz-qrcode.js',
  '/quiz/quiz-characters.js',
  '/quiz/quiz-anticheat.js',
  '/quiz/quiz-app.js',
  '/panduan-guru.html',
  '/panduan-shooting-pro.html',
  '/panduan-shooting/',
  '/script-mengajar-kelas.html',
  '/manifest.webmanifest',
  '/favicon.ico',
  '/favicon-32x32.png',
  '/apple-touch-icon.png',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/icon-maskable-512.png',
  '/images/logo.png',
  '/images/adrian-hologram.webp',
  '/assets/fonts/Inter-Variable.ttf',
  '/assets/dashboard-fonts.css',
  '/assets/dashboard-ui.css',
  '/assets/lusion-portal.css',
  '/assets/lusion-portal.js',
  '/assets/pwa-mobile.css',
  '/assets/pwa-shell.js',
  '/assets/bina-bangsa-seed.js',
  '/assets/bina-bangsa-db.js',
  '/assets/excel-report-exporter.js',
  '/assets/pdf-materi-embed.js',
  '/assets/kuis-materi.js',
]

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(STATIC_CACHE)
      .then((cache) => {
        return Promise.allSettled(
          APP_SHELL_URLS.map((url) => cache.add(new Request(url, { cache: 'reload' })).catch(() => null)),
        )
      })
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter(
              (k) =>
                /^bb-(static|runtime)-bb-nexus-pwa-v/.test(k) && k !== STATIC_CACHE && k !== RUNTIME_CACHE,
            )
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting()
  }
})

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET') return

  // Jangan intercept Range video streaming atau upload/API mutasi Apps Script
  if (req.headers.has('range')) return

  let url
  try {
    url = new URL(req.url)
  } catch (e) {
    return
  }

  if (
    url.pathname.startsWith('/api/') ||
    url.hostname.includes('script.google.com') ||
    url.hostname.includes('script.googleusercontent.com') ||
    url.pathname.endsWith('.mp4')
  ) {
    return
  }

  if (url.origin !== self.location.origin) return

  // Berkas ber-hash dan font lokal tetap valid sampai versi cache berikutnya.
  if (/^\/assets\/(?:app\/[\w-]+-[A-Z0-9]{8}\.(?:js|css)|fonts\/.+\.(?:ttf|woff2))$/.test(url.pathname)) {
    event.respondWith(cacheFirst(req))
    return
  }

  const isNav =
    req.mode === 'navigate' ||
    url.pathname.endsWith('.html') ||
    ['/', '/about', '/about/', '/quiz', '/quiz/', '/drive-config.json'].includes(url.pathname)
  const isCoreAsset =
    url.pathname.toLowerCase().endsWith('.pdf') ||
    url.pathname.startsWith('/assets/slides/') ||
    url.pathname.startsWith('/quiz/') ||
    url.pathname.endsWith('/assets/bina-bangsa-db.js') ||
    url.pathname.endsWith('/assets/bina-bangsa-seed.js') ||
    url.pathname.endsWith('/assets/excel-report-exporter.js') ||
    url.pathname.endsWith('/assets/dashboard-ui.css') ||
    url.pathname.endsWith('/assets/pdf-materi-embed.js') ||
    url.pathname.endsWith('/assets/kuis-materi.js') ||
    url.pathname.endsWith('/assets/pwa-mobile.css') ||
    url.pathname.endsWith('/assets/pwa-shell.js') ||
    url.pathname.startsWith('/about/dist/') ||
    url.pathname.endsWith('/about/content.json')

  if (isNav || isCoreAsset) {
    event.respondWith(networkFirst(req, url, isNav))
    return
  }

  const refresh = fetchAndStore(req)
  event.waitUntil(refresh.catch(() => {}))
  event.respondWith(
    cached(req)
      .then((hit) => hit || refresh)
      .catch(async () => {
        // Belum pernah membuka sampul ini di perangkat. Gunakan gambar portal saat luring.
        if (req.destination === 'image' && url.pathname.startsWith('/thumbnails/')) {
          return cached('/thumbnails/studio/lens.webp')
        }
        return Response.error()
      }),
  )
})

async function cached(req, ignoreSearch = false) {
  // Selalu dahulukan salinan dari kunjungan terakhir, baru salinan instalasi.
  const runtime = await caches.open(RUNTIME_CACHE)
  const recent = await runtime.match(req, { ignoreSearch })
  if (recent) return recent
  return (await caches.open(STATIC_CACHE)).match(req, { ignoreSearch })
}

async function fetchAndStore(req) {
  const response = await fetch(req)
  if (response.status === 200) {
    try {
      const cache = await caches.open(RUNTIME_CACHE)
      await cache.put(req, response.clone())
    } catch {
      /* Kuota penyimpanan tidak boleh menghambat navigasi. */
    }
  }
  return response
}

async function cacheFirst(req) {
  return (await cached(req)) || fetchAndStore(req)
}

async function networkFirst(req, url, isNav) {
  try {
    return await fetchAndStore(req)
  } catch {
    const hit = await cached(req, true)
    if (hit) return hit
    if (!isNav || url.pathname.endsWith('.json')) return Response.error()
    const route = url.pathname.replace(/\/$/, '')
    const alias = route === '/dashboard' ? '/dashboard-guru' : route
    return (await cached(alias + '.html')) || (await cached('/')) || Response.error()
  }
}
