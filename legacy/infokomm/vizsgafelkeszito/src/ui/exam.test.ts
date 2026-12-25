import { describe, expect, it } from 'vitest'
import { TASKS, TOPICS, groupOf } from '../data'
// a vizsga a kiválasztott forráscsoportból sorsol; a súlyozást az elővizsgákon nézzük
const ELO = TASKS.filter((t) => groupOf(t) === 'elovizsga')
const ELO_T = TOPICS.filter((t) => t.group === 'elovizsga')
import { applyToProgress, gradeExam, newExam, nextOpenStep, pickTasks } from './exam'

function seeded(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646
}

describe('vizsga összeállítása', () => {
  it('8 feladat 8 különböző témából, témasorrendben', () => {
    for (let k = 1; k <= 30; k++) {
      const ts = pickTasks(TASKS, TOPICS, 8, { rnd: seeded(k) })
      expect(ts).toHaveLength(8)
      expect(new Set(ts.map((t) => t.topic)).size).toBe(8)
      const ord = ts.map((t) => TOPICS.findIndex((x) => x.id === t.topic))
      expect([...ord].sort((a, b) => a - b)).toEqual(ord)
    }
  })
  it('a gyakoribb (3/4) témák többször kerülnek be', () => {
    const cnt: Record<string, number> = {}
    const rnd = seeded(7)
    for (let k = 0; k < 400; k++) for (const t of pickTasks(ELO, ELO_T, 4, { rnd })) cnt[t.topic] = (cnt[t.topic] ?? 0) + 1
    expect(cnt.forgalom).toBeGreaterThan(cnt.pam)
    expect(cnt.gsm).toBeGreaterThan(cnt.am)
  })
  it('gyenge módban a rossz pontszámú feladat jön elő', () => {
    const weakId = TASKS.find((t) => t.topic === 'pam')!.id
    let hits = 0
    const rnd = seeded(3)
    for (let k = 0; k < 200; k++) if (pickTasks(ELO, ELO_T, 4, { rnd, weakness: (id) => (id === weakId ? 0 : 1) }).some((t) => t.id === weakId)) hits++
    expect(hits).toBeGreaterThan(120)
  })
  it('több feladat, mint téma: nincs ismétlődő feladat', () => {
    const ts = pickTasks(TASKS, TOPICS, 14, { rnd: seeded(5) })
    expect(new Set(ts.map((t) => t.id)).size).toBe(14)
  })
})

describe('pontozás', () => {
  const task = TASKS.find((t) => t.id === 'e13_5') ?? TASKS[0]
  const st = newExam([task], 45, 0)

  it('időkorlát és választós sorrend', () => {
    expect(st.deadline).toBe(45 * 60_000)
    for (const s of task.steps) if (s.expected.kind === 'choice') expect([...st.choiceOrder[`${task.id}/${s.id}`]].sort()).toEqual(s.expected.options.map((_, i) => i))
  })

  it('jó, rossz, kihagyott és üres lépés', () => {
    const [a, b, c] = task.steps
    const good = (s: typeof a) => (s.expected.kind === 'choice' ? String(s.expected.options.findIndex((o) => o.correct)) : s.expected.kind === 'number' ? `${s.expected.value} ${s.expected.unit}` : s.expected.kind === 'term' ? s.expected.accept[0] : s.expected.kind === 'set' ? s.expected.items.map((i) => i[0]).join(', ') : s.expected.expr)
    const s2 = { ...st, answers: { [task.id]: { [a.id]: good(a), [b.id]: 'zagyvaság 123', [c.id]: '' } } }
    expect(nextOpenStep(s2, task)).toBe(3)
    const g = gradeExam(s2, TASKS)
    expect(g.max).toBe(task.steps.length)
    expect(g.points).toBe(1)
    expect(g.tasks[0].steps.map((x) => x.ok).slice(0, 4)).toEqual([true, false, false, false])
    expect(g.tasks[0].steps[2].answer).toBe('')
    expect(g.tasks[0].steps[3].answer).toBeNull()
    expect(g.byTopic[task.topic]).toEqual({ points: 1, max: task.steps.length })

    const p = applyToProgress({ other: { x: { solved: true, attempts: 1, hints: 0, revealed: false, firstTry: true } } }, g)
    expect(p.other).toBeDefined()
    expect(p[task.id][a.id].solved).toBe(true)
    expect(p[task.id][b.id]).toMatchObject({ solved: false, attempts: 1, revealed: false })
    expect(p[task.id][c.id].attempts).toBe(0)
  })
})
