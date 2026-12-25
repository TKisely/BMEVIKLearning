// All learner state lives here, in IndexedDB on this device (Dexie). Nothing is sent anywhere.
import Dexie, { type Table } from 'dexie'

export const LEVELS = ['Nem kezdett', 'Próbálkozott', 'Ismerős', 'Jártas', 'Mesteri'] as const
export const LEVEL_POINTS = [0, 0, 50, 80, 100]
export const LEVEL_CLASS = ['l0', 'l1', 'l2', 'l3', 'l4']
/** days until a skill is due for review, per level */
const INTERVAL = [0, 1, 2, 5, 12]

export interface Attempt {
  id?: number
  exId: string
  at: number
  /** all steps right at the first try without hints */
  correct: boolean
  /** share of steps right at first try */
  score: number
  hints: number
  ms: number
  mode: string
}
export interface SkillState {
  id: string
  level: number
  due: number
  last: number
  seen: number
}
/** first-try record of one question (step), keyed "q:<exId>/<stepId>" like its star */
export interface Miss {
  key: string
  /** title */ t: string
  /** link */ h: string
  wrong: number
  right: number
  /** right answers in a row since the last wrong one */
  streak: number
  last: number
  lastWrong: number
}
export interface Meta {
  key: string
  value: any
}

class DB extends Dexie {
  attempts!: Table<Attempt, number>
  skills!: Table<SkillState, string>
  meta!: Table<Meta, string>
  misses!: Table<Miss, string>
  constructor() {
    super('bme-vik-tudastar')
    this.version(1).stores({ attempts: '++id, exId, at', skills: 'id, due', meta: 'key' })
    this.version(2).stores({ misses: 'key, lastWrong' })
  }
}
let _db: DB | null = null
export const db = () => (_db ??= new DB())

const DAY = 86400000
const emit = () => window.dispatchEvent(new CustomEvent('progress-changed'))

export async function getSkills(ids?: string[]): Promise<Record<string, SkillState>> {
  const arr = ids ? (await db().skills.bulkGet(ids)).filter(Boolean) as SkillState[] : await db().skills.toArray()
  return Object.fromEntries(arr.map((s) => [s.id, s]))
}

async function setLevel(id: string, level: number) {
  const prev = await db().skills.get(id)
  const now = Date.now()
  const l = Math.max(0, Math.min(4, level))
  await db().skills.put({ id, level: l, due: now + INTERVAL[l] * DAY, last: now, seen: (prev?.seen ?? 0) + 1 })
}

export async function recordAttempt(a: Omit<Attempt, 'id' | 'at'>) {
  await db().attempts.add({ ...a, at: Date.now() })
  await bumpStreak()
  emit()
}

/** practice session on one skill (Khan "Practice"): >=70% -> Ismerős, 100% from Ismerős -> Jártas, <50% demotes Jártas+ */
export async function applyPractice(skill: string, correct: number, total: number) {
  const cur = (await db().skills.get(skill))?.level ?? 0
  const r = total ? correct / total : 0
  let lvl = Math.max(cur, 1)
  if (r >= 0.7) lvl = Math.max(lvl, 2)
  if (r === 1 && cur >= 2) lvl = Math.max(lvl, 3)
  if (r < 0.5 && cur >= 3) lvl = cur - 1
  await setLevel(skill, lvl)
  emit()
  return { from: cur, to: lvl }
}

/** mixed unit test / review (Khan "Unit test", "Mastery challenge"): right -> up (Jártas -> Mesteri), wrong -> down */
export async function applyMixed(results: Record<string, boolean>) {
  const out: Record<string, { from: number; to: number }> = {}
  for (const [skill, ok] of Object.entries(results)) {
    const cur = (await db().skills.get(skill))?.level ?? 0
    let lvl = cur
    if (ok) lvl = cur >= 3 ? 4 : Math.min(3, Math.max(cur + 1, 2))
    else lvl = cur >= 2 ? cur - 1 : 1
    await setLevel(skill, lvl)
    out[skill] = { from: cur, to: lvl }
  }
  emit()
  return out
}

export async function dueSkills(limit = 10): Promise<SkillState[]> {
  return (await db().skills.where('due').below(Date.now()).toArray()).filter((s) => s.level >= 1).sort((a, b) => a.due - b.due).slice(0, limit)
}

