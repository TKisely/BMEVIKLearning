// Minimal foreground static server for dist/ (no lock file, no daemon), used by `npm start`,
// `npm run serve`, Oldal_inditasa.command and .claude/launch.json. Works on macOS, Windows and Linux.
// Usage: node scripts/serve.mjs [port]   (listens on all interfaces)
import { createServer } from 'node:http'
import { createReadStream, statSync } from 'node:fs'
import { join, extname, normalize, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { networkInterfaces } from 'node:os'

const root = resolve(fileURLToPath(new URL('../dist', import.meta.url)))
const port = Number(process.argv[2] || process.env.PORT || 4322)
const base = (process.env.BASE_PATH || '').replace(/\/$/, '') // same value as at build time, to try the GitHub Pages build locally
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml', '.pdf': 'application/pdf',
}

const file = (p) => { try { const s = statSync(p); return s.isFile() ? p : s.isDirectory() ? file(join(p, 'index.html')) : null } catch { return null } }

if (!file(join(root, 'index.html'))) {
  console.error('Még nincs kész oldal. Futtasd: npm run build')
  process.exit(1)
}

createServer((req, res) => {
  let path
  try { path = decodeURIComponent(new URL(req.url, 'http://x').pathname) } catch { res.writeHead(400).end(); return }
  if (base) {
    if (!path.startsWith(base + '/')) { res.writeHead(404).end('404'); return }
    path = path.slice(base.length)
  }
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
}).on('error', (e) => {
  console.error(e.code === 'EADDRINUSE'
    ? `A ${port}-es port foglalt, valószínűleg már fut az oldal: http://localhost:${port}/`
    : `A szerver nem indult el: ${e.message}`)
  process.exit(1)
}).listen(port, '0.0.0.0', () => {
  console.log(`Szerver fut: http://localhost:${port}/`)
  const lan = Object.values(networkInterfaces()).flat().filter((a) => a?.family === 'IPv4' && !a.internal)
  for (const a of lan) console.log(`Telefonról, ugyanazon a hálózaton: http://${a.address}:${port}/`)
})
