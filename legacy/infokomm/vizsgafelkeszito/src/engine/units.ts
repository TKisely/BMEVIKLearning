// Mértékegységek: alap egység → dimenzió és szorzó az SI-alaphoz. Prefixek: p n u µ m c k M G T.
// Összetett egység: "X/Y" (pl. bit/s, hívás/óra, 1/perc). 'hívás', 'db', 'fő' dimenzió nélküli darabszám.

interface U { dim: string; f: number }

const BASE: Record<string, U> = {
  hz: { dim: 'Hz', f: 1 },
  w: { dim: 'W', f: 1 },
  v: { dim: 'V', f: 1 },
  a: { dim: 'A', f: 1 },
  ohm: { dim: 'ohm', f: 1 },
  s: { dim: 's', f: 1 },
  sec: { dim: 's', f: 1 },
  perc: { dim: 's', f: 60 },
  min: { dim: 's', f: 60 },
  ora: { dim: 's', f: 3600 },
  h: { dim: 's', f: 3600 },
  nap: { dim: 's', f: 86400 },
  m: { dim: 'm', f: 1 },
  db: { dim: 'dB', f: 1 },
  dbm: { dim: 'dBm', f: 1 },
  erl: { dim: 'Erl', f: 1 },
  erlang: { dim: 'Erl', f: 1 },
  bit: { dim: 'bit', f: 1 },
  b: { dim: 'bit', f: 1 },
  bd: { dim: 'Bd', f: 1 },
  baud: { dim: 'Bd', f: 1 },
  bps: { dim: 'bit/s', f: 1 },
  rad: { dim: 'rad', f: 1 },
  fok: { dim: 'rad', f: Math.PI / 180 },
  '°': { dim: 'rad', f: Math.PI / 180 },
  '%': { dim: '', f: 0.01 },
  hivas: { dim: '', f: 1 },
  db_: { dim: '', f: 1 },
  fo: { dim: '', f: 1 },
  csatorna: { dim: '', f: 1 },
  phon: { dim: 'phon', f: 1 },
  ugyfel: { dim: '', f: 1 },
  munkatars: { dim: '', f: 1 },
  ember: { dim: '', f: 1 },
  honap: { dim: 's', f: 30.44 * 86400 },
  het: { dim: 's', f: 7 * 86400 },
  ev: { dim: 's', f: 365.25 * 86400 },
  // szintek: dBW, dBV, dBµV (a sima dB-vel rokon, lásd sameDim)
  dbw: { dim: 'dBW', f: 1 },
  dbv: { dim: 'dBV', f: 1 },
  dbuv: { dim: 'dBuV', f: 1 },
  pa: { dim: 'Pa', f: 1 },
  byte: { dim: 'bit', f: 8 },
  bajt: { dim: 'bit', f: 8 },
  // darabszámok (dimenzió nélkül)
  csomag: { dim: '', f: 1 },
  keret: { dim: '', f: 1 },
  minta: { dim: '', f: 1 },
  szimbolum: { dim: '', f: 1 },
  kodszo: { dim: '', f: 1 },
  beszelgetes: { dim: '', f: 1 },
  sms: { dim: '', f: 1 },
  uzenet: { dim: '', f: 1 },
  elofizeto: { dim: '', f: 1 },
  oldal: { dim: '', f: 1 },
  sor: { dim: '', f: 1 },
  kep: { dim: '', f: 1 },
  usd: { dim: '', f: 1 },
  dollar: { dim: '', f: 1 },
  eur: { dim: '', f: 1 },
  ft: { dim: '', f: 1 },
}

const PREFIX: Record<string, number> = { p: 1e-12, n: 1e-9, u: 1e-6, m: 1e-3, c: 1e-2, k: 1e3, M: 1e6, G: 1e9, T: 1e12 }

function plain(s: string): string {
  return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
}

