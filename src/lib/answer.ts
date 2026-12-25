// Answer parsing and checking. Pure, used in the browser and in tests.
// Goal: accept what a student would write on paper, with as few keystrokes as possible.
import { create, all } from 'mathjs'
import { fold } from './search'

const math = create(all, {})
const evaluate = math.evaluate

export const PREFIX: Record<string, number> = {
  T: 1e12, G: 1e9, M: 1e6, k: 1e3, h: 1e2, d: 1e-1, c: 1e-2, m: 1e-3, µ: 1e-6, u: 1e-6, μ: 1e-6, n: 1e-9, p: 1e-12, f: 1e-15,
}
// units that never take a prefix in our content (so "m" alone means metre, "Erl" is a unit, not E+rl)
const BASES = ['Hz', 'Bd', 'bit/s', 'bit', 'byte', 'B', 'V', 'A', 'W', 'Ω', 'ohm', 'F', 'H', 'T', 'S', 'm', 's', 'J', 'C', 'Pa', 'Wb', 'S/m', 'V/m', 'A/m', 'As', 'Vs']
const NOPREFIX = ['dB', 'dBm', 'dBW', 'dBi', 'Erl', '%', '°', 'rad', 'phon', 'fő', 'perc', 'óra', 'USD', 'hívás/óra', 'hívás/s', 'hívás/perc', '1/s', 'm²', 'km^2', 'km²', '']

/** split a unit like "kHz" into multiplier and base; unknown units are returned as-is with factor 1 */
export function splitUnit(u: string): { f: number; base: string } {
  const t = u.trim().replace(/^us$/, 'µs').replace(/^ohm$/i, 'Ω')
  if (NOPREFIX.includes(t) || BASES.includes(t)) return { f: 1, base: t }
  for (const b of BASES) if (t.endsWith(b) && t.length - b.length === 1 && PREFIX[t[0]] !== undefined) return { f: PREFIX[t[0]], base: b }
  return { f: 1, base: t }
}

export interface ParsedNumber {
  /** value expressed in the expected unit */
  value: number
  /** what we understood, shown to the learner ("119 MHz") */
  shown: string
}

const fmt = (x: number) => {
  if (!isFinite(x)) return String(x)
  const a = Math.abs(x)
  const s = a !== 0 && (a < 1e-3 || a >= 1e7) ? x.toExponential(4).replace(/\.?0+e/, 'e') : String(+x.toPrecision(6))
  return s.replace('.', ',').replace(/e\+?(-?\d+)$/, '·10^$1')
}
export const formatNumber = fmt

/**
 * Parse a numeric answer in the expected unit. Accepts:
 *  "108,3"  "108.3"  "1,083e2"  "97,6+10,7"  "2*pi*50"  "1/3"  "10^-3"  "3·10^8"
 *  a trailing unit with prefix: "108300 kHz" when MHz is expected
 *  a bare SI prefix after the number: "3m" = 3 milli<base>, "1,5k" = 1,5 kilo<base>
 */
export function parseNumber(raw: string, expectedUnit: string): ParsedNumber | null {
  let s = raw.trim()
  if (!s) return null
  s = s.replace(/[\u2212\u2013]/g, '-').replace(/×|·/g, '*').replace(/÷|:/g, '/').replace(/\s+/g, ' ')
  // decimal comma -> dot (a comma between digits); thousands separators are not supported on purpose
  s = s.replace(/(\d),(\d)/g, '$1.$2')
  s = s.replace(/(\d)\s+(?=\d)/g, '$1')
  // trailing unit / prefix
  const exp = splitUnit(expectedUnit)
  let factor = 1
  const m = s.match(/^(.*[0-9).π])\s*([A-Za-zΩ°%µμ][A-Za-zΩ°%/²³^0-9µμ]*)?$/)
  let expr = s
  if (m && m[2] && !/^[0-9]+$/.test(m[2]) && !/^(pi|e|sqrt|log|ln|exp|sin|cos|tan)$/.test(m[2])) {
    const tail = m[2]
    if (tail === expectedUnit || fold(tail) === fold(expectedUnit)) expr = m[1]
    else if (PREFIX[tail] !== undefined && tail.length === 1) {
      // bare prefix: relative to the base unit of the expected unit
      factor = PREFIX[tail] / exp.f
      expr = m[1]
    } else {
      const got = splitUnit(tail)
      if (got.base === exp.base && got.base !== tail + '?') {
        factor = got.f / exp.f
        expr = m[1]
      }
    }
  }
  expr = expr.replace(/π/g, 'pi').replace(/√/g, 'sqrt').replace(/(\d)\s*e\s*([-+]?\d)/gi, '$1e$2')
  let v: number
  try {
    const r = evaluate(expr)
    v = typeof r === 'number' ? r : Number(r)
  } catch {
    return null
  }
  if (!isFinite(v)) return null
  v *= factor
  return { value: v, shown: `${fmt(v)}${expectedUnit ? ' ' + expectedUnit : ''}` }
}

