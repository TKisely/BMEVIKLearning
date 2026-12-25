// Tudástár search: enum labels + synonym lookup table + inverted index, with a small text fallback.
// Pure functions, shared by the build step (index) and the browser (query).

export const fold = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[ß]/g, 'ss')

/** words of a folded string; keeps / and . inside tokens (E_b/N_0, 10.7) */
export const words = (s: string) =>
  fold(s)
    .replace(/[_{}\\^$]/g, '')
    .split(/[^a-z0-9/.+]+/)
    .filter(Boolean)

// common Hungarian case and possessive endings, longest first (good enough for search, not a real stemmer)
const SUFFIXES = [
  'javal', 'jeben', 'javal', 'jevel', 'jaban', 'jahoz', 'jehez', 'janak', 'jenek', 'joknal', 'jeinek',
  'okkal', 'ekkel', 'akkal', 'okban', 'ekben', 'akban', 'oknak', 'eknek', 'aknak', 'okat', 'eket', 'akat',
  'nak', 'nek', 'val', 'vel', 'ban', 'ben', 'bol', 'rol', 'tol', 'hoz', 'hez', 'nal', 'nel', 'ert', 'kent', 'ig',
  'ja', 'je', 'ok', 'ek', 'ak', 'ot', 'et', 'at', 'on', 'en', 'an', 'ra', 're', 'ba', 'be', 'ul', 'ul',
  'a', 'e', 't', 'k',
]
export function stem(w: string): string {
  if (w.length <= 4 || /\d/.test(w)) return w
  for (const s of SUFFIXES) if (w.length - s.length >= 4 && w.endsWith(s)) return w.slice(0, -s.length)
  return w
}

export interface SearchRecord {
  /** id */ i: string
  /** title */ t: string
  /** tipus */ k: string
  /** course code */ c: string
  /** semester */ f: number
  /** unit id */ u: string
  /** tema label ids */ m: string[]
  /** year */ y?: string
  /** snippet (plain text) */ s: string
  /** url */ h: string
}

export interface SearchIndex {
  records: SearchRecord[]
  /** folded synonym / phrase -> label keys like "t:ik-szuperheterodin", "c:VITMAB05", "k:vizsgafeladat" */
  lut: Record<string, string[]>
  /** label key -> record indexes (sorted) */
  inv: Record<string, number[]>
  /** label key -> display name */
  names: Record<string, string>
  /** folded title + snippet per record, for the text fallback */
  text: string[]
}

export function buildLut(entries: { key: string; name: string; syn: string[] }[]) {
  const lut: Record<string, string[]> = {}
  const names: Record<string, string> = {}
  for (const e of entries) {
    names[e.key] = e.name
    for (const raw of [e.name, ...e.syn]) {
      const f = words(raw).join(' ')
      if (!f) continue
      for (const k of new Set([f, words(raw).map(stem).join(' ')])) (lut[k] ??= []).includes(e.key) || lut[k].push(e.key)
    }
  }
  return { lut, names }
}

export interface Query {
  /** label keys the user explicitly filtered with chips or field syntax */
  filters: string[]
  text: string
}

export interface Hit {
  idx: number
  score: number
}

const FIELD: Record<string, string> = { kurzus: 'c', tipus: 'k', tema: 't', ev: 'y', felev: 'f', tantargy: 'c', targy: 'c' }

/** parse "kurzus:infokomm tipus:vizsga heterodin" -> filters + free text */
export function parseQuery(q: string, idx: SearchIndex): { labels: string[]; rest: string[] } {
  const labels: string[] = []
  const rest: string[] = []
  for (const part of q.split(/\s+/).filter(Boolean)) {
    const m = part.match(/^([a-zA-Záéíóöőúüű]+):(.+)$/)
    if (m && FIELD[fold(m[1])]) {
      const f = FIELD[fold(m[1])]
      const v = words(m[2]).join(' ')
      const hit = (idx.lut[v] ?? idx.lut[stem(v)] ?? []).filter((k) => k.startsWith(f + ':'))
      if (hit.length) labels.push(...hit)
      else if (f === 'y' || f === 'f') labels.push(`${f}:${v}`)
      else rest.push(m[2])
    } else rest.push(part)
  }
  return { labels, rest }
}

