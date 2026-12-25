import { evaluate, parse } from 'mathjs'
import { ALIASES } from './aliases'
import { closeEnough, normTerm } from './normalize'
import { parseUnit, sameDim } from './units'
import type { CheckResult, Expected } from './types'

// ---------------------------------------------------------------- számok

/** A felhasználó által írt számkifejezés: 1,083·10^8 | 108 300 | 2/3 | √2 | 1.5e6 */
export function parseNumberExpr(s: string): number | null {
  let t = s.trim()
  if (!t) return null
  t = t.replace(/(\d)[\s  ](?=\d{3}\b)/g, '$1') // ezres tagolás
  t = t.replace(/(\d),(\d)/g, '$1.$2') // tizedesvessző
  t = t.replace(/[·×⋅]/g, '*').replace(/−|–/g, '-').replace(/√\s*\(?([\d.]+)\)?/g, 'sqrt($1)')
  t = t.replace(/π/g, 'pi')
  try {
    const v = evaluate(t)
    return typeof v === 'number' && isFinite(v) ? v : null
  } catch {
    return null
  }
}

const UL = 'A-Za-zµμΩ°%óöőúüűáéíÓÖŐÚÜŰÁÉÍ'
/** egységtag: betűvel kezdődik, lehet benne szám és ²/³ vagy ^2 (m², m^2, km2, mV²) */
const UTOK = String.raw`[${UL}][${UL}0-9²³]*(?:\^[23])?`
const UNIT_EXPR = String.raw`(?:1\s*\/\s*)?${UTOK}(?:\s*\/\s*${UTOK})*`
const UNIT_TAIL = new RegExp(String.raw`^(.*?[\d)\s.,πe])\s*(${UNIT_EXPR})\s*$`)

/** "108,3 MHz" → { value SI-ben, dim }. Ha nincs egység, az elvárt egységben értelmezzük. */
export function parseQuantity(input: string, defaultUnit: string): { si: number; dim: string; shown: string } | null {
  const s = input.trim().replace(/\s+/g, ' ')
  let numPart = s
  let unitPart = ''
  const m = s.match(UNIT_TAIL)
  if (m && !/^(pi|sqrt|e)$/i.test(m[2])) {
    numPart = m[1]
    unitPart = m[2]
  } else if (/^[%°]$/.test(s.slice(-1))) {
    numPart = s.slice(0, -1)
    unitPart = s.slice(-1)
  }
  const v = parseNumberExpr(numPart)
  if (v === null) return null
  const u = parseUnit(unitPart || defaultUnit)
  if (!u) return null
  return { si: v * u.f, dim: u.dim, shown: `${fmt(v)} ${unitPart || defaultUnit}`.trim() }
}

export function fmt(x: number): string {
  if (x === 0) return '0'
  const a = Math.abs(x)
  const s = a >= 1e-3 && a < 1e7 ? String(+x.toPrecision(6)) : x.toExponential(4)
  return s.replace('.', ',')
}

/** relatív eltérés */
function rel(a: number, b: number): number {
  if (b === 0) return Math.abs(a)
  return Math.abs(a - b) / Math.abs(b)
}

/** automatikus diagnózis, ha a szám rossz */
function diagnoseNumber(user: number, target: number): string | undefined {
  if (target === 0 || user === 0) return undefined
  const r = user / target
  if (rel(user, -target) < 0.02) return 'Az előjel fordított. Nézd meg, melyik mennyiségből melyiket vonod ki.'
  const lg = Math.log10(Math.abs(r))
  if (Math.abs(lg - Math.round(lg)) < 0.01 && Math.round(lg) !== 0)
    return `Nagyságrendi hiba: a válaszod a helyes ${Math.round(lg) > 0 ? '10^' + Math.round(lg) + '-szerese' : '10^' + -Math.round(lg) + '-ad része'}. Ellenőrizd a prefixeket (k, M, m, µ) és a tízes hatványokat a behelyettesítésben.`
  for (const [k, txt] of [[2, 'kétszerese'], [0.5, 'fele'], [4, 'négyszerese'], [0.25, 'negyede']] as const)
    if (rel(r, k) < 0.02) return `A válaszod a helyes ${txt}. Hiányzik vagy fölösleges egy 2-es szorzó (pl. csúcs- vagy effektív érték, ±, kétoldalas sáv)?`
  if (rel(r, Math.SQRT2) < 0.02 || rel(r, Math.SQRT1_2) < 0.02) return 'A válaszod √2-vel tér el: csúcs- és effektív érték keveredhetett.'
  if (rel(user, target) < 0.06) return 'Közel jársz, de pontatlan. Kerekítettél menet közben? Számolj több tizedessel, és csak a végén kerekíts.'
  return undefined
}

