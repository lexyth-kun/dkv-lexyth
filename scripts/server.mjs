import { createServer } from 'node:http'
import { createReadStream, existsSync, statSync } from 'node:fs'
import { extname, resolve, sep } from 'node:path'
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.pdf': 'application/pdf',
  '.mp4': 'video/mp4',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
}
export function serve(port = 0) {
  const server = createServer((req, res) => {
    try {
      const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
      if (/\/(?:\.|node_modules|src\/|tests\/|scripts\/|functions\/)/.test(path)) throw Error()
      const base = resolve('.' + path)
      const file = [base, base + '/index.html', base + '.html'].find(
        (f) => f.startsWith(process.cwd() + sep) && existsSync(f) && statSync(f).isFile(),
      )
      if (!file) throw Error()
      const { size } = statSync(file)
      const headers = {
        'Content-Type': types[extname(file)] || 'application/octet-stream',
        'Accept-Ranges': 'bytes',
        'Cache-Control': 'no-cache',
      }
      const range = req.headers.range?.match(/^bytes=(\d+)-(\d*)$/)
      const start = Number(range?.[1] || 0),
        end = Math.min(Number(range?.[2] || size - 1), size - 1)
      if (start > end) {
        res.writeHead(416)
        res.end()
        return
      }
      if (range) headers['Content-Range'] = `bytes ${start}-${end}/${size}`
      res.writeHead(range ? 206 : 200, { ...headers, 'Content-Length': end - start + 1 })
      if (req.method === 'HEAD') res.end()
      else {
        const stream = createReadStream(file, { start, end })
        res.on('close', () => stream.destroy())
        stream.pipe(res)
      }
    } catch {
      res.writeHead(404)
      res.end('Tidak ditemukan')
    }
  })
  return new Promise((resolve, reject) =>
    server.on('error', reject).listen(port, '127.0.0.1', () => resolve(server)),
  )
}
