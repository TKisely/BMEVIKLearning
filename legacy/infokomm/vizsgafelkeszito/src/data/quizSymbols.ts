// Szimbólumok kinyerése a kvízkérdések LaTeX-képleteiből (jelölés-lefedettség, árulkodó kérdés, torzított képlet ellenőrzése).

export function mathOf(s: string): string[] {
  const out: string[] = []
  s.split(/\$\$([\s\S]+?)\$\$/).forEach((p, i) => {
    if (i % 2 === 1) out.push(p)
    else for (const m of p.matchAll(/\$([^$]+)\$/g)) out.push(m[1])
  })
  return out
}

const NEM_SZIMBOLUM = new Set(
  ('frac dfrac tfrac sqrt lg log ln exp sin cos tan arctan cdot times div left right le ge leq geq neq approx sim to rightarrow Rightarrow ' +
    'infty sum prod ldots cdots dots displaystyle mathrm text textrm mathit quad qquad lfloor rfloor lceil rceil max min pm mp circ ' +
    'operatorname mathbf hat bar overline underline vec dot ddot tilde big Big bigl bigr in notin cup cap mid lvert rvert vert ' +
    'propto equiv ll gg land lor neg forall exists partial nabla int oint lim sup inf deg arg det mod bmod pmod ldotp cdotp colon ' +
    'boxed begin end array cases matrix pmatrix hline cline underbrace overbrace phantom hspace vspace kern mkern mathcal mathbb').split(' '),
)

/** a szimbólumok normalizált alakja: pl. R_{s}, \lambda, L_\text{cs} → R_s, λ-név, L_cs */
const norm = (t: string) => t.replace(/\\(?:text|mathrm|textrm|mathit)\s*/g, '').replace(/[{}\s]/g, '')

export function symbols(latex: string): Set<string> {
  let s = latex.replace(/\\mu\s*(?=\\(?:mathrm|text)\s*\{)/g, '')
  // mértékegységek és nevek: \mathrm{…}, \text{…} — ha NEM index, kidobjuk
  s = s.replace(/(^|[^_])\\(?:mathrm|text|textrm|operatorname)\s*\{[^{}]*\}/g, '$1 ')
  s = s.replace(/\\(?:begin|end)\s*\{[a-zA-Z*]+\}/g, ' ')
  s = s.replace(/\\(?:textcolor|color)\s*\{[^{}]*\}/g, ' ') // színezés: a szín neve nem jelölés
  s = s.replace(/\\[!>]/g, ' ')
  s = s.replace(/\\[,;:! ]/g, ' ')
  const out = new Set<string>()
  const re = /(\\[a-zA-Z]+|[A-Za-z])(?:'*)(?:_(\{(?:[^{}]|\{[^{}]*\})*\}|\\(?:text|mathrm|textrm|mathit)\s*\{[^{}]*\}|\\[a-zA-Z]+|[A-Za-z0-9]))?/g
  for (const m of s.matchAll(re)) {
    const base = m[1]
    if (base.startsWith('\\') && NEM_SZIMBOLUM.has(base.slice(1))) continue
    const after = s.slice(m.index! + m[0].length)
    if (base === 'e' && !m[2] && after.startsWith('^')) continue // Euler-féle e
    out.add(norm(base + (m[2] ? '_' + m[2] : '')))
  }
  return out
}

export const symbolsOfText = (t: string) => {
  const out = new Set<string>()
  for (const m of mathOf(t)) for (const x of symbols(m)) out.add(x)
  return out
}

/** normalizált Levenshtein-hasonlóság (0..1) két képlet között */
export function similarity(a: string, b: string): number {
  const x = a.replace(/[\s{}\\,$]/g, ''), y = b.replace(/[\s{}\\,$]/g, '')
  if (!x.length || !y.length) return 0
  const d: number[] = Array.from({ length: y.length + 1 }, (_, j) => j)
  for (let i = 1; i <= x.length; i++) {
    let prev = d[0]
    d[0] = i
    for (let j = 1; j <= y.length; j++) {
      const t = d[j]
      d[j] = Math.min(d[j] + 1, d[j - 1] + 1, prev + (x[i - 1] === y[j - 1] ? 0 : 1))
      prev = t
    }
  }
  return 1 - d[y.length] / Math.max(x.length, y.length)
}
