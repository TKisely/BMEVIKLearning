// Képletgyakorló: a Képletgyűjtemény képleteiből gyakorlókártyák.
// Minden képlet részekre bomlik (\quad-dal elválasztott egyenletek), mindegyik rész egy kártya: „bal oldal = ?”.
// Ha a jobb oldal gépileg értelmezhető, a beírt képletet véletlen behelyettesítéssel ellenőrizzük (algebrailag
// egyenértékű alak is jó); ha nem (egyenlőtlenség, összeg, kerekítés, szöveg…), önértékelő kártya lesz.

import { parse, type MathNode } from 'mathjs'
import type { Keplet, KepletTema } from './types'

export interface Jel { id: string; tex: string; nev: string }

export interface KepletKartya {
  id: string
  tema: number
  cim: string
  /** a rész sorszáma / részek száma (ha a képlet több egyenletből áll) */
  resz?: [number, number]
  keplet: Keplet
  /** a teljes rész TeX-ben (a helyes válasz megjelenítéséhez) */
  tex: string
  /** bal oldal TeX-ben (a beviteli mező előtt); üres, ha nincs egyenlőségjel */
  bal: string
  /** gépileg ellenőrizhető jobb oldalak (mathjs-kifejezés, a jelek azonosítóival) */
  jobb: string[]
}

// ───────────── jelek azonosítója ─────────────

const EKEZET: Record<string, string> = { á: 'a', é: 'e', í: 'i', ó: 'o', ö: 'o', ő: 'o', ú: 'u', ü: 'u', ű: 'u', Á: 'A', É: 'E', Í: 'I', Ó: 'O', Ö: 'O', Ő: 'O', Ú: 'U', Ü: 'U', Ű: 'U' }

/** TeX-jelből beírható azonosító: P_R, h_T, lambda, U_eff, a_sz, Phi_D, x_hat, L_bar, P_Rmin… */
export function jelAzon(tex: string): string {
  let t = tex.trim()
  t = t.replace(/\\textcolor\{[^}]*\}\{([^{}]*)\}/g, '$1').replace(/\\color\{[^}]*\}/g, '')
  t = t.replace(/\\(?:mathrm|text|operatorname|mathit|boldsymbol)\{([^{}]*)\}/g, '$1')
  let utotag = ''
  t = t.replace(/\\hat\s*\{?\s*([A-Za-z])\s*\}?/g, (_m, x) => { utotag = 'hat'; return x })
  t = t.replace(/\\bar\s*\{?\s*([A-Za-z])\s*\}?/g, (_m, x) => { utotag = 'bar'; return x })
  t = t.replace(/\\(max|min)\b/g, '$1')
  t = t.replace(/\\([A-Za-z]+)/g, '$1')
  t = t.replace(/[áéíóöőúüűÁÉÍÓÖŐÚÜŰ]/g, (c) => EKEZET[c])
  t = t.replace(/-/g, 'm').replace(/[{}\s,.\\]/g, '')
  const [fej, ...rest] = t.split('_')
  let id = fej + (rest.length ? '_' + rest.join('') : '')
  if (utotag) id += (id.includes('_') ? '' : '_') + utotag
  id = id.replace(/[^A-Za-z0-9_]/g, '')
  return /^[A-Za-z]/.test(id) ? id : 'x' + id
}

/** műveleti jelek és állandók, amelyek a jeltáblában szerepelnek, de nem változók */
const NEM_JEL = /^\\(?:oplus|bmod|sum|cdot|times|le|ge|leq|geq|lfloor|rfloor|lceil|rceil|mid|Rightarrow|pi|binom|min|max|int)\b|^[⊕∑]$/

/** egy téma összes jele (azonosító szerint egyedi), a képletgyűjtemény sorrendjében */
export function temaJelek(t: KepletTema): Jel[] {
  const out: Jel[] = []
  for (const k of t.kepletek) for (const [tex, nev] of k.jel) {
    if (NEM_JEL.test(tex.trim())) continue
    const id = jelAzon(tex)
    if (!out.some((j) => j.id === id)) out.push({ id, tex, nev })
  }
  return out
}