/** egyetlen egységtag, pl. "MHz", "ms", "kbit", "perc" */
function single(tok: string): U | null {
  let t = tok.trim().replace(/µ|μ/g, 'u').replace(/Ω/g, 'ohm').replace(/\s+/g, '')
  if (t === '' || t === '1') return { dim: '', f: 1 }
  // hatvány: m², m^2, m2, km², mV², V^2
  const pw = t.match(/^(.*[A-Za-z])(?:²|\^2|2)$/) ?? t.match(/^(.*[A-Za-z])(?:³|\^3|3)$/)
  if (pw && !/^\d/.test(pw[1])) {
    const n = /³|\^3|3$/.test(t) ? 3 : 2
    const b = single(pw[1])
    if (b && b.dim) return { dim: `${b.dim}^${n}`, f: b.f ** n }
  }
  // nagy B = byte (kB, MB); kis b = bit
  const by = t.match(/^([kMG]?)B$/)
  if (by) return { dim: 'bit', f: 8 * (by[1] ? PREFIX[by[1]] : 1) }
  t = t.replace(/^dBµV$/i, 'dbuv')
  // a pontos egységnév elsőbbséget kap (min, perc, nap, h, dB ...)
  const exact = BASE[plain(t)]
  if (exact) return exact
  // prefix + ismert egység (MHz, ms, kbit, MBd, mV ...)
  if (t.length > 1 && PREFIX[t[0]] !== undefined) {
    const r = BASE[plain(t.slice(1))]
    if (r) {
      let p = PREFIX[t[0]]
      // "mhz" = MHz (millihertz senki sem ír), "mbit", "mbd" ugyanígy
      if (t[0] === 'm' && (r.dim === 'Hz' || r.dim === 'bit' || r.dim === 'Bd' || r.dim === 'bit/s')) p = 1e6
      return { dim: r.dim, f: r.f * p }
    }
  }
  return null
}

/** egység-kifejezés: "Hz", "Mbit/s", "hívás/óra", "1/perc", "Erl" */
export function parseUnit(u: string): U | null {
  const s = u.trim()
  if (s === '') return { dim: '', f: 1 }
  const parts = s.split('/')
  // többszörös nevező (hívás/ügyfél/év): a darabszám-nevezőket elnyeljük
  if (parts.length > 2) {
    const mid = parts.slice(1, -1).every((p) => (single(p)?.dim ?? '') === '' && /^[A-Za-zóöőúüűáéíÓÖŐÚÜŰÁÉÍ]+$/.test(p.trim()))
    if (!mid) return null
    return parseUnit(`${parts[0]}/${parts[parts.length - 1]}`)
  }
  const num = single(parts[0])
  if (!num) return null
  if (parts.length === 1) return num
  // ismeretlen nevező-szó (bit/feljegyzés, bit/szimbólum, Erl/cella): darabszámnak vesszük
  const den = single(parts[1]) ?? (/^[A-Za-zóöőúüűáéíÓÖŐÚÜŰÁÉÍ]+$/.test(parts[1].trim()) ? { dim: '', f: 1 } : null)
  if (!den) return null
  if (den.dim === '' && num.dim !== '') return { dim: num.dim, f: num.f / den.f }
  if (num.dim === 'bit' && den.dim === 's') return { dim: 'bit/s', f: num.f / den.f }
  if (num.dim === '' && den.dim === 's') return { dim: '1/s', f: num.f / den.f }
  return { dim: `${num.dim}/${den.dim}`, f: num.f / den.f }
}

/** Ugyanolyan dimenziójú-e a két egység; az Hz és az 1/s, a Bd és az 1/s rokon, de itt külön kezeljük. */
export function sameDim(a: U, b: U): boolean {
  const eq = (x: string) => (x === 'Bd' ? '1/s' : x)
  if (eq(a.dim) === eq(b.dim)) return true
  // a sima dB-t várva a dBW/dBm/dBV szint is elfogadható (a szám ugyanaz); fordítva nem
  const lvl = (x: string) => /^dB(W|m|V|uV)$/.test(x)
  return (a.dim === 'dB' && lvl(b.dim)) || (b.dim === 'dB' && lvl(a.dim))
}

export type { U }
