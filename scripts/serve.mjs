// Minimal foreground static server for dist/ (no lock file, no daemon), used by Oldal_inditasa.command.
// Usage: node scripts/serve.mjs [port]   (listens on all interfaces)
import { createServer } from 'node:http'
import { createReadStream, statSync } from 'node:fs'
import { join, extname, normalize, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(fileURLToPath(new URL('../dist', import.meta.url)))
const port = Number(process.argv[2] || process.env.PORT || 4322)
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml', '.pdf': 'application/pdf',
}

const file = (p) => { try { const s = statSync(p); return s.isFile() ? p : s.isDirectory() ? file(join(p, 'index.html')) : null } catch { return null } }

createServer((req, res) => {
  let path
  try { path = decodeURIComponent(new URL(req.url, 'http://x').pathname) } catch { res.writeHead(400).end(); return }
  const target = normalize(join(root, path))
  if (!target.startsWith(root)) { res.writeHead(403).end(); return }
  const f = file(target) ?? file(target + '.html')
  if (!f) {
    const nf = file(join(root, '404.html'))
    res.writeHead(404, { 'content-type': TYPES['.html'] })
    nf ? createReadStream(nf).pipe(res) : res.end('404')
    return
  }
  const ext = extname(f).toLowerCase()
  // only Astro's hashed build assets are cached for good, everything else is revalidated
  const cache = path.startsWith('/_astro/') ? 'public, max-age=31536000, immutable' : 'no-cache'
  res.writeHead(200, { 'content-type': TYPES[ext] ?? 'application/octet-stream', 'cache-control': cache })
  if (req.method === 'HEAD') { res.end(); return }
  createReadStream(f).pipe(res)
}).listen(port, '0.0.0.0', () => console.log(`Szerver fut: http://localhost:${port}/`))