const rel = (a: number, b: number) => (b === 0 ? Math.abs(a) : Math.abs(a - b) / Math.abs(b))

export function numberMatches(v: number, ans: { value: number; tol?: number; alt?: number[] }) {
  const tol = ans.tol ?? 0.01
  return [ans.value, ...(ans.alt ?? [])].some((t) => rel(v, t) <= tol || Math.abs(v - t) < 1e-12)
}

/** short hints when a number is close to a typical slip */
export function numberDiagnosis(v: number, t: number): string | undefined {
  if (t === 0) return
  const r = v / t
  for (const [k, msg] of [
    [1e3, 'ezerszeres eltérés: nézd meg a prefixet (k, M, m)'],
    [1e-3, 'ezredrész: nézd meg a prefixet (k, M, m)'],
    [1e6, 'milliószoros eltérés: prefix?'],
    [1e-6, 'milliomodrész: prefix?'],
    [2, 'pontosan kétszeres: hiányzik vagy fölösleges egy 2-es szorzó?'],
    [0.5, 'pontosan fele: hiányzik vagy fölösleges egy 2-es szorzó?'],
    [-1, 'jó érték, rossz előjel'],
    [Math.SQRT2, '√2-szeres: csúcs- és effektív érték?'],
    [1 / Math.SQRT2, '1/√2-szeres: csúcs- és effektív érték?'],
  ] as [number, string][])
    if (Math.abs(r - k) / Math.abs(k) < 0.01) return msg
  if (t > 0 && v > 0) {
    // dB vs ratio
    if (Math.abs(10 * Math.log10(t) - v) / Math.max(1, Math.abs(v)) < 0.01) return 'ez dB-ben van, a kérdés arányt kér'
    if (Math.abs(10 ** (t / 10) - v) / v < 0.01) return 'ez arány, a kérdés dB-t kér'
  }
}

/** lettered statements (A, B, C) and plain decimal numbers keep the written order, everything else may be shuffled */
export const naturalOrder = (texts: string[]) =>
  texts.every((t) => /^[A-Z]\)/.test(t)) || (texts.length > 4 && texts.every((t) => /^\d+(,\d+)?$/.test(t) && !/^[01]{2,}$/.test(t)))

