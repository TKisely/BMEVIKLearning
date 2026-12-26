// Guided exam tasks: turn a content exercise into small tap steps.
// A number step whose explain follows "**Képlet:** $L=R$ … **Behelyettesítés:** $x\mapsto v$ …"
// becomes: build the formula from symbol tiles -> substitute values (with the right unit) -> calculator.
// Pure module: used by scripts/build-data.ts at build time and by the Lab island in the browser.

// ---------------- calculator ----------------
// Own parser, no eval. Syntax: digits, decimal comma, E (·10ⁿ), + − × ÷ ^ ( ) √ π,
// functions lg ln ld, SI prefixes as postfix multipliers (105,3M = 105,3·10⁶).
export const CPF: Record<string, number> = { p: 1e-12, n: 1e-9, 'µ': 1e-6, m: 1e-3, k: 1e3, M: 1e6, G: 1e9 }
// abs, fl (floor) and ce (ceil) have no key: only prefilled expressions use them.
// Angles are in degrees, as in the exam solutions (arc functions return degrees). Longer names first.
const DEG = Math.PI / 180
const FUN: Record<string, (x: number) => number> = {
  arcsin: (x) => Math.asin(x) / DEG, arccos: (x) => Math.acos(x) / DEG, arctg: (x) => Math.atan(x) / DEG,
  sin: (x) => Math.sin(x * DEG), cos: (x) => Math.cos(x * DEG), tg: (x) => Math.tan(x * DEG), exp: Math.exp,
  lg: Math.log10, ln: Math.log, ld: Math.log2, abs: Math.abs, fl: Math.floor, ce: Math.ceil,
}