/** ha a válasz szöveget is tartalmaz ("igen, 1,5 MHz"), az utolsó szám+egység részt vesszük */
function lastQuantity(input: string): string | null {
  const re = new RegExp(String.raw`[-−]?\d[\d\s.,]*(?:\s*[·*×]\s*10\^\s*[-−]?\d+)?(?:e[-−]?\d+)?\s*(?:${UNIT_EXPR})?`, 'g')
  const all = input.match(re)
  return all ? all[all.length - 1].trim() : null
}

function checkNumber(input: string, exp: Extract<Expected, { kind: 'number' }>): CheckResult {
  // mértékegység nélküli válasznál a "6 A^2", "6A²", "6 A" alakú (szimbolikus egységű) írást is elfogadjuk
  if (exp.unit === '') input = input.replace(/\s*(?:\*\s*)?A\s*(?:\^\s*2|²)?\s*$/, '')
  let q = parseQuantity(input, exp.unit)
  if (!q) {
    const lq = lastQuantity(input)
    if (lq) q = parseQuantity(lq, exp.unit)
  }
  if (!q) return { ok: false, feedback: 'Nem tudtam számként értelmezni. Írj számot, mögé mértékegységet (pl. 108,3 MHz vagy 1,083·10^8 Hz).' }
  const tu = parseUnit(exp.unit)!
  if (!sameDim({ dim: q.dim, f: 1 }, tu)) {
    return { ok: false, parsed: q.shown, feedback: `A mértékegység nem illik: ide ${exp.unit || 'mértékegység nélküli szám'} kell, te ${q.shown.split(' ').slice(1).join(' ') || 'egység nélkül'} írtál.` }
  }
  const target = exp.value * tu.f
  const tol = exp.tol ?? 0.01
  for (const v of [exp.value, ...(exp.alt ?? [])]) {
    const t = v * tu.f
    if (rel(q.si, t) <= tol || Math.abs(q.si - t) < 1e-12) return { ok: true, parsed: q.shown }
  }
  return { ok: false, parsed: q.shown, feedback: diagnoseNumber(q.si, target) }
}

// ---------------------------------------------------------------- fogalmak

function aliasesOf(key: string): string[] {
  return ALIASES[key] ?? [key]
}

export function termMatches(input: string, accept: string[]): boolean {
  const u = normTerm(input)
  if (!u) return false
  const acc = accept.flatMap(aliasesOf).map(normTerm)
  if (acc.includes(u)) return true
  // magyar toldalék: "ms-ban", "MHz-en", "BTS-hez" → pontos egyezés a tő nélkül
  const stem = u.replace(/(ban|ben|ban|on|en|ön|hez|hoz|höz|nal|nel|ra|re)$/, '')
  if (stem !== u && stem.length >= 2 && acc.includes(stem)) return true
  // hálózatnév bármelyik oldalon: "béta HLR" = "HLR_β"
  if (/alfa|beta/.test(u)) {
    const cu = canonNet(input)
    if (accept.flatMap(aliasesOf).some((a) => canonNet(a) === cu)) return true
  }
  // ha pontosan egy másik ismert fogalom, ne fogadjuk el elgépelésként
  const uNoNet = u.replace(/alfa|beta/g, '')
  const accNoNet = acc.map((a) => a.replace(/alfa|beta/g, ''))
  const other = Object.entries(ALIASES).some(
    ([k, als]) => !accept.includes(k) && als.some((al) => { const n = normTerm(al); return n === u || (uNoNet !== u && n === uNoNet && !accNoNet.includes(n)) }),
  )
  if (other) return false
  return acc.some((a) => closeEnough(u, a))
}

/** hálózatelem + hálózat bármilyen sorrendben: "béta BSC", "BSC_β", "BSCbeta", "β-BSC" → "bsc|beta" */
function canonNet(s: string): string {
  let t = normTerm(s)
  let net = ''
  const m = t.match(/alfa|beta/)
  if (m) {
    net = m[0]
    t = t.replace(m[0], '')
  }
  return `${t}|${net}`
}

const NUM_ITEM = /^[-+−]?\d+(?:[.,]\d+)?$/

