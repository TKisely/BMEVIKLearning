// Every exam level task and every question of it has practice (docs/CONTENT_RULES.md P1-P3). Runs on the built data.
import { describe, expect, it } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import { examKeys, isExamLevel, sameTask } from '../src/lib/practice'

const byId = new Map<string, any>(), P: Record<string, any> = {}, HAND: Record<string, any> = {}
for (const c of readdirSync('content/courses')) {
  for (const f of readdirSync(`content/courses/${c}/exercises`).filter((x) => x.endsWith('.json'))) for (const e of JSON.parse(readFileSync(`content/courses/${c}/exercises/${f}`, 'utf8'))) byId.set(e.id, e)
  Object.assign(HAND, JSON.parse(readFileSync(`content/courses/${c}/practice.json`, 'utf8')))
  Object.assign(P, JSON.parse(readFileSync(`public/data/practice/${c}.json`, 'utf8')))
}
const exams = [...byId.values()].filter((e) => isExamLevel(e.tipus))
const bad = (f: (e: any) => (string | false)[]) => exams.flatMap((e) => f(e).filter(Boolean).map((m) => `${e.id}: ${m}`))
// Reviewed lists may hold the same type with similar numbers (group A and B), never the same exam sheet and number.
const sameSheet = (a: any, b: any) => { const k = examKeys(a); return [...examKeys(b)].some((x) => k.has(x)) }

describe('practice for exam tasks', () => {
  it('every task and every question has at least three', () => {
    expect(bad((e) => [!(P[e.id]?.all.length >= 3) && 'task', !P[e.id]?.lessons.length && 'no lesson', ...e.steps.map((s: any) => !(P[e.id]?.steps[s.id]?.length >= 3) && 'question ' + s.id)])).toEqual([])
  })
  it('never offers the exam task itself or a copy of it', () => {
    expect(bad((e) => [...new Set<string>([...P[e.id].all, ...Object.values<string[]>(P[e.id].steps).flat()])].map((id) => (!byId.has(id) || id === e.id || (!e.practice && (HAND[e.id] ? sameSheet(e, byId.get(id)) : sameTask(e, byId.get(id))))) && id))).toEqual([])
  })
  it('recognises a copy by exam sheet and number', () => {
    expect(sameTask({ title: 'a', origin: '2025.06.13/2 · x' }, { title: '2025.06.13 vizsga · b', origin: '2025.06.13. vizsga, 2. feladat a)' })).toBe(true)
    expect(sameTask({ title: 'a', origin: '2025.06.13/2 · x' }, { title: 'b', origin: '2025.06.13. vizsga, 3. feladat' })).toBe(false)
  })
})
