// /api/allapot: a haladás, a ★/⊖ jelölések és a vizsgaeredmények fájlba mentése,
// hogy ne vesszenek el, ha a böngésző (pl. a beépített böngészőpanel) törli a localStorage-ot.
// Fájl: <projekt>/allapot/allapot.json — kulcs → a localStorage-ban tárolt szöveg.
import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { dirname, join } from 'node:path'

export const ALLAPOT_FAJL = join(process.cwd(), 'allapot', 'allapot.json')
const MAX = 10 * 1024 * 1024

export function olvas(fajl = ALLAPOT_FAJL): Record<string, string> {
  try {
    const o = JSON.parse(readFileSync(fajl, 'utf8'))
    return o && typeof o === 'object' && !Array.isArray(o) ? o : {}
  } catch {
    return {}
  }
}

export function ervenyes(o: unknown): o is Record<string, string> {
  return (
    !!o && typeof o === 'object' && !Array.isArray(o) &&
    Object.entries(o).every(([k, v]) => k.startsWith('vizsgafelkeszito') && typeof v === 'string')
  )
}

export function ir(o: Record<string, string>, fajl = ALLAPOT_FAJL) {
  mkdirSync(dirname(fajl), { recursive: true })
  const tmp = fajl + '.tmp'
  writeFileSync(tmp, JSON.stringify(o, null, 1))
  renameSync(tmp, fajl) // atomikus csere: félbeszakadt írás nem rontja el a fájlt
}

export function handleAllapot(req: IncomingMessage, res: ServerResponse) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  if (req.method === 'GET') {
    res.end(JSON.stringify(olvas()))
    return
  }
  if (req.method !== 'POST') {
    res.statusCode = 405
    res.end('{}')
    return
  }
  let body = ''
  req.on('data', (c) => {
    body += c
    if (body.length > MAX) req.destroy()
  })
  req.on('end', () => {
    try {
      const o = JSON.parse(body)
      if (!ervenyes(o)) throw new Error('érvénytelen állapot')
      ir(o)
      res.end('{"ok":true}')
    } catch (e) {
      res.statusCode = 400
      res.end(JSON.stringify({ hiba: String(e) }))
    }
  })
}