export function calcEval(src: string): number | null {
  let i = 0
  const peek = () => src[i]
  const fnAt = () => Object.keys(FUN).find((f) => src.startsWith(f, i))
  const startsPrimary = () => { const c = peek(); return !!c && (/[\d(√π]/.test(c) || !!fnAt()) }
  const num = (): number => {
    let s = ''
    while (/[\d,]/.test(peek() ?? '')) s += src[i++]
    if (peek() === 'E') { i++; let e = ''; if (peek() === '−') { e = '-'; i++ } while (/\d/.test(peek() ?? '')) e += src[i++]; s += 'e' + (e === '' || e === '-' ? '0' : e) }
    const v = parseFloat(s.replace(',', '.')); if (isNaN(v)) throw 0; return v
  }
  const primary = (): number => {
    const c = peek()
    const f = fnAt()
    if (f) { i += f.length; return FUN[f](postfix()) }
    if (c === '(') { i++; const v = expr(); if (peek() === ')') i++; return v }
    if (c === '√') { i++; return Math.sqrt(postfix()) }
    if (c === 'π') { i++; return Math.PI }
    if (/[\d,]/.test(c ?? '')) return num()
    throw 0
  }
  const postfix = (): number => { let v = primary(); while (peek() && CPF[peek()] && !fnAt()) v *= CPF[src[i++]]; return v }
  const power = (): number => { const b = postfix(); if (peek() === '^') { i++; return b ** unary() } return b }
  const unary = (): number => { if (peek() === '−') { i++; return -unary() } return power() }
  const term = (): number => {
    let v = unary()
    for (;;) {
      if (peek() === '×') { i++; v *= unary() } else if (peek() === '÷') { i++; v /= unary() } else if (startsPrimary()) v *= unary()
      else return v
    }
  }
  function expr(): number { let v = term(); for (;;) { if (peek() === '+') { i++; v += term() } else if (peek() === '−') { i++; v -= term() } else return v } }
  try { const v = expr(); return i === src.length && isFinite(v) ? v : null } catch { return null }
}

export const calcStr = (v: number) => {
  const a = Math.abs(v)
  if (a === 0) return '0'
  if (a >= 1e-3 && a < 1e6) return String(+v.toPrecision(6)).replace('.', ',').replace('-', '−')
  const e = Math.floor(Math.log10(a)); const m = +(v / 10 ** e).toPrecision(5)
  return String(m).replace('.', ',').replace('-', '−') + 'E' + String(e).replace('-', '−')
}

// ---------------- TeX -> calculator syntax ----------------
// Markers ⟦k⟧ stand for slot k (a variable). texToCalc returns null when the TeX has anything it
// does not understand (leftover letters, subscripts, units): then no numeric check, exact match only.
export const MK = (k: number) => `⟦${k}⟧`

/** wrap in parentheses only when needed: plain numbers, π and whole (…) / f(…) stay as they are */
export function paren(x: string): string {
  if (/^[\d,]+(E−?\d+)?[pnµmkMG]?$|^π$/.test(x)) return x
  const m = x.match(/^(lg|ld|ln|abs|fl|ce|sin|cos|tg|arcsin|arccos|arctg|exp|√)?\(/)
  if (m) {
    let d = 0
    for (let i = m[0].length - 1; i < x.length; i++) {
      if (x[i] === '(') d++
      else if (x[i] === ')') { d--; if (d === 0) return i === x.length - 1 ? x : `(${x})` }
    }
  }
  return `(${x})`
}

export function texToCalc(tex: string, slot?: (k: number) => string | null): string | null {
  const s = tex
    .replace(/\{,\}/g, ',')
    .replace(/\\Bigl|\\Bigr|\\bigl|\\bigr|\\Big|\\big|\\left|\\right/g, '').replace(/\\lfloor/g, '⌊').replace(/\\rfloor/g, '⌋').replace(/\\lceil/g, '⌈').replace(/\\rceil/g, '⌉').replace(/\\lvert|\\rvert|\\vert/g, '|')
    .replace(/\\[,;!:]|\\quad|\\qquad|\\ /g, '')
    .replace(/\\operatorname\{(lg|ld|ln|log|tg|arctg|arcsin|arccos)\}|\\mathrm\{(lg|ld|ln|tg|arctg|arcsin|arccos)\}/g, (_, a, b) => '\\' + (a || b))
    .replace(/\\tan(?![A-Za-z])/g, '\\tg').replace(/\\arctan(?![A-Za-z])/g, '\\arctg').replace(/\^\{\\circ\}|\^\\circ/g, '')
    .replace(/\\log_\{?2\}?/g, '⒟').replace(/\\log_\{?10\}?/g, '⒧').replace(/\\lg(?![A-Za-z])/g, '⒧').replace(/\\ld(?![A-Za-z])/g, '⒟').replace(/\\ln(?![A-Za-z])/g, '⒩')
    .replace(/\s+/g, '')
  let i = 0
  const fail = () => { throw 0 }
  const group = (): string => { // {…} or a single token
    if (s[i] === '{') { i++; const r = seq('}'); i++; return r }
    if (/\d/.test(s[i] ?? '')) return s[i++]
    return atom()
  }
  const atom = (): string => {
    const c = s[i]
    if (c === undefined) fail()
    if (c === '⟦') { const j = s.indexOf('⟧', i); const k = +s.slice(i + 1, j); i = j + 1; const v = slot ? slot(k) : null; if (v == null) fail(); return paren(v!) }
    if (c === '{') { i++; const r = seq('}'); i++; return paren(r) }
    if (c === '⒧' || c === '⒟' || c === '⒩') { i++; const a = atomPow(); return `${c === '⒧' ? 'lg' : c === '⒟' ? 'ld' : 'ln'}(${a})` }
    if (c === '⌊') { i++; const r = seq('⌋'); i++; return 'fl(' + r + ')' }
    if (c === '⌈') { i++; const r = seq('⌉'); i++; return 'ce(' + r + ')' }
    if (c === '|') { i++; const r = seq('|'); i++; return 'abs(' + r + ')' }
    if (c === '(' || c === '[') { i++; const r = seq(c === '(' ? ')' : ']'); i++; return `(${r})` }
    if (/\d/.test(c)) { let r = ''; while (/[\d,.]/.test(s[i] ?? '')) r += s[i++]; return r.replace('.', ',') }
    if (c === '\\') {
      const m = s.slice(i).match(/^\\([A-Za-z]+)/); if (!m) fail()
      const cmd = m![1]; i += m![0].length
      if (cmd === 'frac' || cmd === 'dfrac' || cmd === 'tfrac') { const a = group(); const b = group(); const r = `${paren(a)}÷${paren(b)}`; return s[i] === '^' ? `(${r})` : r }
      if (cmd === 'sqrt') {
        if (s[i] === '[') { i++; const n = seq(']'); i++; const a = group(); return `${paren(a)}^(1÷${paren(n)})` }
        return '√' + paren(group())
      }
      if (cmd === 'pi') return 'π'
      if (['sin', 'cos', 'tg', 'arcsin', 'arccos', 'arctg'].includes(cmd)) { const a = atomPow(); return `${cmd}(${a})` }
      if (cmd === 'exp') return `exp(${atomPow()})`
      if (cmd === 'mathrm' || cmd === 'text') fail()
      return fail()
    }
    if (c === 'e' && s[i + 1] === '^') { i += 2; return `exp(${group()})` } // e^x when e is not a substituted variable
    if (c === 'c' && !/[A-Za-z]/.test(s[i + 1] ?? '')) { i++; return '(3E8)' } // speed of light when not a substituted variable
    return fail()
  }
  const atomPow = (): string => { let a = atom(); while (s[i] === '^') { i++; a = `${paren(a)}^${paren(group())}` } return a }
  function seq(end?: string): string {
    let out = ''
    while (i < s.length && s[i] !== end) {
      const c = s[i]
      if (c === '+') { out += '+'; i++ } else if (c === '-') { out += '−'; i++ } else if (c === '/') { out += '÷'; i++ } else if (c === '*') { out += '×'; i++ }
      else if (s.startsWith('\\cdot', i)) { out += '×'; i += 5 } else if (s.startsWith('\\times', i)) { out += '×'; i += 6 }
      else if (c === '^') { i++; out += '^' + paren(group()); if (/^[\d,]/.test(s[i] ?? '')) out += '×' }
      else { const a = atom(); out += (/[\d,pnµmkMG]$/.test(out) && /^[\d,]/.test(a) ? '×' : '') + a }
    }
    if (end && s[i] !== end) fail()
    return out
  }
  try {
    const r = seq()
    return calcEval(r) === null && !slot ? null : r
  } catch { return null }
}

// ---------------- units ----------------
const PREF: Record<string, number> = { T: 1e12, G: 1e9, M: 1e6, k: 1e3, m: 1e-3, µ: 1e-6, μ: 1e-6, u: 1e-6, n: 1e-9, p: 1e-12 }
const BASES = ['Hz', 'N', 'As', 'Vs', 'Wb', 'Bd', 'bit/s', 'bit', 'byte', 'B', 'V', 'A', 'W', 'Ω', 'F', 'H', 'T', 'S', 'm', 's', 'J', 'C', 'Pa', 'V/m', 'A/m', 'W/m2', 'W/m^2']
const NOPREFIX = ['dB', 'dBm', 'dBW', 'dBi', 'dBµV', 'Erl', '%', '°', 'rad', 'perc', 'óra', 'hívás/óra', 'm²', 'km^2', 'km²', 'km', '']
export function unitOf(u: string): { f: number; base: string; prefixable: boolean } {
  const t = u.trim()
  if (NOPREFIX.includes(t)) return { f: 1, base: t, prefixable: false }
  if (BASES.includes(t)) return { f: 1, base: t, prefixable: true }
  for (const b of BASES) if (t.endsWith(b) && t.length - b.length === 1 && PREF[t[0]] !== undefined) return { f: PREF[t[0]], base: b, prefixable: true }
  if (/^c(m|m\^?[23²³])$/.test(t)) { const n = /[2²]/.test(t) ? 2 : /[3³]/.test(t) ? 3 : 1; return { f: 1e-2 ** n, base: 'm' + (n > 1 ? '^' + n : ''), prefixable: false } }
  // a quotient of units, each side may have a prefix: kV/cm, pC/m, pC/m^3
  const q = t.match(/^([^/]+)\/([^/]+)$/)
  if (q && !BASES.includes(t)) {
    const pow = (x: string) => { const m = x.match(/^(.*?)\^?([23²³])$/); return m ? [m[1], /[2²]/.test(m[2]) ? 2 : 3] as const : [x, 1] as const }
    const [db, dn] = pow(q[2])
    const a = unitOf(q[1]), b = unitOf(db)
    if ((a.f !== 1 || b.f !== 1) && (a.prefixable || a.f !== 1) && (b.prefixable || b.f !== 1)) return { f: a.f / b.f ** dn, base: a.base + '/' + b.base + (dn > 1 ? '^' + dn : ''), prefixable: false }
  }
  return { f: 1, base: t, prefixable: false }
}
/** "$…\ \mathrm{MHz}$" unit text -> plain unit "MHz" */
const unitTexToText = (u: string) => u.replace(/\\mu\s*/g, 'µ').replace(/\\Omega/g, 'Ω').replace(/\\%/g, '%').replace(/\^\{?2\}?/g, '^2').replace(/[{}\\\s]/g, '').replace(/^mathrm|^text/, '')

// ---------------- guided data ----------------
export type GTile = { tex: string; calc: string | null }
export type GNum = {
  kind: 'num'; prompt: string; explain: string
  lhs?: string; rel?: string; rhs?: string; vars?: string[]; ftiles?: string[]; rhsCalc?: boolean
  /** short formulas: the operators are slots too. orhs numbers every slot left to right, oslot maps it to a var (k) or an operator (vars.length + j) */
  orhs?: string; oslot?: number[]; ops?: string[]
  vals?: GTile[]; units?: string[]; vtiles?: GTile[]
  prefill: string; si: boolean
  /** formula in words: concept name of the left side and of each slot variable */
  wl?: string; wv?: (string | null)[]
  /** other correct forms of the same formula (a chain "n_k = n_c/N = T/T_k"): each overrides rhs, vars, values, prefill */
  forms?: GForm[]
  unit: string; value: number; tol: number; alt: number[]; mistakes: { v: number; unit: string; msg: string }[]
}
export type GForm = Pick<GNum, 'rhs' | 'vars' | 'rhsCalc' | 'vals' | 'units' | 'vtiles' | 'prefill' | 'si' | 'wl' | 'wv'>
/** the step as played in one of its forms (-1 or out of range: the main one) */
export const inForm = (s: GNum, k: number): GNum => (k >= 0 && s.forms?.[k] ? { ...s, ...s.forms[k], forms: s.forms } : s)
export type GChoice = { kind: 'choice' | 'multi'; boxes?: boolean; prompt: string; explain: string; opts: { text?: string; html: string; ok: boolean; why?: string }[] }
export type GTerm = { kind: 'term'; prompt: string; explain: string; accept: string[]; display: string; choices?: string[]; bits?: boolean; keys?: string[]; cols?: number }
export type GFormula = { kind: 'formula'; prompt: string; explain: string; expr: string; vars: Record<string, [number, number]>; symTex?: Record<string, string>; html: string }
export type GSelf = { kind: 'self'; prompt: string; explain: string; answer: string }
export type GStep = GNum | GChoice | GTerm | GFormula | GSelf
export type GTask = { id: string; tipus: string; title: string; group: string; statement: string; practice?: { h: string; t: string; note?: string }[]; tema?: string[]; steps: (GStep & { sid?: string })[] }

/** split at a character outside braces */
export function splitTop(t: string, ch: string): string[] {
  const out: string[] = []
  let d = 0, last = 0
  for (let i = 0; i < t.length; i++) {
    // escaped characters (\, \{ \} \;) are TeX, never separators or braces
    if (t[i] === '\\') { if (/[^a-zA-Z]/.test(t[i + 1] ?? '')) i++; continue }
    if (t[i] === '{') d++
    else if (t[i] === '}') d--
    else if (d === 0 && t[i] === ch && !/\d/.test(t[i + 1] ?? '')) { out.push(t.slice(last, i)); last = i + 1 }
  }
  out.push(t.slice(last))
  // a trailing spacing command left over (\, \; \quad) is not part of the formula
  return out.map((x) => x.trim().replace(/(\\[,;:! ]|\\q?quad|\\)+$/, '').trim()).filter(Boolean)
}

/** split "L=R=…" at the first top-level = (or \approx) */
export function splitEq(f: string): [string, string, string] | null {
  let d = 0
  const idx: number[] = []
  for (let i = 0; i < f.length; i++) {
    const c = f[i]
    if (c === '\\' && /[{}]/.test(f[i + 1] ?? '')) { i++; continue }
    if (c === '{') d++
    else if (c === '}') d--
    else if (d === 0) { const r = REL.find((x) => f.startsWith(x, i) && (x[0] !== '\\' || !/[A-Za-z]/.test(f[i + x.length] ?? ''))); if (r) { idx.push(i); i += r.length - 1 } }
  }
  if (!idx.length) return null
  const a = idx[0]
  const rel = REL.find((x) => f.startsWith(x, a))!
  const b = idx[1] ?? f.length
  // "x = … \Rightarrow k" : the consequence after an implication is not part of the right side
  const rhs = cutRhs(f.slice(a + rel.length, b))
  return [f.slice(0, a).trim(), rhs, rel === '\\geq' ? '\\ge' : rel === '\\leq' ? '\\le' : rel]
}
const cutRhs = (x: string) => x.split(/\\(?:Long)?[Rr]ightarrow|\\implies/)[0].trim().replace(/(\\[,;:! ]|\\q?quad|\\)+$/, '').trim()
/** the later right sides of a chain "L = R1 = R2 ≈ 7": only those joined by "=" (they are equal forms of the same formula) */
export function chainRest(f: string): string[] {
  let d = 0
  const cuts: [number, string][] = []
  for (let i = 0; i < f.length; i++) {
    const c = f[i]
    if (c === '\\' && /[{}]/.test(f[i + 1] ?? '')) { i++; continue }
    if (c === '{') d++
    else if (c === '}') d--
    else if (d === 0) { const r = REL.find((x) => f.startsWith(x, i) && (x[0] !== '\\' || !/[A-Za-z]/.test(f[i + x.length] ?? ''))); if (r) { cuts.push([i, r]); i += r.length - 1 } }
  }
  const out: string[] = []
  for (let k = 1; k < cuts.length; k++) {
    if (cuts[k][1] !== '=') break
    const end = cuts[k + 1]?.[0] ?? f.length
    out.push(cutRhs(f.slice(cuts[k][0] + 1, end)))
  }
  return out.filter(Boolean)
}
const REL = ['=', '\\approx', '\\geq', '\\leq', '\\ge', '\\le', '<', '>']

/** normalise TeX so the same symbol is written the same way: f_{v} -> f_v, spaces out */
export const normTex = (t: string) =>
  t.replace(/\s+/g, ' ').replace(/_\{([A-Za-z0-9])\}/g, '_$1').replace(/_\{(\\mathrm\{[^{}]*\})\}/g, '_$1').replace(/\\dfrac|\\tfrac/g, '\\frac').replace(/ (?=[^A-Za-z])|(?<=[^A-Za-z]) /g, '').trim()

/** replace each occurrence of each variable in rhs by its marker, longest names first */
export function markVars(rhs: string, vars: string[]): string | null {
  let out = rhs
  const order = vars.map((v, k) => [v, k] as const).sort((a, b) => b[0].length - a[0].length)
  for (const [v, k] of order) {
    let found = false
    let res = ''
    let i = 0
    while (i < out.length) {
      if (out.startsWith(v, i)) {
        const prev = out[i - 1] ?? ''
        const next = out[i + v.length] ?? ''
        const okPrev = (!/[A-Za-z\\_]/.test(prev) || (/[A-Za-z0-9]/.test(prev) && out[i - 2] === '_') || /^[\\|]/.test(v)) && !/\\(mathrm|text|operatorname)\{[^}]*$/.test(out.slice(0, i))
        const okNext = !/[_'0-9]/.test(next) || (/[}]$/.test(v) && /[0-9]/.test(next))
        if (okPrev && okNext) { res += MK(k); i += v.length; found = true; continue }
      }
      res += out[i++]
    }
    if (!found) return null
    out = res
  }
  return out
}

type Sub = { v: string; num: string; unit: string; calc: string | null; value: number | null; ans?: boolean }
export function parseSubs(explain: string): Sub[] | null {
  const m = explain.match(/\*\*Behelyettesítés:\*\*([\s\S]*?)(?:\*\*Számolva|\n\s*\n|$)/)
  if (!m) return null
  const out: Sub[] = []
  const re = /\$([^$]*?)\\mapsto([^$]*?)\$([^$,;|\n]*)/g
  let r: RegExpExecArray | null
  while ((r = re.exec(m[1]))) {
    const names = splitTop(r[1], ',').map(normTex).filter(Boolean)
    const v = names[0]
    let val = r[2]
    if (val.includes('=')) val = val.slice(val.lastIndexOf('=') + 1)
    let unit = ''
    const um = val.match(/^(.*?)(?:\\[ ,;]|\s)*\\(?:mathrm|text)\{((?:[^{}]|\{[^{}]*\})*)\}\s*$/)
    if (um) { val = um[1]; unit = unitTexToText(um[2]) }
    else {
      const tm = r[3].match(/^\s*([A-Za-zµμΩ°%][A-Za-zµμΩ°%/^²0-9]*)/)
      if (tm && !/^(és|ill|vagy|a|az)$/.test(tm[1])) unit = tm[1]
    }
    val = val.trim().replace(/(\\[ ,;])+$/, '').trim()
    if (!val) return null
    const calc = texToCalc(val)
    const value = calc == null ? null : calcEval(calc)
    for (const n of names) out.push({ v: n, num: val, unit, calc, value })
    void v
  }
  return out.length ? out : null
}

/** the calculator form of a substituted value, in SI: "(105,3)M" */
function siCalc(s: { calc: string | null; unit: string }): string | null {
  if (s.calc == null) return null
  const u = unitOf(s.unit)
  if (u.f === 1) return paren(s.calc)
  const p = Object.entries({ p: 1e-12, n: 1e-9, 'µ': 1e-6, m: 1e-3, k: 1e3, M: 1e6, G: 1e9 }).find(([, f]) => Math.abs(f / u.f - 1) < 1e-9)
  return p ? paren(s.calc) + p[0] : `${paren(s.calc)}×${calcStr(u.f)}`
}

/** ×10^±3 variants of a value: the classic prefix slip */
function shifted(num: string, d: number): GTile {
  const m = num.match(/^(.*?)\\cdot\s*10\^\{?(-?\d+)\}?$/)
  const tex = m ? (+m[2] + d === 0 ? m[1] : `${m[1]}\\cdot10^{${+m[2] + d}}`) : `${num}\\cdot10^{${d}}`
  const c = texToCalc(tex)
  return { tex, calc: c }
}

const near = (a: number, b: number, tol: number) => (b === 0 ? Math.abs(a) < 1e-12 : Math.abs(a - b) / Math.abs(b) <= tol)
export function numberOk(v: number, si: boolean, a: { value: number; unit: string; tol: number; alt: number[] }) {
  const f = unitOf(a.unit).f
  const cands = [a.value, ...a.alt]
  return cands.some((t) => near(v, t, a.tol) || (f !== 1 && near(v / f, t, a.tol)) || (a.unit === '%' && near(v * 100, t, a.tol)))
}

/** build one guided number step; render() is passed in so this module stays free of markdown-it */
export function guideNumber(step: any, explainRaw: string, others: { vars: string[]; subs: Sub[] }, render: (s: string, inline?: boolean) => string): GNum {
  const a = step.answer
  const base: GNum = {
    kind: 'num', prompt: render(step.prompt), explain: render(explainRaw),
    prefill: '', si: false,
    unit: a.unit ?? '', value: a.value, tol: a.tol ?? 0.01, alt: a.alt ?? [],
    mistakes: (step.mistakes ?? []).filter((m: any) => m.when?.kind === 'number').map((m: any) => ({ v: m.when.value, unit: m.when.unit ?? a.unit, msg: render(m.msg, true) })),
  }
  const seg = explainRaw.match(/\*\*Képlet:\*\*([\s\S]*?)(?:\*\*Behelyettesítés|$)/)
  const subs = parseSubs(explainRaw)
  if (!seg || !subs) return base
  const cands = [...seg[1].matchAll(/\$([^$]+)\$/g)].flatMap((m) => splitTop(m[1].replace(/\\quad/g, ','), ','))
  // variables of this step first, then values found in other steps of the same task
  const pool = [...subs, ...others.subs.filter((o) => !subs.some((s) => s.v === o.v))]
  const allVars = [...new Set(pool.map((s) => s.v))]
  // the main form uses given values only, results of earlier questions may appear in the other forms
  const givenVars = [...new Set(pool.filter((s) => !s.ans).map((s) => s.v))]
  type Cand = { lhs: string; rel: string; rhs: string; vars: string[]; score: number }
  let best: Cand | null = null
  const rest: { lhs: string; raw: string }[] = []
  // the unknown's symbol from the prompt ("… ($n_k$)?"), for a formula written without a left side
  const ps = String(step.prompt ?? '').match(/\(\s*\$([^$=]{1,20})\$\s*\)\s*\??\s*$/)
  const lhs0 = ps ? normTex(ps[1]) : 'x'
  for (const c0 of cands) {
    const c = /=|\\approx|\\geq?(?![a-z])|\\leq?(?![a-z])|[<>]/.test(c0) ? c0 : `${lhs0}=${c0}`
    const eq = splitEq(normTex(c))
    if (!eq || !eq[0] || /\\text|[ÁÉÍÓÖŐÚÜŰáéíóöőúüű]/.test(eq[0] + eq[1])) continue
    const links = chainRest(normTex(c))
    for (const x of [eq[1], ...links]) rest.push({ lhs: eq[0], raw: x })
    // any link of a chain may be the main form ("\hat x = A = \sqrt{a^2+b^2}": the last one has the given values)
    for (const rhsRaw of [eq[1], ...links]) {
      if (/\\text|[ÁÉÍÓÖŐÚÜŰáéíóöőúüű]/.test(rhsRaw)) continue
      const own = [...new Set(subs.map((x) => x.v))].filter((v) => markVars(rhsRaw, [v]))
      if (!own.length || !markVars(rhsRaw, own)) continue
      const vs = [...own]
      for (const v of givenVars) if (!vs.includes(v) && markVars(rhsRaw, [v]) && markVars(rhsRaw, [...vs, v])) vs.push(v)
      const score = own.length * 100 + vs.length
      if (!best || score > best.score) best = { lhs: eq[0], rel: eq[2], rhs: markVars(rhsRaw, vs)!, vars: vs, score }
    }
  }
  if (!best || /^⟦\d+⟧$/.test(best.rhs)) return base
  const { lhs } = best
  base.lhs = lhs; base.rel = best.rel
  Object.assign(base, formOf(base, best.rhs, best.vars, pool, others))
  // other forms of the same formula: later links of the chain whose symbols all have values and give the same answer
  const forms: GForm[] = []
  for (const x of rest) {
    if (x.lhs !== lhs || /\\text|[ÁÉÍÓÖŐÚÜŰáéíóöőúüű]/.test(x.raw)) continue
    const vs = allVars.filter((v) => markVars(x.raw, [v]))
    const rhs = vs.length ? markVars(x.raw, vs) : null
    const same = (r2: string, v2: string[]) => r2 === rhs && v2.join('|') === vs.join('|')
    if (!rhs || /^⟦\d+⟧$/.test(rhs) || same(base.rhs!, base.vars!) || forms.some((f) => same(f.rhs!, f.vars!))) continue
    // a form that still holds the unknown itself is a rearrangement, not another way to compute it
    if (vs.some((v) => markVars(lhs, [v]))) continue
    if (/[A-Za-z]/.test(rhs.replace(/⟦\d+⟧/g, '').replace(/\\[A-Za-z]+/g, '').replace(/_\{?\d+\}?/g, ''))) continue // a symbol without a value
    const f = formOf(base, rhs, vs, pool, others)
    if (f.prefill) forms.push(f)
  }
  if (forms.length) {
    // the formula tiles hold the symbols of every form, so any of them can be built
    const all = [...new Set([...base.vars!, ...forms.flatMap((f) => f.vars!)])]
    const dis = others.vars.filter((v) => !all.includes(v) && v !== lhs).slice(0, Math.max(0, 4 - all.length))
    base.ftiles = [...all, ...dis]
    base.forms = forms
  }
  withOps(base)
  return base
}

export const OP_TILES = ['+', '-', '\\cdot', '/']
/** A short formula like f_v+f_KF is no task with only its symbols to place: the operators become slots as well. */
export function withOps(g: GNum) {
  if (!g.rhs || !g.vars || g.forms?.length || g.vars.length > 3) return
  const t = g.rhs
  const parts: string[] = []
  const ops: string[] = []
  let d = 0, last = 0
  for (let i = 0; i < t.length; i++) {
    const c = t[i]
    if (c === '{' || c === '(' || c === '[') d++
    else if (c === '}' || c === ')' || c === ']') d--
    else if (d === 0 && i > 0) {
      const op = c === '+' || c === '-' ? c : t.startsWith('\\cdot', i) && !/[a-z]/i.test(t[i + 5] ?? '') ? '\\cdot' : null
      const L = t.slice(last, i), R = op ? t.slice(i + op.length) : ""
      // between two slots, or a slot and a plain number (⟦0⟧-1, 2⟦0⟧+1)
      if (op && /(⟧|\d)\s*$/.test(L) && /^\s*(⟦|\d)/.test(R) && (/⟧\s*$/.test(L) || /^\s*⟦/.test(R))) { parts.push(t.slice(last, i)); ops.push(op); last = i + op.length; i += op.length - 1 }
    }
  }
  if (!ops.length) return
  parts.push(t.slice(last))
  const nv = g.vars.length
  let orhs = ''
  parts.forEach((p, j) => { orhs += p; if (j < ops.length) orhs += `⟦o${j}⟧` })
  // renumber every slot left to right
  const oslot: number[] = []
  orhs = orhs.replace(/⟦(o?)(\d+)⟧/g, (_, o, k) => { oslot.push(o ? nv + +k : +k); return `⟦${oslot.length - 1}⟧` })
  g.orhs = orhs; g.oslot = oslot; g.ops = ops
}

/** one form of a formula: slots, value tiles and the calculator prefill */
function formOf(base: GNum, rhs: string, vars: string[], pool: Sub[], others: { vars: string[]; subs: Sub[] }): GForm & { ftiles: string[] } {
  const sub = vars.map((v) => pool.find((s) => s.v === v)!)
  const probes = [vars.map((_, k) => 1.3 + 0.7 * k), vars.map((_, k) => 0.2 + 0.1 * k), vars.map((_, k) => 3 + 2 * k), vars.map((_, k) => 0.3 + 2.1 * k)]
  const rhsCalc = probes.some((p) => { const rc = texToCalc(rhs, (k) => calcStr(p[k])); return rc !== null && calcEval(rc) !== null })
  // formula tiles: the variables plus up to two real symbols from other steps of the same task
  const dis = others.vars.filter((v) => !vars.includes(v) && v !== base.lhs).slice(0, Math.max(1, 4 - vars.length))
  const f: GForm & { ftiles: string[] } = { rhs, vars, rhsCalc, ftiles: [...vars, ...dis], prefill: '', si: false }
  // substitution: values without unit, the box caption says the unit
  if (sub.every((s) => s && s.calc !== null)) {
    f.vals = sub.map((s) => ({ tex: s.num, calc: s.calc }))
    f.units = sub.map((s) => s.unit)
    const tiles: GTile[] = [...f.vals]
    for (const s of sub) if (unitOf(s.unit).prefixable || /10\^/.test(s.num)) tiles.push(shifted(s.num, sub.length > 2 ? 3 : (s.num.length % 2 ? 3 : -3)))
    for (const o of others.subs) if (!o.ans && tiles.length < Math.max(4, sub.length + 2) && o.calc && !tiles.some((t) => t.tex === o.num)) tiles.push({ tex: o.num, calc: o.calc })
    if (tiles.length < 3) for (const s of sub) if (tiles.length < 3) tiles.push(shifted(s.num, 3))
    const seen = new Set<string>()
    f.vtiles = tiles.filter((t) => (seen.has(t.tex) ? false : (seen.add(t.tex), true)))
    // calculator prefill in SI; kept only if it really gives the answer
    if (rhsCalc) {
      const pre = texToCalc(rhs, (k) => siCalc(sub[k]))
      const v = pre ? calcEval(pre) : null
      if (pre && v !== null && numberOk(v, true, base)) { f.prefill = pre; f.si = true }
    }
  }
  return f
}

/** extra: wrong symbols to offer when the task itself has no other symbols */
export function collectSubs(steps: any[], upto = steps.length, extra: string[] = []): { vars: string[]; subs: Sub[] } {
  const subs = steps.flatMap((s) => (s.answer?.kind === 'number' ? parseSubs(s.explain ?? '') ?? [] : []))
  // results of the earlier questions, named by the symbol in their prompt, after the given values
  for (const s of steps.slice(0, upto)) {
    const m = s.answer?.kind === 'number' && String(s.prompt ?? '').match(/\(\s*\$([^$=]{1,20})\$\s*\)\s*\??\s*$/)
    if (!m) continue
    const v = normTex(m[1])
    if (subs.some((x) => x.v === v)) continue
    const calc = calcStr(s.answer.value)
    subs.push({ v, num: calc.replace('−', '-').replace(',', '{,}'), unit: s.answer.unit ?? '', calc, value: s.answer.value, ans: true })
  }
  return { vars: [...new Set([...subs.filter((x) => !x.ans).map((s) => s.v), ...extra])], subs }
}

export function examGroup(id: string, origin = ''): string {
  if (/^ik-v26/.test(id)) return '2024–26-os vizsgák'
  if (/^ik-v21/.test(id)) return '2021-es vizsgák'
  if (/^ik-e/.test(id)) return 'Elővizsgák (' + (origin.match(/(19|20)\d\d/)?.[0] ?? id.slice(4, 6)) + ')'
  return 'Vizsgafeladatok'
}

// ---------------- checks (shared by the island and the tests) ----------------
const same = (a: number, b: number) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b))
const evalWith = (rhs: string, vals: (string | null)[]) => { const c = texToCalc(rhs, (k) => vals[k]); return c == null ? null : calcEval(c) }
/** formula slots filled with symbol tiles: exact, or numerically equal (a+b = b+a) */
export function checkFormula(s: GNum, fill: string[]): boolean {
  if (fill.every((t, k) => t === s.vars![k])) return true
  if (!s.rhsCalc || !fill.every((t) => s.vars!.includes(t))) return false
  return [0, 1].every((r) => {
    const p = s.vars!.map((_, k) => calcStr(1.7 + 0.9 * k + r * 0.37 * (k + 1) ** 2))
    const want = evalWith(s.rhs!, p)
    const got = evalWith(s.rhs!, fill.map((t) => p[s.vars!.indexOf(t)]))
    return want !== null && got !== null && same(got, want)
  })
}
/** symbols and operators in slots; a symbol that occurs twice has two slots, and both must hold the same tile */
export function checkOps(s: GNum, fill: string[]): boolean {
  const comb: string[] = []
  for (const [i, t] of fill.entries()) { const k = s.oslot![i]; if (comb[k] !== undefined && comb[k] !== t) return false; comb[k] = t }
  const nv = s.vars!.length
  return s.ops!.every((o, j) => comb[nv + j] === o) && checkFormula(s, comb.slice(0, nv))
}
/** substitution slots filled with value tiles */
export function checkSubst(s: GNum, fill: string[]): boolean {
  if (fill.every((t, k) => t === s.vals![k].tex)) return true
  if (!s.rhsCalc) return false
  const byTex = new Map(s.vtiles!.map((t) => [t.tex, t.calc]))
  const want = evalWith(s.rhs!, s.vals!.map((v) => v.calc))
  const got = evalWith(s.rhs!, fill.map((t) => byTex.get(t) ?? null))
  return want !== null && got !== null && same(got, want)
}
export const fillTex = (rhs: string, vals: string[]) => rhs.replace(/⟦(\d+)⟧/g, (_, k) => `{${vals[+k]}}`)

// commands that take an argument or are operators: no multiplication dot next to them
const NO_DOT_BEFORE = new Set(['cdot', 'times', 'div', 'sqrt', 'frac', 'dfrac', 'tfrac', 'left', 'right', 'pm', 'mp', 'ln', 'lg', 'log', 'ld', 'sin', 'cos', 'tg', 'ctg', 'tan', 'cot', 'arcsin', 'arccos', 'arctg', 'arctan', 'exp', 'sh', 'ch', 'th', 'operatorname', 'mathrm', 'text', 'quad', 'qquad', 'lceil', 'lfloor', 'begin', 'end', 'over', 'lvert', 'lVert', 'langle'])
const NO_DOT_AFTER = new Set(['cdot', 'times', 'div', 'right', 'pm', 'mp', 'quad', 'qquad', 'rceil', 'rfloor', 'end', 'over', 'rvert', 'rVert', 'rangle'])
/**
 * Formula with value slots: juxtaposed factors (4h_1h_2, 2\pi f L) get an explicit \cdot,
 * otherwise substituted numbers run together ("4·50·2" would read 4502).
 */
export function valRhs(rhs: string): string {
  const sp = /^(?:\s|\\[,;:! ])*/
  let out = ''
  let i = 0
  while (i < rhs.length) {
    const m = rhs.slice(i).match(/^⟦\d+⟧/)
    if (!m) { out += rhs[i++]; continue }
    // left side: previous token ends a factor
    const before = out.replace(/(?:\s|\\[,;:! ])+$/, '')
    const cmd = before.match(/\\([A-Za-z]+)$/)
    // \operatorname{ld}x, \mathrm{lg}x, \min_{c} x: a function applied to the slot, not a product
    const fn = before.match(/\\(?:operatorname|mathrm)\{([A-Za-z]+)\}$/) ?? before.match(/\\([A-Za-z]+)(?:_\{[^{}]*\}|_[A-Za-z0-9])?(?:\^\{[^{}]*\}|\^[A-Za-z0-9⟧])?$/)
    const left = fn ? !(NO_DOT_BEFORE.has(fn[1]) || /^(min|max|sum|prod|lim|inf|sup)$/.test(fn[1])) : cmd ? !NO_DOT_BEFORE.has(cmd[1]) : /[0-9A-Za-z⟧)\]}]$/.test(before)
    if (left && !/\\cdot\s*$/.test(before)) out = before + '\\cdot '
    out += m[0]
    i += m[0].length
    // right side: next token starts a factor (a following slot is handled by its own left side)
    const rest = rhs.slice(i)
    const gap = rest.match(sp)![0]
    const nx = rest.slice(gap.length)
    const ncmd = nx.match(/^\\([A-Za-z]+)/)
    // f(\mathbf c) style arguments are function application, not a product
    // \big) \Bigr] closing delimiters: no dot, \big( opening: product
    const sized = nx.match(/^\\[bB]igg?[lr]?\s*(.)/)
    const right = sized ? /[([]/.test(sized[1]) : ncmd ? !NO_DOT_AFTER.has(ncmd[1]) : (/^[0-9A-Za-z(]/.test(nx) && !/^\(\s*\\mathbf/.test(nx)) || /^\\left\(/.test(nx)
    if (right) { out += '\\cdot '; i += gap.length }
  }
  return out
}


/** \frac -> \dfrac where display mode would draw it full size: not inside another fraction, an exponent or an index */
export function displayFracs(t: string): string {
  let out = '', small = 0, args = 0 // small > 0: inside a group drawn in a smaller style, args: arguments left of the last \frac
  const stack: boolean[] = []
  for (let i = 0; i < t.length; ) {
    const cmd = t.slice(i).match(/^\\(?:[A-Za-z]+|.)/)?.[0]
    if (cmd) {
      const script = /[\^_]$/.test(out)
      if (cmd === '\\frac' && !small && !script && !args) { out += '\\dfrac'; args = 2 }
      else { out += cmd; if (args) args-- }
      i += cmd.length
      continue
    }
    const c = t[i++]
    if (c === '{') { const s = args > 0 || /[\^_]$/.test(out); if (args) args--; stack.push(s); if (s) small++ }
    else if (c === '}') { if (stack.pop()) small-- }
    else if (args && c !== ' ') args--
    out += c
  }
  return out
}