function itemMatches(input: string, accept: string[]): boolean {
  // számlista eleme: a beírt szám (esetleg egységgel: "18 kHz") pontosan egyezzen, elgépelés-tűrés nélkül
  if (accept.length && accept.every((a) => NUM_ITEM.test(a.trim()))) {
    const m = input.trim().match(/^[-+−]?\d+(?:[.,]\d+)?/)
    if (!m) return false
    const v = Number(m[0].replace(',', '.').replace('−', '-'))
    return accept.some((a) => Math.abs(Number(a.replace(',', '.').replace('−', '-')) - v) <= 1e-9 * Math.max(1, Math.abs(v)))
  }
  if (termMatches(input, accept)) return true
  const cu = canonNet(input)
  for (const a of accept) {
    const ca = canonNet(a)
    if (ca === cu) return true
    const [el, net] = ca.split('|')
    const [uel, unet] = cu.split('|')
    if (net === unet && aliasesOf(el).some((al) => closeEnough(uel, normTerm(al)))) return true
  }
  return false
}

function checkSet(input: string, exp: Extract<Expected, { kind: 'set' }>): CheckResult {
  const parts = input.split(/,(?!\d)|[;\n]|\s+és\s+|\s+\+\s+/).map((p) => p.trim()).filter(Boolean)
  const found = exp.items.map(() => false)
  const extra: string[] = []
  for (const p of parts) {
    const i = exp.items.findIndex((acc, k) => !found[k] && itemMatches(p, acc))
    if (i >= 0) found[i] = true
    else if (!(exp.optional ?? []).some((acc) => itemMatches(p, acc))) extra.push(p)
  }
  const missing = exp.items.filter((_, k) => !found[k]).length
  if (!missing && !extra.length) return { ok: true }
  const fb: string[] = []
  if (missing) fb.push(`${missing} elem hiányzik a felsorolásból.`)
  if (extra.length) fb.push(`Ezek nem tartoznak ide: ${extra.join(', ')}.`)
  return { ok: false, feedback: fb.join(' ') }
}

// ---------------------------------------------------------------- képletek

/** jelnév egységes alakja: f_{LO} → fLO, f_LO → fLO; görög betű → név */
function normSymbol(name: string): string {
  return name.replace(/_/g, '')
}

