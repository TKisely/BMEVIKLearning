// Gyorskvíz: kör összeállítása (rontottak és új kérdések előre), haladás tárolása.
import type { QuizItem } from '../engine/types'

export interface QStat { r: number; w: number; streak: number; last: number }
export type QuizProgress = Record<string, QStat>

const KEY = 'vizsgafelkeszito-kviz-v1'
export const loadQuiz = (): QuizProgress => {
  try { return JSON.parse(localStorage.getItem(KEY) ?? '{}') } catch { return {} }
}
export const saveQuiz = (p: QuizProgress) => localStorage.setItem(KEY, JSON.stringify(p))

/** saját jelölés a Tanulás nézetből: 1 = ★ gyakrabban (fontos / nem megy), -1 = ⊖ ritkábban */
export type Jelolesek = Record<string, 1 | -1>
const JKEY = 'vizsgafelkeszito-kviz-jelol-v1'
export const loadJelol = (): Jelolesek => {
  try { return JSON.parse(localStorage.getItem(JKEY) ?? '{}') } catch { return {} }
}
export const saveJelol = (j: Jelolesek) => localStorage.setItem(JKEY, JSON.stringify(j))
/** ★: 5× gyakrabban, ⊖: ötödannyiszor (nem tűnik el) */
export const JELOL_SULY = { 1: 5, [-1]: 0.2 } as Record<number, number>
/** egy egység (kérdés vagy lánc) szorzója: ha bármelyik része ★, akkor ★; ha mind ⊖, akkor ⊖ */
export function jelolSzorzo(u: QuizItem[], j: Jelolesek): number {
  if (u.some((q) => j[q.id] === 1)) return JELOL_SULY[1]
  if (u.every((q) => j[q.id] === -1)) return JELOL_SULY[-1]
  return 1
}

/** egy kérdés súlya a sorsolásnál: legutóbb rontott 4, új 2, bizonytalan 1, háromszor egymás után jó 0,25 */
export function weight(s: QStat | undefined): number {
  if (!s) return 2
  if (s.streak === 0 && s.w > 0) return 4
  if (s.streak >= 3) return 0.25
  return 1
}

/** témánkénti szorzó az elővizsgák gyakorisága szerint (3/4: 2×, 2/4: 1,5×): 7 FM, 9 dig. mod., 12 GSM, 14 Erlang; 2, 3, 6, 8, 11 (szuperhet) */
/** a vizsga gyakorlati: a számoláshoz használt képletek és lépések gyakrabban, a fogalmak ritkábban jönnek */
export const KIND_SULY: Record<string, number> = { képlet: 1.6, lépés: 1.6, mértékegység: 1, összefüggés: 0.9, fogalom: 0.6 }

export const TEMA_SULY: Record<number, number> = { 7: 2, 9: 2, 12: 2, 14: 2, 2: 1.5, 3: 1.5, 6: 1.5, 8: 1.5, 11: 1.5 }

/** egységek: egy önálló kérdés, vagy egy teljes lánc a részei sorrendjében */
export function units(items: QuizItem[]): QuizItem[][] {
  const out: QuizItem[][] = []
  const byChain = new Map<string, QuizItem[]>()
  for (const q of items) {
    if (!q.chain) { out.push([q]); continue }
    let u = byChain.get(q.chain.id)
    if (!u) { u = []; byChain.set(q.chain.id, u); out.push(u) }
    u.push(q)
  }
  for (const u of byChain.values()) u.sort((a, b) => a.chain!.part - b.chain!.part)
  return out
}