// ───────────── TeX → mathjs ─────────────

class NemErtelmezheto extends Error {}

/** a színezés, térközök és méretezők eltávolítása */
function tisztit(tex: string): string {
  let t = tex
  for (let k = 0; k < 3; k++) t = t.replace(/\\textcolor\{[^}]*\}\{((?:[^{}]|\{[^{}]*\})*)\}/g, '$1')
  t = t.replace(/\\color\{[^}]*\}/g, '')
  t = t.replace(/\{,\}/g, '.')
  t = t.replace(/\\(?:displaystyle|left|right|bigl|bigr|Bigl|Bigr|big|Big)(?![A-Za-z])/g, '')
  t = t.replace(/\\[,;!:> ]/g, ' ').replace(/~/g, ' ')
  t = t.replace(/\s*\[\\mathrm\{[^}]*\}\]\s*$/, '')
  return t
}

/** top-szintű részekre bontás \quad / \qquad mentén */
export function reszekre(tex: string): string[] {
  const t = tisztit(tex)
  const out: string[] = []
  let depth = 0
  let cur = ''
  for (let i = 0; i < t.length; i++) {
    const c = t[i]
    if (c === '{') depth++
    if (c === '}') depth--
    if (depth === 0 && t.startsWith('\\qquad', i)) { out.push(cur); cur = ''; i += 5; continue }
    if (depth === 0 && t.startsWith('\\quad', i)) { out.push(cur); cur = ''; i += 4; continue }
    cur += c
  }
  out.push(cur)
  return out.map((s) => s.trim().replace(/^,|,$/g, '').trim()).filter(Boolean)
}

/** top-szintű egyenlőségjelek mentén */
function egyenlosegek(s: string): string[] {
  const out: string[] = []
  let depth = 0
  let cur = ''
  for (const c of s) {
    if (c === '{') depth++
    if (c === '}') depth--
    if (depth === 0 && c === '=') { out.push(cur.trim()); cur = ''; continue }
    cur += c
  }
  out.push(cur.trim())
  return out
}

const FUGGVENY: Record<string, string> = { lg: 'log10', ln: 'log', sin: 'sin', cos: 'cos', tg: 'tan', tan: 'tan', arcsin: 'asin', arctg: 'atan', exp: 'exp' }

/** a jelek TeX-alakjait §i§ helyőrzőkre cseréli (leghosszabb előre) */
function helyorzok(s: string, jelek: Jel[]): string {
  const sorrend = jelek.map((j, i) => ({ tex: tisztit(j.tex).trim(), i })).filter((x) => x.tex).sort((a, b) => b.tex.length - a.tex.length)
  let t = s
  for (const { tex, i } of sorrend) {
    // a jel nem lehet egy hosszabb parancs eleje (\lambda vs \lambda_1 kezelve a hossz szerinti sorrenddel)
    const esc = tex.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const kov = /^\\[A-Za-z]+$/.test(tex) ? '(?![A-Za-z])' : ''
    const elozo = /^[A-Za-z]/.test(tex) ? '(?<![A-Za-z\\\\§])' : '(?<!§)'
    t = t.replace(new RegExp(elozo + esc + kov + '(?!_)', 'g'), ` §${i}§ `)
  }
  return t
}

