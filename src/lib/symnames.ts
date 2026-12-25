// Formula in words: which concept each symbol stands for, read from the exercise's own text
// ("ahol $T$ a város területe", "cella területe ($T_c$)", "klaszterméret: $N$"), then from the formula glossary.

/** canonical form of a TeX symbol for matching: no spaces, n_{c} -> n_c, \mathrm{x} -> x */
export const symKey = (s: string) =>
  s.replace(/\\(?:mathrm|text|mathit|operatorname)\{([^{}]*)\}/g, '$1').replace(/\s+/g, '').replace(/_\{([^{}])\}/g, '_$1').replace(/\^\{([^{}])\}/g, '^$1').replace(/\\[,;!]/g, '')

const LEAD = /^(?:(?:[a-z]\)|írd fel|add meg|számítsd ki|számold ki|becsüld meg|határozd meg|mekkora|mennyi|hány|hányan|milyen|mi|mit|melyik|határozza meg|számolja ki|adja meg|add meg|számold ki|azaz|vagyis|illetve|és|tehát|utána|előbb|először|majd|ezért|így|itt|most|a|az|egy|egyetlen)\s+)+/i
const clean = (n: string) => {
  // a name that needs inline math ("teljesítmény $1\,\Omega$-on") is cut before it
  let t = n.replace(/\*\*/g, '').split('$')[0].replace(/\s+/g, ' ').trim()
  if (/\([^)]*$/.test(t)) t = t.replace(/\s*\([^)]*$/, '')
  t = t.replace(/\s*\[[^\]]*\]\s*$/, '').replace(/\s*\([^)]*\)\s*$/, '').trim()
  for (let k = 0; k < 3; k++) t = t.replace(LEAD, '').trim()
  t = t.replace(/[,.;:!?]+$/, '').trim()
  // a question or an inflected form is not a concept name ("cella van a fővárosban", "jelzési idővel")
  if (/(?:^|\s)(?:van|vannak|lesz|jut|kell|lehet|fér|jöhet|csak|ugyanakkora|pontosabb|különböző|szerint|arányos)(?:\s|$)|:/.test(t)) return null
  // inflected last word (instrumental, ablative, accusative, adjective forms), but "löket" is a noun
  if (/(?:vel|val|gel|ggal|sal|sel|kal|kel|ból|ből|tól|től|ban|ben|ra|re|nál|nél|hoz|hez|abb|ebb|ű|[aoö]t|jelet|[áéóőú]t)$/.test(t) || /\s(?:a|az)$/.test(t)) return null
  // a sentence start ("Jelölés", "Ellenőrzés", "Írd le…") is not a name, a proper name with a hyphen is ("Doppler-eltolódás")
  if (/^[A-ZÁÉÍÓÖŐÚÜŰ-]/.test(t) && !/^[A-Z][a-z]+-/.test(t)) return null
  if (t.length < 3 || /^(?:az?|egy)$/.test(t)) return null
  if (!t || t.length > 42 || t.split(' ').length > 6 || /[$\\{}=<>]/.test(t) || !/[a-záéíóöőúüű]/i.test(t)) return null
  return t
}

/** symbol -> concept name, first match wins (pass the most specific texts first).
 *  glossary: the symbol lists of formula cards, used only for a card that has every symbol of this formula */
export function symbolNames(texts: string[], glossary: [string, string][][] = [], need: string[] = []): Map<string, string> {
  const out = new Map<string, string>()
  const put = (sym: string, name: string | null) => { if (!name) return; const k = symKey(sym); if (k && !out.has(k)) out.set(k, name) }
  for (const raw of texts) {
    if (!raw) continue
    const t = raw.replace(/\*\*/g, '')
    // "$T$ a város területe" (up to the next comma, period, "és" or symbol)
    for (const m of t.matchAll(/(?<!\$\s*(?:,|és)\s*)\$([^$=]{1,24})\$,?\s+(?:a|az)\s+([^,.;:$()\n]+?)(?=\s*(?:[,.;:)\n]|\s(?:és|ahol|pedig)\s|\$|$))/g)) put(m[1], clean(m[2]))
    // "cella területe ($T_c$)" / "klaszterméret: $N$" / "klaszterméret, $N$"
    for (const m of t.matchAll(/([^,.;:?!()\n$]{3,60}?)\s*(?:\(\s*\$([^$=]{1,24})\$\s*\)|:\s*\$([^$=]{1,24})\$(?!\s*=))/g)) put(m[2] ?? m[3], clean(m[1]))
  }
  const needK = need.map(symKey)
  for (const card of glossary) {
    const have = new Set(card.map(([x]) => symKey(x)))
    if (needK.length && needK.every((k) => have.has(k))) for (const [sym, desc] of card) put(sym, clean(desc.split(/[,;]/)[0]))
  }
  return out
}

/** concept names for a guided number step: left side and every slot variable (null where unknown) */
export function wordNames(lhs: string, vars: string[], names: Map<string, string>) {
  const wl = names.get(symKey(lhs)) ?? null
  const wv = vars.map((v) => names.get(symKey(v)) ?? null)
  const named = wv.filter(Boolean).length
  // worth showing only if most of it reads as words
  if (!wl || named === 0 || named < vars.length / 2) return null
  return { wl, wv }
}

/** TeX of the formula in words: same shape, symbols replaced by \text{name} */
export function wordTex(lhs: string, rel: string, rhs: string, vars: string[], w: { wl: string; wv: (string | null)[] }) {
  // long names break into two centered lines at the space nearest the middle, so a fraction fits on a phone
  const tx = (raw: string) => {
    const s = raw.replace(/[{}\\$%&#_^~]/g, '')
    const sp = [...s.matchAll(/ /g)].map((m) => m.index!)
    if (s.length <= 12 || !sp.length) return `\\text{${s}}`
    const cut = sp.reduce((b, i) => (Math.abs(i - s.length / 2) < Math.abs(b - s.length / 2) ? i : b))
    return `\\begin{array}{c}\\text{${s.slice(0, cut)}}\\\\[-3pt]\\text{${s.slice(cut + 1)}}\\end{array}`
  }
  return tx(w.wl) + (rel === '=' ? '=' : rel + ' ') + rhs.replace(/⟦(\d+)⟧/g, (_, k) => (w.wv[+k] ? `{${tx(w.wv[+k]!)}}` : `{${vars[+k]}}`))
}