function intersect(a: number[], b: number[]) {
  const out: number[] = []
  let i = 0, j = 0
  while (i < a.length && j < b.length) a[i] === b[j] ? (out.push(a[i]), i++, j++) : a[i] < b[j] ? i++ : j++
  return out
}
const union = (lists: number[][]) => [...new Set(lists.flat())].sort((x, y) => x - y)

function editDistanceLe1(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false
  let i = 0, j = 0, d = 0
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue }
    if (++d > 1) return false
    if (a.length > b.length) i++
    else if (a.length < b.length) j++
    else { i++; j++ }
  }
  return d + (a.length - i) + (b.length - j) <= 1
}

/** find label keys for the free words: longest phrases first (up to 3 words), then single words, stems, typos */
export function resolveWords(rest: string[], idx: SearchIndex): { groups: string[][]; gwords: string[][]; unmatched: string[] } {
  const ws = rest.flatMap(words)
  const groups: string[][] = []
  const gwords: string[][] = []
  const unmatched: string[] = []
  let i = 0
  const lutKeys = Object.keys(idx.lut)
  while (i < ws.length) {
    let done = false
    for (let n = Math.min(3, ws.length - i); n >= 1 && !done; n--) {
      const phrase = ws.slice(i, i + n)
      for (const cand of [phrase.join(' '), phrase.map(stem).join(' ')]) {
        if (idx.lut[cand]) {
          groups.push(idx.lut[cand])
          gwords.push(phrase.map(stem))
          i += n
          done = true
          break
        }
      }
    }
    if (done) continue
    const w = ws[i]
    // typo tolerance for words of 5+ letters, and prefix match while typing (4+ letters)
    if (w.length >= 4) {
      const near = lutKeys.filter((k) => !k.includes(' ') && ((w.length >= 5 && editDistanceLe1(stem(w), k)) || (k.startsWith(w) && k.length - w.length <= 8)))
      if (near.length) {
        groups.push([...new Set(near.flatMap((k) => idx.lut[k]))])
        gwords.push([stem(w)])
        i++
        continue
      }
    }
    unmatched.push(w)
    i++
  }
  return { groups, gwords, unmatched }
}

export function search(q: string, idx: SearchIndex, chipFilters: string[] = [], limit = 200): { hits: Hit[]; used: string[]; unmatched: string[] } {
  const { labels, rest } = parseQuery(q, idx)
  const { groups, gwords, unmatched } = resolveWords(rest, idx)
  const filterKeys = [...chipFilters, ...labels]
  let base: number[] | null = null
  for (const k of filterKeys) {
    const list = idx.inv[k] ?? []
    base = base ? intersect(base, list) : list
  }
  const all = (): number[] => idx.records.map((_, n) => n)
  // every word group narrows the result (AND), synonyms inside a group are OR
  let set: number[] = base ?? all()
  // a word group matches records carrying one of its labels, or records whose text contains the words
  const groupSets = groups.map((g, gi) => {
    const byLabel = union(g.map((k) => idx.inv[k] ?? []))
    const ws = gwords[gi]
    const byText = g.some((k) => k.startsWith('t:') || k.startsWith('k:')) ? idx.text.flatMap((t, n) => (ws.every((w) => t.includes(w)) ? [n] : [])) : []
    return union([byLabel, byText])
  })
  for (const gs of groupSets) set = intersect(set, gs)
  // text fallback for unmatched words: AND over folded title+snippet, stems allowed
  if (unmatched.length) {
    const stems = unmatched.map(stem)
    set = set.filter((n) => stems.every((s) => idx.text[n].includes(s)))
  }
  if (!groups.length && !unmatched.length && !filterKeys.length) return { hits: [], used: [], unmatched: [] }
  const titleOf = (n: number) => fold(idx.records[n].t)
  const groupWords = rest.flatMap(words).map(stem)
  const hits = set.map((n) => {
    const r = idx.records[n]
    let score = 0
    for (const g of groups) if (g.some((k) => k.startsWith('t:') && r.m.includes(k.slice(2)))) score += 10
    for (const w of groupWords) if (titleOf(n).includes(w)) score += 4
    if (r.k === 'vizsgafeladat') score += 2
    if (r.k === 'zh-feladat') score += 1.5
    if (r.k === 'lecke') score += 1
    return { idx: n, score }
  })
  hits.sort((a, b) => b.score - a.score || idx.records[a.idx].t.localeCompare(idx.records[b.idx].t, 'hu'))
  return { hits: hits.slice(0, limit), used: [...new Set([...filterKeys, ...groups.flat()])], unmatched }
}