export async function lastAttempts(exIds: string[]): Promise<Record<string, Attempt>> {
  const all = await db().attempts.where('exId').anyOf(exIds).toArray()
  const out: Record<string, Attempt> = {}
  for (const a of all) if (!out[a.exId] || out[a.exId].at < a.at) out[a.exId] = a
  return out
}

// ---------- streak (local date, Europe/Budapest) ----------
const today = () => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Budapest' }).format(new Date())
async function bumpStreak() {
  const s = (await db().meta.get('streak'))?.value ?? { days: 0, last: '' }
  const t = today()
  if (s.last === t) return
  const y = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Budapest' }).format(new Date(Date.now() - DAY))
  await db().meta.put({ key: 'streak', value: { days: s.last === y ? s.days + 1 : 1, last: t } })
}
export async function getStreak(): Promise<number> {
  const s = (await db().meta.get('streak'))?.value
  if (!s) return 0
  const y = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Budapest' }).format(new Date(Date.now() - DAY))
  return s.last === today() || s.last === y ? s.days : 0
}
export async function todayCount(): Promise<number> {
  const start = new Date(today() + 'T00:00:00').getTime()
  return db().attempts.where('at').above(start).count()
}

export async function getSetting<T>(key: string, def: T): Promise<T> {
  return ((await db().meta.get('set:' + key))?.value as T) ?? def
}
export async function setSetting(key: string, value: any) {
  await db().meta.put({ key: 'set:' + key, value })
  emit()
}

// ---------- export / import / reset ----------
export const SCHEMA_VERSION = 1
export async function exportAll() {
  return {
    app: 'bme-vik-tudastar',
    schema: SCHEMA_VERSION,
    exported: new Date().toISOString(),
    attempts: await db().attempts.toArray(),
    misses: await db().misses.toArray(),
    skills: await db().skills.toArray(),
    meta: await db().meta.toArray(),
  }
}
export async function importAll(data: any, mode: 'merge' | 'replace') {
  if (!data || data.app !== 'bme-vik-tudastar' || typeof data.schema !== 'number') throw new Error('Ez nem a Tudástár mentése.')
  if (data.schema > SCHEMA_VERSION) throw new Error('Ez a mentés újabb verzióból származik.')
  if (!Array.isArray(data.attempts) || !Array.isArray(data.skills)) throw new Error('Hiányos mentés.')
  await db().transaction('rw', [db().attempts, db().skills, db().meta, db().misses], async () => {
    if (mode === 'replace') await Promise.all([db().attempts.clear(), db().skills.clear(), db().meta.clear(), db().misses.clear()])
    for (const m of (Array.isArray(data.misses) ? data.misses : []) as Miss[]) {
      const cur = await db().misses.get(m.key)
      if (!cur || mode === 'replace' || m.last > cur.last) await db().misses.put(m)
    }
    await db().attempts.bulkAdd(data.attempts.map(({ id, ...a }: Attempt) => a))
    for (const s of data.skills as SkillState[]) {
      const cur = await db().skills.get(s.id)
      if (!cur || mode === 'replace' || s.last > cur.last) await db().skills.put(s)
    }
    for (const m of (data.meta ?? []) as Meta[]) if (mode === 'replace' || !(await db().meta.get(m.key))) await db().meta.put(m)
  })
  emit()
}
export async function resetAll() {
  await db().delete()
  _db = null
  emit()
}

// ---------- stars (bookmarks on anything) ----------
// One flat store for every kind of item. Key = "<kind>:<id>", kept in meta as "star:<key>".
// The record carries its own title and link, so the Csillagos page lists stars without loading content.
export const STAR_KINDS = {
  v: 'Vizsgalapok',
  f: 'Feladatok',
  q: 'Kérdések',
  t: 'Témák',
  l: 'Leckék',
  k: 'Képletek',
  u: 'Fejezetek',
  c: 'Kurzusok',
} as const
export type StarKind = keyof typeof STAR_KINDS
export interface Star {
  key: string
  /** title */ t: string
  /** link */ h: string
  /** small context line (course, exam) */ s?: string
  at: number
}
export const starKind = (key: string) => key.slice(0, key.indexOf(':')) as StarKind
export const starId = (key: string) => key.slice(key.indexOf(':') + 1)

let starCache: Map<string, Star> | null = null
let starLoad: Promise<Map<string, Star>> | null = null
const starSubs = new Set<() => void>()
const notifyStars = () => starSubs.forEach((f) => f())