/** súlyozott visszatevés nélküli sorsolás egységenként; egy lánc egyben, sorrendben kerül be (ha belefér a keretbe) */
function pickUnits(items: QuizItem[], n: number, prog: QuizProgress, rnd: () => number, jel: Jelolesek = {}): QuizItem[][] {
  const pool = units(items).map((u) => ({ u, w: Math.max(...u.map((q) => weight(prog[q.id]))) * (TEMA_SULY[u[0].tema] ?? 1) * Math.max(...u.map((q) => KIND_SULY[q.kind] ?? 1)) * jelolSzorzo(u, jel) }))
  const out: QuizItem[][] = []
  let left = n
  while (left > 0 && pool.length) {
    const fit = pool.filter((x) => x.u.length <= left)
    if (!fit.length) break
    const total = fit.reduce((a, x) => a + x.w, 0)
    let r = rnd() * total, i = 0
    while (i < fit.length - 1 && (r -= fit[i].w) > 0) i++
    const pickedUnit = fit[i]
    pool.splice(pool.indexOf(pickedUnit), 1)
    out.push(pickedUnit.u)
    left -= pickedUnit.u.length
  }
  return out
}

function shuffleInPlace<T>(a: T[], rnd: () => number): T[] {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}

export function pickRound(items: QuizItem[], n: number, prog: QuizProgress, rnd = Math.random, jel: Jelolesek = {}): QuizItem[] {
  return shuffleInPlace(pickUnits(items, n, prog, rnd, jel), rnd).flat()
}

export function record(prog: QuizProgress, id: string, ok: boolean, now = Date.now()): QuizProgress {
  const s = prog[id] ?? { r: 0, w: 0, streak: 0, last: 0 }
  return { ...prog, [id]: ok ? { ...s, r: s.r + 1, streak: s.streak + 1, last: now } : { ...s, w: s.w + 1, streak: 0, last: now } }
}

/** 0: helyes, 1–2: a rossz opciók; véletlen sorrendben */
export function shuffled(rnd = Math.random): number[] {
  const a = [0, 1, 2]
  for (let i = 2; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}

/** n kérdés szétosztása a témák között a gyakorisági súly szerint, a téma kérdésszámáig */
export function distribute(n: number, temak: number[], available: Record<number, number>): Record<number, number> {
  const out: Record<number, number> = Object.fromEntries(temak.map((t) => [t, 0]))
  let left = Math.min(n, temak.reduce((a, t) => a + (available[t] ?? 0), 0))
  while (left > 0) {
    // a legnagyobb „hiányú” téma kap egyet: súly / (eddigi + 1)
    const best = temak.filter((t) => out[t] < (available[t] ?? 0)).sort((a, b) => (TEMA_SULY[b] ?? 1) / (out[b] + 1) - (TEMA_SULY[a] ?? 1) / (out[a] + 1) || a - b)[0]
    if (best === undefined) break
    out[best]++
    left--
  }
  return out
}

/** témánkénti darabszámok szerint sorsol (témán belül a haladás szerint), majd összekeveri */
export function pickByTopic(items: QuizItem[], counts: Record<number, number>, prog: QuizProgress, rnd = Math.random): QuizItem[] {
  const all = Object.entries(counts).flatMap(([t, c]) => pickUnits(items.filter((q) => q.tema === Number(t)), c, prog, rnd))
  return shuffleInPlace(all, rnd).flat()
}

/** hová kerüljön vissza egy elrontott kérdés: kb. 4 hellyel később, de nem egy lánc belsejébe */
export function requeueAt(items: QuizItem[], i: number): number {
  let at = Math.min(items.length, i + 4)
  while (at < items.length && items[at].chain && items[at].chain!.part > 1 && at > 0 && items[at - 1].chain?.id === items[at].chain!.id) at++
  return at
}

/** a lánc korábbi részei (a helyes válaszokkal), az újra előjövő rész fölé */
export function chainBefore(all: QuizItem[], q: QuizItem): QuizItem[] {
  if (!q.chain) return []
  return all.filter((x) => x.chain?.id === q.chain!.id && x.chain.part < q.chain!.part).sort((a, b) => a.chain!.part - b.chain!.part)
}
export const partLetter = (p: number) => String.fromCharCode(96 + p)