/** TeX (helyőrzőkkel) → mathjs szöveg; dob, ha nem értelmezhető */
function atalakit(s: string): string {
  let i = 0
  const csoport = (): string => {
    while (s[i] === ' ') i++
    if (s[i] === '{') {
      let d = 1
      const k = ++i
      while (i < s.length && d) { if (s[i] === '{') d++; if (s[i] === '}') d--; i++ }
      return s.slice(k, i - 1)
    }
    if (s[i] === '\\') {
      const m = /^\\[A-Za-z]+/.exec(s.slice(i))
      if (m) { i += m[0].length; return m[0] }
    }
    if (s[i] === '§') { const m = /^§\d+§/.exec(s.slice(i))!; i += m[0].length; return m[0] }
    return s[i++] ?? ''
  }
  /** egy „atom” egy függvény argumentumaként: tört, gyök, csoport, jel, szám */
  const atom = (): string => {
    while (s[i] === ' ') i++
    if (s[i] === '(') {
      let d = 1
      const k = ++i
      while (i < s.length && d) { if (s[i] === '(') d++; if (s[i] === ')') d--; i++ }
      return '(' + atalakit(s.slice(k, i - 1)) + ')'
    }
    const m = /^\\(dfrac|frac|tfrac|sqrt)(?![A-Za-z])/.exec(s.slice(i))
    if (m) { i += m[0].length; return parancs(m[1]) }
    const n = /^\d+(?:\.\d+)?/.exec(s.slice(i))
    if (n) { i += n[0].length; return n[0] }
    return '(' + atalakit(csoport()) + ')'
  }
  const parancs = (nev: string): string => {
    if (nev === 'dfrac' || nev === 'frac' || nev === 'tfrac') { const a = csoport(); const b = csoport(); return `((${atalakit(a)})/(${atalakit(b)}))` }
    if (nev === 'sqrt') {
      while (s[i] === ' ') i++
      if (s[i] === '[') throw new NemErtelmezheto('n-edik gyök')
      return `sqrt(${atalakit(csoport())})`
    }
    if (nev === 'log') {
      if (s.startsWith('_2', i)) { i += 2; return 'log2' + atom() }
      if (s.startsWith('_{2}', i)) { i += 4; return 'log2' + atom() }
      if (s.startsWith('_{10}', i)) { i += 5; return 'log10' + atom() }
      throw new NemErtelmezheto('log')
    }
    if (nev === 'operatorname') { const f = csoport(); if (FUGGVENY[f]) return FUGGVENY[f] + atom(); throw new NemErtelmezheto(f) }
    if (nev === 'mathrm' || nev === 'text') { const f = csoport(); if (FUGGVENY[f]) return FUGGVENY[f] + atom(); throw new NemErtelmezheto(f) }
    if (FUGGVENY[nev]) return FUGGVENY[nev] + atom()
    if (nev === 'cdot' || nev === 'times') return '*'
    if (nev === 'pi') return ' (pi) '
    if (nev === 'lfloor') return 'floor('
    if (nev === 'rfloor' || nev === 'rceil') return ')'
    if (nev === 'lceil') return 'ceil('
    if (nev === 'lvert') return 'abs('
    if (nev === 'rvert') return ')'
    if (nev === 'circ') return ''
    throw new NemErtelmezheto('\\' + nev)
  }
  let out = ''
  let absNyitva = false
  while (i < s.length) {
    const c = s[i]
    if (c === '\\') {
      const m = /^\\([A-Za-z]+)/.exec(s.slice(i))
      if (!m) throw new NemErtelmezheto(s.slice(i, i + 2))
      i += m[0].length
      out += parancs(m[1])
    } else if (c === '{') {
      out += '(' + atalakit(csoport()) + ')'
    } else if (c === '^') {
      i++
      while (s[i] === ' ') i++
      if (s.startsWith('\\circ', i)) { i += 5; continue }
      const g = csoport()
      out += '^(' + (g.startsWith('\\') ? parancsSzoveg(g) : atalakit(g)) + ')'
    } else if (c === '|') {
      out += absNyitva ? ')' : 'abs('
      absNyitva = !absNyitva
      i++
    } else if (c === '§') {
      const m = /^§(\d+)§/.exec(s.slice(i))!
      out += ` (v${m[1]}) `
      i += m[0].length
    } else if (/[0-9.+\-*/() ]/.test(c)) {
      out += c
      i++
    } else if (c === 'e' && !/[A-Za-z]/.test(s[i + 1] ?? '')) {
      out += ' (e) '
      i++
    } else {
      throw new NemErtelmezheto(c)
    }
  }
  return out
  function parancsSzoveg(g: string) { const m = /^\\([A-Za-z]+)$/.exec(g); if (m) return parancs(m[1]); throw new NemErtelmezheto(g) }
}

