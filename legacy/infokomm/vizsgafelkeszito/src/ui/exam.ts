// Vizsgaszimuláció: összeállítás, állapot mentése, pontozás. (UI-független, tesztelhető)
import { checkAnswer } from '../engine/check'
import type { CheckResult, Step, Task, TopicId } from '../engine/types'
import type { Progress } from './progress'
import { shuffledIndices } from './stepUtil'

export interface ExamState {
  startedAt: number
  /** ms időbélyeg; null = nincs időkorlát */
  deadline: number | null
  minutes: number | null
  taskIds: string[]
  /** rögzített válaszok; '' = kihagyva. Választós lépésnél az opció indexe szövegként. */
  answers: Record<string, Record<string, string>>
  /** választós lépések opciósorrendje (`task/step` → indexek), hogy újratöltéskor se keveredjen át */
  choiceOrder: Record<string, number[]>
  current: number
  finishedAt?: number
  /** rögzített próbavizsgánál a neve (pl. „1. próbavizsga”) */
  nev?: string
}

export interface ExamRecord { at: number; points: number; max: number; taskIds: string[]; minutes: number | null; usedSec: number; nev?: string }

export interface GradedStep { step: Step; answer: string | null; result: CheckResult | null; ok: boolean }
export interface GradedTask { task: Task; points: number; max: number; steps: GradedStep[] }
export interface Graded { points: number; max: number; tasks: GradedTask[]; byTopic: Partial<Record<TopicId, { points: number; max: number }>> }

const KEY = 'vizsgafelkeszito-vizsga-v1'
const HIST = 'vizsgafelkeszito-vizsgak-v1'

export function loadExam(): ExamState | null {
  try { return JSON.parse(localStorage.getItem(KEY) ?? 'null') } catch { return null }
}
export function saveExam(s: ExamState | null) {
  if (s) localStorage.setItem(KEY, JSON.stringify(s))
  else localStorage.removeItem(KEY)
}
export function loadHistory(): ExamRecord[] {
  try { return JSON.parse(localStorage.getItem(HIST) ?? '[]') } catch { return [] }
}
export function pushHistory(r: ExamRecord) {
  localStorage.setItem(HIST, JSON.stringify([r, ...loadHistory()].slice(0, 50)))
}

/**
 * n feladat különböző témákból. A témák súlya az elővizsga-gyakoriság (3/4 → 3, 2/4 → 2);
 * `weakness` esetén a gyengébb (0–1 pontszámú) feladat nagyobb eséllyel kerül be.
 */
export function pickTasks(
  tasks: Task[],
  topics: { id: TopicId; freq: string }[],
  n: number,
  opts: { rnd?: () => number; weakness?: (taskId: string) => number | null } = {},
): Task[] {
  const rnd = opts.rnd ?? Math.random
  const weightOfTopic = (id: TopicId) => Number(topics.find((t) => t.id === id)?.freq.split('/')[0] ?? 1)
  const taskWeight = (t: Task) => {
    if (!opts.weakness) return 1
    const s = opts.weakness(t.id)
    return s === null ? 1.5 : 0.3 + (1 - s) * 2 // nem próbált: közepes; gyenge: nagy súly
  }
  const weightedPick = <T,>(items: T[], w: (x: T) => number): T => {
    const total = items.reduce((a, x) => a + w(x), 0)
    let r = rnd() * total
    for (const x of items) { r -= w(x); if (r <= 0) return x }
    return items[items.length - 1]
  }
  const avail = topics.map((t) => t.id).filter((id) => tasks.some((t) => t.topic === id))
  const chosen: Task[] = []
  let pool = [...avail]
  while (chosen.length < Math.min(n, tasks.length)) {
    if (pool.length === 0) pool = [...avail] // több feladat, mint téma: újra körbe
    const topic = weightedPick(pool, (id) => weightOfTopic(id) * Math.max(...tasks.filter((t) => t.topic === id).map(taskWeight)))
    pool = pool.filter((id) => id !== topic)
    const cands = tasks.filter((t) => t.topic === topic && !chosen.includes(t))
    if (cands.length === 0) continue
    chosen.push(weightedPick(cands, taskWeight))
  }
  const order = (t: Task) => topics.findIndex((x) => x.id === t.topic)
  return chosen.sort((a, b) => order(a) - order(b) || a.exam.localeCompare(b.exam))
}

export function newExam(tasks: Task[], minutes: number | null, now = Date.now(), nev?: string): ExamState {
  const choiceOrder: Record<string, number[]> = {}
  for (const t of tasks) for (const s of t.steps) {
    if (s.expected.kind === 'choice') choiceOrder[`${t.id}/${s.id}`] = shuffledIndices(s.expected.options.length)
  }
  return {
    startedAt: now,
    deadline: minutes ? now + minutes * 60_000 : null,
    minutes,
    taskIds: tasks.map((t) => t.id),
    answers: {},
    choiceOrder,
    current: 0,
    ...(nev ? { nev } : {}),
  }
}

/** Pontozás: lépésenként 1 pont; a kihagyott és a meg nem válaszolt lépés 0. */
export function gradeExam(state: ExamState, all: Task[]): Graded {
  const tasks: GradedTask[] = state.taskIds.map((id) => {
    const task = all.find((t) => t.id === id)!
    const steps = task.steps.map((step): GradedStep => {
      const raw = state.answers[id]?.[step.id]
      if (raw === undefined || raw.trim() === '') return { step, answer: raw === undefined ? null : '', result: null, ok: false }
      const result = checkAnswer(raw, step.expected, step.mistakes)
      return { step, answer: raw, result, ok: result.ok }
    })
    return { task, steps, points: steps.filter((s) => s.ok).length, max: steps.length }
  })
  const byTopic: Graded['byTopic'] = {}
  for (const g of tasks) {
    const b = (byTopic[g.task.topic] ??= { points: 0, max: 0 })
    b.points += g.points
    b.max += g.max
  }
  return { points: tasks.reduce((a, t) => a + t.points, 0), max: tasks.reduce((a, t) => a + t.max, 0), tasks, byTopic }
}

/**
 * A vizsga eredménye felülírja a haladást az érintett feladatoknál: a jó lépés „elsőre megoldott”,
 * a rossz vagy kihagyott lépés nyitott marad, így gyakorló módban onnan folytatható.
 */
export function applyToProgress(p: Progress, g: Graded): Progress {
  const out = { ...p }
  for (const t of g.tasks) {
    out[t.task.id] = Object.fromEntries(t.steps.map((s) => [
      s.step.id,
      s.ok
        ? { solved: true, attempts: 1, hints: 0, revealed: false, firstTry: true }
        : { solved: false, attempts: s.answer ? 1 : 0, hints: 0, revealed: false, firstTry: false },
    ]))
  }
  return out
}

/** a következő meg nem válaszolt lépés indexe egy feladatban (-1: mind kész) */
export function nextOpenStep(state: ExamState, task: Task): number {
  return task.steps.findIndex((s) => state.answers[task.id]?.[s.id] === undefined)
}
