// Picks practice for exam level tasks and for each of their questions (build time, docs/CONTENT_RULES.md P1-P3).
// Text similarity on Hungarian word stems and formula symbols, within the same topics. No task that repeats the exam task.
/** hand-checked lists that replace the automatic pick: content/courses/<code>/practice.json */
export type PracticeFix = Record<string, { all?: string[]; steps?: Record<string, string[]> }>
export interface PracticeOf { all: string[]; lessons: string[]; steps: Record<string, string[]> }

export const isExamLevel = (tipus: string) => tipus === 'vizsgafeladat' || tipus === 'zh-feladat'
const EASY = new Set(['gyakorlo', 'kartya'])

const fold = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
const STOP = new Set('hogy vagy mert amely amelyik melyik mekkora mennyi mely minden azert ezert csak nem igen egy ket harom van volt lesz kell lehet legyen adott alabbi szerint kovetkezo eseten feladat vizsga kerdes helyes hibas valasz keplet behelyettesites szamolva jelolesek mathrm dfrac frac text left right cdot approx mapsto quad'.split(' ').map((w) => w.slice(0, 6)))
export function terms(src: string): string[] {
  const out: string[] = []
  // formula symbols with an index are strong terms: f_{LO} -> #f_lo
  for (const m of src.matchAll(/([A-Za-z]|\\[a-z]+)_\{?(?:\\mathrm\{)?([A-Za-z0-9]+)/g)) out.push('#' + (m[1] + '_' + m[2]).toLowerCase())
  for (const m of src.matchAll(/\\(alpha|gamma|Gamma|eta|rho|lambda|beta|delta|varepsilon|mu|sigma|omega)\b/g)) out.push('#' + m[1])
  for (const w of fold(src.replace(/\$[^$]*\$/g, ' ')).match(/[a-z]{3,}/g) ?? []) { const t = w.slice(0, 6); if (!STOP.has(t)) out.push(t) }
  return out
}
const stepText = (s: any) => [s.prompt, s.prompt, ...(s.hints ?? []), s.explain ?? '', ...(s.answer.options ?? []).filter((o: any) => o.correct).map((o: any) => o.text), s.answer.display ?? s.answer.accept?.[0] ?? ''].join(' ')
const headText = (e: any) => [e.title, e.title, e.statement].join(' ')

type Vec = Map<string, number>
const norm = (v: Vec) => { const n = Math.sqrt([...v.values()].reduce((a, x) => a + x * x, 0)) || 1; for (const [k, x] of v) v.set(k, x / n); return v }
const dot = (a: Vec, b: Vec) => { let s = 0; const [p, q] = a.size < b.size ? [a, b] : [b, a]; for (const [k, x] of p) s += x * (q.get(k) ?? 0); return s }

/** exam sheet and number, e.g. "2025.06.13#2": two tasks sharing one are the same task */
export function examKeys(e: any): Set<string> {
  const s = `${e.title} · ${e.origin ?? ''}`, out = new Set<string>()
  for (const m of s.matchAll(/(\d{4}\.\d\d\.\d\d)\.?(?:-i)?[^\d;·]{0,30}(\d{1,2})(?=\.|\b)/g)) out.add(m[1] + '#' + m[2])
  for (const m of s.matchAll(/(\d{4}\.\d\d\.\d\d)\/(\d{1,2})/g)) out.add(m[1] + '#' + m[2])
  for (const m of s.matchAll(/2026,? \(?2\.\)?(?: vizsga)?(?:, |\/)(\d)/g)) out.add('2026-2#' + m[1])
  for (const m of s.matchAll(/(?<![\d.])(20\d\d)\/(\d{1,2})(?![\d/])/g)) out.add(m[1] + '#' + m[2])
  return out
}
const numbers = (e: any) => new Set((e.statement ?? '').replace(/\{,\}/g, ',').match(/\d+(?:,\d+)?/g)?.filter((x: string) => x.length > 1) ?? [])
export function sameTask(a: any, b: any): boolean {
  const ka = examKeys(a); for (const k of examKeys(b)) if (ka.has(k)) return true
  const na = numbers(a), nb = numbers(b), both = [...na].filter((x) => nb.has(x)).length
  return both >= 3 && both / Math.min(na.size, nb.size) >= 0.75
}

export function buildPractice(exercises: any[], lessons: { id: string; code: string; unit: string; tema: string[]; title: string; body: string }[], fix: PracticeFix = {}): Record<string, PracticeOf> {
  const docs = new Map<string, string[]>()
  for (const e of exercises) docs.set(e.id, terms(headText(e) + ' ' + e.steps.map(stepText).join(' ')))
  for (const l of lessons) docs.set('L:' + l.id, terms(l.title + ' ' + l.title + ' ' + l.body))
  const df = new Map<string, number>()
  for (const d of docs.values()) for (const t of new Set(d)) df.set(t, (df.get(t) ?? 0) + 1)
  const N = docs.size
  const vec = (ts: string[]) => { const v: Vec = new Map(); for (const t of ts) v.set(t, (v.get(t) ?? 0) + 1); for (const [t, c] of v) v.set(t, (1 + Math.log(c)) * Math.log(N / (df.get(t) ?? 1))); return norm(v) }
  const V = new Map([...docs].map(([k, d]) => [k, vec(d)]))
  const stepV = new Map(exercises.map((e) => [e.id, e.steps.map((s: any) => vec(terms(stepText(s))))]))
  const out: Record<string, PracticeOf> = {}
  for (const e of exercises) {
    if (!isExamLevel(e.tipus)) continue
    const topic = (p: any) => (p.tema.includes(e.tema[0]) ? 0.15 : p.tema.some((t: string) => e.tema.includes(t)) ? 0.08 : p.unit === e.unit ? 0.03 : 0)
    const pool = exercises.filter((p) => p.code === e.code && p.id !== e.id && p.tipus !== 'tetel' && !sameTask(e, p))
    // self-graded tasks only show an answer: last resort
    const passive = (p: any) => (p.steps.every((s: any) => s.answer.kind === 'self') ? 0.15 : 0)
    const rank = (score: (p: any) => number, min: number, n: number) => {
      const s0 = pool.map((p) => ({ p, v: score(p) + topic(p) - passive(p) - 0.01 * Math.max(0, p.steps.length - 5) })).sort((a, b) => b.v - a.v || a.p.id.localeCompare(b.p.id))
      // far behind the best match = another subject
      const cut = Math.max(min, 0.55 * (s0[0]?.v ?? 0)), s = s0.filter((x, k) => x.v >= cut || (k < 4 && x.v >= min))
      const easy = s.filter((x) => EASY.has(x.p.tipus)).slice(0, n)
      // another exam task of the same type closes the round
      const hard = s.filter((x) => !EASY.has(x.p.tipus)).slice(0, easy.length < 3 ? 4 : 2)
      // short ones first: warm up on the single idea, then the whole calculation
      const short = (x: any) => (x.p.steps.length <= 2 ? 0 : 1)
      return [...easy.sort((x, y) => short(x) - short(y)), ...hard].map((x) => x.p.id as string)
    }
    const by = new Map(pool.map((p) => [p.id, dot(V.get(e.id)!, V.get(p.id)!)]))
    const ls = lessons.filter((l) => l.code === e.code && (l.unit === e.unit || l.tema.some((t) => e.tema.includes(t))))
      .map((l) => ({ l, v: dot(V.get(e.id)!, V.get('L:' + l.id)!) + (l.tema.includes(e.tema[0]) ? 0.1 : 0) })).sort((a, b) => b.v - a.v).slice(0, 2).map((x) => x.l.id)
    const own: string[] = (e.practice ?? []).map((p: any) => p.id)
    const lessonIds = new Set(lessons.map((l) => l.id))
    const written = own.filter((x) => !lessonIds.has(x))
    const all = fix[e.id]?.all ?? (written.length ? written : rank((p) => by.get(p.id)!, 0.12, 8))
    const steps: Record<string, string[]> = {}
    e.steps.forEach((s: any, i: number) => {
      const hand = fix[e.id]?.steps?.[s.id]
      if (hand) { steps[s.id] = hand; return }
      const v = stepV.get(e.id)![i]
      // best matching question of the other task, plus a little of the whole-task similarity
      const list = rank((p) => Math.max(...stepV.get(p.id)!.map((x: Vec) => dot(v, x))) + 0.3 * by.get(p.id)!, 0.38, 6)
      steps[s.id] = [...new Set([...list, ...(list.length < 3 ? all.slice(0, 4) : [])])]
    })
    out[e.id] = { all, lessons: [...new Set([...own.filter((x) => lessonIds.has(x)), ...ls])].slice(0, 2), steps }
  }
  return out
}
