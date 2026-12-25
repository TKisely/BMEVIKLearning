// Runtime data access for islands: exercises are fetched per unit and cached.
import type { RExercise } from './Player'

const BASE = (import.meta as any).env?.BASE_URL?.replace(/\/$/, '') ?? ''
const cache = new Map<string, Promise<RExercise[]>>()
export const url = (p: string) => BASE + p

export function loadUnit(code: string, unit: string): Promise<RExercise[]> {
  const k = code + '/' + unit
  if (!cache.has(k)) cache.set(k, fetch(url(`/data/ex/${code}/${unit}.json`)).then((r) => (r.ok ? r.json() : [])))
  return cache.get(k)!
}
let idx: Promise<Record<string, [string, string]>> | null = null
export const exIndex = () => (idx ??= fetch(url('/data/ex-index.json')).then((r) => r.json()))

export async function loadExercises(ids: string[]): Promise<RExercise[]> {
  const ix = await exIndex()
  const units = [...new Set(ids.map((id) => ix[id]).filter(Boolean).map(([c, u]) => c + '/' + u))]
  const all = (await Promise.all(units.map((k) => loadUnit(...(k.split('/') as [string, string]))))).flat()
  const by = new Map(all.map((e) => [e.id, e]))
  return ids.map((id) => by.get(id)).filter(Boolean) as RExercise[]
}

export const shuffle = <T,>(a: T[], seed = Math.random()) => {
  const r = [...a]
  let s = Math.floor(seed * 2 ** 31) || 1
  for (let i = r.length - 1; i > 0; i--) {
    s = (s * 48271) % 2147483647
    const j = s % (i + 1)
    ;[r[i], r[j]] = [r[j], r[i]]
  }
  return r
}

export const params = () => new URLSearchParams(typeof location !== 'undefined' ? location.search : '')

export function getFast(): boolean {
  try { return localStorage.getItem('tudastar-gyors') === '1' } catch { return false }
}
export function setFast(v: boolean) {
  try { localStorage.setItem('tudastar-gyors', v ? '1' : '0') } catch {}
}