const MEGENGEDETT_FV = new Set(['floor', 'ceil', 'sqrt', 'log', 'log2', 'log10', 'sin', 'cos', 'tan', 'asin', 'atan', 'exp', 'abs'])

function ellenoriz(node: MathNode) {
  node.traverse((n, _p, parent) => {
    if (n.type === 'SymbolNode') {
      const name = (n as unknown as { name: string }).name
      const fnNev = parent?.type === 'FunctionNode' && (parent as unknown as { fn: unknown }).fn === n
      if (fnNev ? !MEGENGEDETT_FV.has(name) : !/^v\d+$/.test(name) && name !== 'pi' && name !== 'e') throw new NemErtelmezheto(name)
    }
  })
}

/** egy jobb oldal TeX-ből mathjs-kifejezés a téma jeleinek v<i> azonosítóival, vagy null */
export function jobbOldal(tex: string, jelek: Jel[], hibakeres = false): string | null {
  try {
    const s = atalakit(helyorzok(tisztit(tex), jelek)).replace(/\s+/g, ' ').trim()
    if (!s) return null
    const node = parse(s)
    ellenoriz(node)
    return s
  } catch (e) {
    if (hibakeres) throw e
    return null
  }
}

// ───────────── kártyák ─────────────

const RELACIO = /=|\\(?:le|ge|leq|geq|approx)(?![A-Za-z])|[<>]/
const FELSOROLAS = /=\s*(?:[\d.]+\s*,\s*)+\\ldots/