export const normTerm = (s: string) => fold(s).replace(/[\s_{}\-.,;:()'"]/g, '')

export function termMatches(input: string, accept: string[]) {
  const n = normTerm(input)
  if (!n) return false
  return accept.some((a) => normTerm(a) === n)
}

// ---------- formulas ----------
/** turn what the learner wrote into mathjs syntax: implicit multiplication, ^, √, Greek letters */
export function normalizeFormula(s: string): string {
  return s
    .replace(/[\u2212\u2013]/g, '-')
    .replace(/×|·|⋅/g, '*')
    .replace(/÷/g, '/')
    .replace(/√\s*\(/g, 'sqrt(')
    .replace(/√\s*([A-Za-z0-9_]+)/g, 'sqrt($1)')
    .replace(/π/g, 'pi')
    .replace(/(\d),(\d)/g, '$1.$2')
    .replace(/λ/g, 'lambda').replace(/ε/g, 'eps').replace(/μ|µ/g, 'mu').replace(/σ/g, 'sigma').replace(/ρ/g, 'rho')
    .replace(/φ/g, 'phi').replace(/ω/g, 'omega').replace(/Δ/g, 'Delta').replace(/β/g, 'beta').replace(/α/g, 'alpha').replace(/γ/g, 'gamma')
}

/** 0..1 from the name, so that two symbols never get the same test values (swapped symbols must be refused) */
const nameHash = (k: string) => ([...k].reduce((h, c) => (h * 131 + c.charCodeAt(0)) % 99991, 7) * 0.754877666) % 1

/** numeric equivalence check at random points; vars outside the formula are ignored */
export function formulaEquivalent(input: string, expr: string, vars: Record<string, [number, number]>, trials = 12): boolean | null {
  let a: any, b: any
  try {
    a = math.compile(normalizeFormula(input))
    b = math.compile(expr)
  } catch {
    return null
  }
  let ok = 0
  for (let i = 0; i < trials; i++) {
    const scope: Record<string, number> = {}
    for (const [k, [lo, hi]] of Object.entries(vars)) scope[k] = lo + (hi - lo) * ((i * 0.6180339887 * (1 + nameHash(k)) + nameHash(k)) % 1)
    let va: number, vb: number
    try {
      va = Number(a.evaluate({ ...scope }))
      vb = Number(b.evaluate({ ...scope }))
    } catch {
      return null
    }
    if (!isFinite(vb)) continue
    if (!isFinite(va)) return false
    if (rel(va, vb) > 1e-6 && Math.abs(va - vb) > 1e-9) return false
    ok++
  }
  return ok > 0
}

/** the tiles offered in the formula builder: every variable, numbers and functions of the expression, operators */
export function formulaTiles(expr: string, vars: Record<string, [number, number]>): string[] {
  const names = Object.keys(vars)
  const nums = [...new Set(expr.match(/\b\d+(\.\d+)?\b/g) ?? [])]
  const fns = [...new Set((expr.match(/\b(sqrt|log10|log2|log|ln|exp|sin|cos|tan|atan|abs)\b/g) ?? []))].map((f) => f + '(')
  const consts = /\bpi\b/.test(expr) ? ['pi'] : []
  return [...names, ...consts, ...nums, ...fns]
}

const GREEK: Record<string, string> = {
  alpha: '\\alpha', beta: '\\beta', gamma: '\\gamma', delta: '\\delta', Delta: '\\Delta', eps: '\\varepsilon', epsilon: '\\varepsilon',
  lambda: '\\lambda', mu: '\\mu', mu0: '\\mu_0', eps0: '\\varepsilon_0', sigma: '\\sigma', rho: '\\rho', phi: '\\varphi', omega: '\\omega',
  pi: '\\pi', tau: '\\tau', theta: '\\vartheta', eta: '\\eta', kappa: '\\kappa', psi: '\\psi', Phi: '\\Phi', Omega: '\\Omega',
}
/** f_be -> f_{\mathrm{be}}, lambda -> \lambda, eps0 -> \varepsilon_0 */
export function varTex(name: string): string {
  if (GREEK[name]) return GREEK[name]
  const d = name.match(/^Delta_([a-z])$/)
  if (d) return `\\Delta ${d[1]}`
  const m = name.match(/^([A-Za-z]+?)(\d*)(?:_(.+))?$/)
  if (!m) return name
  const [, base, digits, sub] = m
  const b = GREEK[base] ?? (base.length > 1 && !sub && !digits ? `\\mathrm{${base}}` : base)
  const s = [digits, sub].filter(Boolean).join(',')
  return s ? `${b}_{${s.length > 1 && /^[a-zA-Z]+$/.test(s) ? `\\mathrm{${s}}` : s}}` : b
}

/** pretty TeX for an expression (best effort), symbols written as on the tiles */
export function exprToTex(expr: string, symTex: Record<string, string> = {}): string {
  try {
    return math.parse(normalizeFormula(expr)).toTex({ parenthesis: 'auto', implicit: 'hide', handler: (n: any) => (n.isSymbolNode ? symTex[n.name] ?? varTex(n.name) : undefined) }).replace(/\\log_\{10\}/g, '\\lg ')
  } catch {
    return expr
  }
}