export function loadStars(force = false): Promise<Map<string, Star>> {
  if (force || !starLoad)
    starLoad = db().meta.where('key').startsWith('star:').toArray()
      .then((rows) => (starCache = new Map(rows.map((r) => [r.value.key, r.value as Star]))))
      .catch(() => (starCache = new Map()))
      .then((m) => { notifyStars(); return m })
  return starLoad
}
/** synchronous view of the stars (null until the first load finished) */
export const starsNow = () => starCache
export function subscribeStars(f: () => void) {
  starSubs.add(f)
  return () => { starSubs.delete(f) }
}
if (typeof window !== 'undefined') {
  // other islands / tabs on the same page changed stars, or progress was imported / reset
  window.addEventListener('stars-changed', (e: any) => { if (e.detail !== starCache) loadStars(true) })
  window.addEventListener('progress-changed', () => loadStars(true))
}

export async function setStars(items: Omit<Star, 'at'>[], on: boolean) {
  const m = starCache ?? (await loadStars())
  const now = Date.now()
  for (const it of items) on ? m.set(it.key, { ...it, at: m.get(it.key)?.at ?? now }) : m.delete(it.key)
  notifyStars()
  if (on) await db().meta.bulkPut(items.map((it) => ({ key: 'star:' + it.key, value: m.get(it.key) })))
  else await db().meta.bulkDelete(items.map((it) => 'star:' + it.key))
  window.dispatchEvent(new CustomEvent('stars-changed', { detail: m }))
}
export const toggleStar = (it: Omit<Star, 'at'>) => setStars([it], !starCache?.has(it.key))

// ---------- frequently missed questions (automatic) ----------
// Every question's first try is recorded. "Gyakran rontott": missed at least MISS_MIN times and not yet
// answered right CLEAR_STREAK times in a row since. Stars are the learner's choice, this list is automatic.
export const MISS_MIN = 2
export const CLEAR_STREAK = 2
export const isFrequentMiss = (m: Miss) => m.wrong >= MISS_MIN && m.streak < CLEAR_STREAK

export async function recordQuestion(q: { key: string; t: string; h: string }, ok: boolean) {
  try {
    const now = Date.now()
    const cur = await db().misses.get(q.key)
    if (!cur && ok) return // never missed: nothing to remember
    const m: Miss = cur ?? { key: q.key, t: q.t, h: q.h, wrong: 0, right: 0, streak: 0, last: 0, lastWrong: 0 }
    m.t = q.t
    m.h = q.h
    m.last = now
    if (ok) { m.right++; m.streak++ } else { m.wrong++; m.streak = 0; m.lastWrong = now }
    await db().misses.put(m)
    window.dispatchEvent(new CustomEvent('misses-changed'))
  } catch {}
}
export async function getMisses(all = false): Promise<Miss[]> {
  const rows = await db().misses.toArray()
  return (all ? rows : rows.filter(isFrequentMiss)).sort((a, b) => b.wrong - a.wrong || b.lastWrong - a.lastWrong)
}
/** "Már megy": take a question off the list by hand */
export async function forgetMiss(key: string) {
  await db().misses.delete(key)
  window.dispatchEvent(new CustomEvent('misses-changed'))
}

/** daily review order: starred topics first (they come back a day early), then up to 3 starred topics
 *  never practiced, then the other due ones */
export async function reviewSkills(limit = 10): Promise<{ id: string; starred: boolean; fresh: boolean }[]> {
  const due = await dueSkills(999)
  const st = await loadStars()
  const starredT = [...st.keys()].filter((k) => k.startsWith('t:')).map((k) => k.slice(2))
  const known = await getSkills(starredT)
  const isStar = (id: string) => st.has('t:' + id)
  const fresh = starredT.filter((id) => !known[id] || known[id].level < 1).slice(0, 3)
  const early = starredT.filter((id) => known[id]?.level >= 1 && known[id].due >= Date.now() && known[id].due < Date.now() + DAY)
  const out = [
    ...due.filter((s) => isStar(s.id)).map((s) => ({ id: s.id, starred: true, fresh: false })),
    ...early.map((id) => ({ id, starred: true, fresh: false })),
    ...fresh.map((id) => ({ id, starred: true, fresh: true })),
    ...due.filter((s) => !isStar(s.id)).map((s) => ({ id: s.id, starred: false, fresh: false })),
  ]
  return out.slice(0, limit)
}