function prepFormula(s: string): string {
  let t = s.trim()
  t = t.replace(/\\(cdot|times)/g, '*').replace(/[·×⋅]/g, '*').replace(/−|–/g, '-')
  t = t.replace(/\\sqrt\{([^{}]*)\}/g, 'sqrt($1)').replace(/√\s*([A-Za-z0-9_.]+)/g, 'sqrt($1)').replace(/√/g, 'sqrt')
  for (let k = 0; k < 3; k++) t = t.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)')
  t = t.replace(/\\Delta\s*/g, 'Delta').replace(/\\Gamma|Γ/g, 'G').replace(/\\Phi|Φ/g, 'Phi').replace(/\\left|\\right/g, '')
  t = t.replace(/\|([^|]+)\|/g, 'abs($1)')
  t = t.replace(/\\hat\s*\{?\s*([A-Za-z])\s*\}?/g, '$1').replace(/Û/g, 'U').replace(/\\(?:text|mathrm)\{([^{}]*)\}/g, '$1')
  t = t.replace(/[{}\\]/g, '')
  t = t.replace(/(\d),(\d)/g, '$1.$2')
  t = t.replace(/²/g, '^2').replace(/³/g, '^3')
  t = t.replace(/(?:Δ|Delta)\s+(?=[A-Za-z])/g, 'Delta')
  t = t.replace(/Δ/g, 'Delta').replace(/φ/g, 'phi').replace(/λ/g, 'lambda').replace(/β/g, 'beta').replace(/π/g, 'pi')
  t = t.replace(/α/g, 'alpha').replace(/γ/g, 'gamma').replace(/τ/g, 'tau').replace(/σ/g, 'sigma').replace(/ω/g, 'omega')
  t = t.replace(/η/g, 'eta').replace(/θ/g, 'theta').replace(/δ/g, 'delta').replace(/ε/g, 'epsilon').replace(/ρ/g, 'rho')
  t = t.replace(/(?<![A-Za-z])ld\(/g, 'log2(').replace(/(?<![A-Za-z])lg\(/g, 'log10(').replace(/(?<![A-Za-z])ln\(/g, 'log(')
  t = t.replace(/(?<![A-Za-z])arctg\(/g, 'atan(').replace(/(?<![A-Za-z])tg\(/g, 'tan(')
  return t
}

const FUNCS = new Set(['sqrt', 'log', 'log2', 'log10', 'sin', 'cos', 'tan', 'atan', 'exp', 'abs', 'pi', 'e'])

function compileFormula(s: string) {
  const node = parse(prepFormula(s)).transform((n) => {
    if (n.type === 'SymbolNode' && !FUNCS.has((n as unknown as { name: string }).name)) {
      const sn = n as unknown as { name: string }
      sn.name = normSymbol(sn.name)
    }
    return n
  })
  return node
}

function symbols(node: ReturnType<typeof compileFormula>): string[] {
  const out = new Set<string>()
  node.traverse((n, _p, parent) => {
    const name = (n as unknown as { name?: string }).name
    const isFnName = parent && parent.type === 'FunctionNode' && (parent as unknown as { fn: unknown }).fn === n
    if (n.type === 'SymbolNode' && name && !FUNCS.has(name) && !isFnName) out.add(name)
  })
  return [...out]
}

/** ismeretlen azonosító, ami ismert jelek összeírása (ij, fKF2…): szorzatra bontjuk */
function splitJoined(t: string, names: string[]): string {
  const sorted = [...names, 'pi'].sort((a, b) => b.length - a.length)
  return t.replace(/[A-Za-z_][A-Za-z0-9_]*/g, (id) => {
    const n = normSymbol(id)
    if (names.includes(n) || FUNCS.has(id)) return id
    const parts: string[] = []
    let rest = n
    while (rest) {
      const hit = sorted.find((v) => rest.startsWith(v))
      if (!hit) return id
      parts.push(hit)
      rest = rest.slice(hit.length)
    }
    return parts.join('*')
  })
}

function checkFormula(input: string, exp: Extract<Expected, { kind: 'formula' }>): CheckResult {
  let user
  const names = Object.keys(exp.vars).map(normSymbol)
  try {
    user = compileFormula(splitJoined(prepFormula(input), names))
  } catch {
    return { ok: false, feedback: 'Nem tudtam képletként értelmezni. Használj * jelet a szorzásra, ^ jelet a hatványra, pl. fbe + 2*fKF.' }
  }
  const ref = compileFormula(exp.expr)
  const varNames = Object.keys(exp.vars).map(normSymbol)
  const unknown = symbols(user).filter((v) => !varNames.includes(v))
  if (unknown.length) return { ok: false, feedback: `Ismeretlen jel: ${unknown.join(', ')}. Ezeket a jeleket használhatod: ${Object.keys(exp.vars).join(', ')}.` }
  const uc = user.compile()
  const rc = ref.compile()
  for (let k = 0; k < 6; k++) {
    const scope: Record<string, number> = {}
    for (const [v, [lo, hi]] of Object.entries(exp.vars)) scope[normSymbol(v)] = lo + Math.random() * (hi - lo)
    let a: number, b: number
    try {
      a = uc.evaluate(scope)
      b = rc.evaluate(scope)
    } catch {
      return { ok: false, feedback: 'A képletet nem tudtam kiértékelni.' }
    }
    if (typeof a !== 'number' || !isFinite(a) || rel(a, b) > 1e-6) return { ok: false, feedback: 'A képlet nem egyezik a helyessel.' }
  }
  return { ok: true }
}

// ---------------------------------------------------------------- közös

function matchesExpected(input: string, exp: Expected): CheckResult {
  switch (exp.kind) {
    case 'number':
      return checkNumber(input, exp)
    case 'term':
      return { ok: termMatches(input, exp.accept) }
    case 'set':
      return checkSet(input, exp)
    case 'formula':
      return checkFormula(input, exp)
    case 'choice': {
      const i = Number(input)
      const opt = exp.options[i]
      if (!opt) return { ok: false }
      return opt.correct ? { ok: true } : { ok: false, feedback: opt.why }
    }
  }
}

/** A lépés ellenőrzése: először a célzott tipikus hibák, aztán az elvárt válasz, végül automatikus diagnózis. */
export function checkAnswer(input: string, exp: Expected, mistakes: { when: Expected; msg: string }[] = []): CheckResult {
  const res = matchesExpected(input, exp)
  if (res.ok) return res
  for (const m of mistakes) {
    // a tipikus hibát szigorúbban nézzük (0,5 %), hogy ne nyelje el a közeli helyes választ
    const w = m.when.kind === 'number' ? { ...m.when, tol: m.when.tol ?? 0.005 } : m.when
    if (matchesExpected(input, w).ok) return { ok: false, parsed: res.parsed, feedback: m.msg }
  }
  if (exp.kind === 'term' && !res.feedback) return { ok: false, feedback: 'Nem ezt vártam. Kérj tippet, ha elakadtál.' }
  return res
}