/** a képlet részei: a magyarázó (reláció nélküli vagy felsoroló) részek az előzőhöz tapadnak */
function reszekOsszevonva(tex: string): { disp: string; fo: string }[] {
  if (/\\begin\{/.test(tex)) return [{ disp: tisztit(tex), fo: tisztit(tex) }]
  const out: { disp: string; fo: string }[] = []
  let elore = ''
  for (const r of reszekre(tex)) {
    const kieg = !RELACIO.test(r) || FELSOROLAS.test(r)
    if (kieg && out.length) out[out.length - 1].disp += ',\\quad ' + r
    else if (kieg) elore += r + ',\\quad '
    else { out.push({ disp: elore + r, fo: r }); elore = '' }
  }
  if (elore) out.push({ disp: elore.replace(/,\\quad $/, ''), fo: '' })
  return out
}

/** pontosan egy top-szintű egyenlőtlenség (≤, ≥, <, >) és semmi más reláció: [bal, jel, jobb] */
function egyRelacio(s: string): [string, string, string] | null {
  if (/\\begin\{|\\(?:ne|pm|mp)(?![A-Za-z])|±|=/.test(s)) return null
  const re = /\\(?:leq|geq|le|ge)(?![A-Za-z])|[<>]/g
  const hits = [...s.matchAll(re)]
  if (hits.length !== 1) return null
  const h = hits[0]
  const jel = h[0].startsWith('\\') ? (h[0].includes('l') ? '\\le ' : '\\ge ') : h[0]
  return [s.slice(0, h.index).trim(), jel, s.slice(h.index! + h[0].length).trim()]
}

export function kartyak(temak: KepletTema[]): KepletKartya[] {
  const out: KepletKartya[] = []
  for (const t of temak) {
    const jelek = temaJelek(t)
    t.kepletek.forEach((k, ki) => {
      const reszek = reszekOsszevonva(k.tex)
      reszek.forEach(({ disp, fo }, ri) => {
        const egyenlotlen = /\\begin\{|\\(?:le|ge|leq|geq|ne|pm|mp)(?![A-Za-z])|[<>±]/.test(fo)
        const egy = egyRelacio(fo)
        const tagok = !fo ? [fo] : egy ? [egy[0], egy[2]] : egyenlotlen ? [fo] : egyenlosegek(fo.replace(/\\approx(?![A-Za-z])/g, '='))
        const bal = tagok.length > 1 ? tagok[0] + (egy ? egy[1] : '=') : ''
        const jobb = tagok.length > 1 ? tagok.slice(1).map((j) => jobbOldal(j, jelek)).filter((x): x is string => !!x) : []
        out.push({
          id: `kf_${t.tema}_${ki}_${ri}`,
          tema: t.tema,
          cim: k.cim,
          resz: reszek.length > 1 ? [ri + 1, reszek.length] : undefined,
          keplet: k,
          tex: disp,
          bal,
          jobb,
        })
      })
    })
  }
  return out
}

/** a téma beírandó (jobb oldali) képletrészeiben előforduló számok, növekvő sorrendben – a palettához */
export function temaSzamok(kartyaLista: KepletKartya[], tema: number): string[] {
  const set = new Set<number>([1, 2])
  for (const k of kartyaLista) if (k.tema === tema) for (const j of k.jobb)
    for (const m of j.replace(/v\d+/g, ' ').matchAll(/\d+(?:\.\d+)?/g)) set.add(Number(m[0]))
  return [...set].sort((a, b) => a - b).map(String)
}

// ───────────── a beírt válasz ─────────────

const GOROG: Record<string, string> = { λ: 'lambda', π: 'pi', Φ: 'Phi', φ: 'varphi', Δ: 'Delta', δ: 'delta', α: 'alpha', β: 'beta', η: 'eta', σ: 'sigma', τ: 'tau', μ: 'mu', ω: 'omega', Γ: 'Gamma', ρ: 'rho', ε: 'epsilon' }

/** a beírt szöveg mathjs-alakra: lg( → log10(, ld( → log2(, √, ², ·, tizedesvessző, |x|, görög betűk */
export function bevitelElokeszit(s: string): string {
  let t = s.trim()
  const eq = t.lastIndexOf('=')
  if (eq >= 0) t = t.slice(eq + 1)
  t = t.replace(/[·×⋅]/g, '*').replace(/[−–]/g, '-').replace(/÷/g, '/')
  t = t.replace(/(\d),(\d)/g, '$1.$2')
  t = t.replace(/²/g, '^2').replace(/³/g, '^3')
  t = t.replace(/[λπΦφΔδαβησταμωΓρε]/g, (c) => ` ${GOROG[c]} `)
  t = t.replace(/√\s*\(/g, 'sqrt(').replace(/√\s*([A-Za-z0-9_.]+)/g, 'sqrt($1)')
  t = t.replace(/(?<![A-Za-z_])lg\s*\(/g, 'log10(').replace(/(?<![A-Za-z_])ld\s*\(/g, 'log2(').replace(/(?<![A-Za-z_])ln\s*\(/g, 'log(')
  t = t.replace(/(?<![A-Za-z_])tg\s*\(/g, 'tan(').replace(/(?<![A-Za-z_])arcsin\s*\(/g, 'asin(')
  // szóközzel egymás mellé írt jelek (h_T h_R) egy tényezőt alkotnak: „2r / h_T h_R” = 2r/(h_T·h_R), ahogy kézzel írnánk
  t = t.replace(/[A-Za-z_][A-Za-z0-9_]*(?:[ \t]+[A-Za-z_][A-Za-z0-9_]*(?![A-Za-z0-9_]*\s*\())+/g, (m, off: number, all: string) =>
    /\s*\(/.test(all.slice(off + m.length, off + m.length + 2)) && /^\S+$/.test(m) ? m : `(${m})`)
  let nyitva = false
  t = t.replace(/\|/g, () => { nyitva = !nyitva; return nyitva ? 'abs(' : ')' })
  return t
}

/** az azonosítókat v<i>-re cseréli; az ismeretlen, de ismert jelekből összeírt azonosítót (h_Th_R) szorzatra bontja */
function azonositokat(t: string, jelek: Jel[]): { s: string; ismeretlen: string[] } {
  const ids = jelek.map((j, i) => ({ id: j.id, i })).sort((a, b) => b.id.length - a.id.length)
  const ismeretlen: string[] = []
  const s = t.replace(/[A-Za-z_][A-Za-z0-9_]*/g, (w, off: number, all: string) => {
    if (MEGENGEDETT_FV.has(w) && all.slice(off + w.length).trimStart().startsWith('(')) return w
    if (w === 'pi' || w === 'e') return `(${w})`
    const pont = ids.find((x) => x.id === w)
    if (pont) return ` (v${pont.i}) `
    // összeírt jelek: leghosszabb egyezés előre
    const reszek: string[] = []
    let rest = w
    while (rest) {
      const hit = ids.find((x) => rest.startsWith(x.id)) ?? (rest.startsWith('pi') ? { id: 'pi', i: -1 } : undefined)
      if (!hit) { ismeretlen.push(w); return w }
      reszek.push(hit.i < 0 ? '(pi)' : `(v${hit.i})`)
      rest = rest.slice(hit.id.length)
    }
    return ' (' + reszek.join(' ') + ') '
  })
  return { s, ismeretlen }
}

export type Ertekeles = { ok: true } | { ok: false; uzenet: string }

/** a beírt képlet összevetése: véletlen behelyettesítéssel, bármelyik helyes jobb oldallal */
export function ertekel(bevitel: string, k: KepletKartya, jelek: Jel[], rnd = Math.random): Ertekeles {
  if (!bevitel.trim()) return { ok: false, uzenet: 'Írj be egy képletet.' }
  const { s, ismeretlen } = azonositokat(bevitelElokeszit(bevitel), jelek)
  if (ismeretlen.length) return { ok: false, uzenet: `Ismeretlen jel: ${ismeretlen.join(', ')}. A lenti gombokkal szúrd be a jeleket.` }
  let felh
  try {
    felh = parse(s).compile()
  } catch {
    return { ok: false, uzenet: 'Nem tudtam képletként értelmezni. Szorzás: * vagy szóköz, hatvány: ^, tört: /, zárójelek párosan.' }
  }
  const refs = k.jobb.map((j) => parse(j).compile())
  for (const ref of refs) {
    let jo = 0
    let rossz = false
    for (let p = 0; p < 40 && jo < 6; p++) {
      const scope: Record<string, number> = {}
      jelek.forEach((_j, i) => { scope[`v${i}`] = 1.3 + rnd() * 2.4 })
      let a: unknown, b: unknown
      try { b = ref.evaluate(scope) } catch { continue }
      if (typeof b !== 'number' || !isFinite(b)) continue
      try { a = felh.evaluate(scope) } catch { return { ok: false, uzenet: 'A képletet nem tudtam kiértékelni.' } }
      if (typeof a !== 'number' || !isFinite(a) || Math.abs(a - b) > 1e-7 * Math.max(1, Math.abs(b))) { rossz = true; break }
      jo++
    }
    if (!rossz && jo >= 3) return { ok: true }
  }
  return { ok: false, uzenet: 'Nem egyezik a helyes képlettel.' }
}

/** élő előnézet: a beírt szöveg TeX-ben, a jelek eredeti alakjával */
export function elonezet(bevitel: string, jelek: Jel[]): string | null {
  if (!bevitel.trim()) return ''
  const { s, ismeretlen } = azonositokat(bevitelElokeszit(bevitel), jelek)
  if (ismeretlen.length) return null
  try {
    const opts = {
      parenthesis: 'auto' as const,
      implicit: 'hide' as const,
      handler: (node: MathNode): string | undefined => {
        if (node.type === 'SymbolNode') {
          const m = /^v(\d+)$/.exec((node as unknown as { name: string }).name)
          if (m) return ` {${jelek[Number(m[1])].tex}}`
        }
        if (node.type === 'FunctionNode') {
          const f = node as unknown as { fn: { name: string }; args: MathNode[] }
          const arg = () => f.args.map((a) => a.toTex(opts)).join(',')
          if (f.fn.name === 'log10') return `\\lg\\left(${arg()}\\right)`
          if (f.fn.name === 'log2') return `\\log_2\\left(${arg()}\\right)`
        }
        return undefined
      },
    }
    return parse(s).toTex(opts)
  } catch {
    return null
  }
}
